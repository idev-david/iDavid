export interface RadioStation {
  id: string
  name: string
  place: string
  streamUrl: string
  tags: string
}

interface RawRadioBrowserStation {
  stationuuid?: string
  name?: string
  countrycode?: string
  state?: string
  url_resolved?: string
  codec?: string
  lastcheckok?: number
  geo_lat?: number | null
  geo_long?: number | null
  tags?: string
}

const TIMEZONE_TO_COUNTRY: Record<string, string> = {
  'Africa/Lagos': 'NG',
  'Africa/Accra': 'GH',
  'Africa/Nairobi': 'KE',
  'Africa/Johannesburg': 'ZA',
  'Africa/Cairo': 'EG',
  'Europe/London': 'GB',
  'Europe/Dublin': 'IE',
  'Europe/Paris': 'FR',
  'Europe/Berlin': 'DE',
  'Europe/Madrid': 'ES',
  'Europe/Rome': 'IT',
  'Europe/Amsterdam': 'NL',
  'Europe/Zurich': 'CH',
  'Europe/Stockholm': 'SE',
  'Europe/Warsaw': 'PL',
  'America/New_York': 'US',
  'America/Chicago': 'US',
  'America/Denver': 'US',
  'America/Los_Angeles': 'US',
  'America/Toronto': 'CA',
  'America/Vancouver': 'CA',
  'America/Sao_Paulo': 'BR',
  'America/Mexico_City': 'MX',
  'Asia/Tokyo': 'JP',
  'Asia/Seoul': 'KR',
  'Asia/Singapore': 'SG',
  'Asia/Dubai': 'AE',
  'Asia/Kolkata': 'IN',
  'Australia/Sydney': 'AU',
}

export function inferCountryCode(): string {
  if (typeof Intl !== 'undefined') {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (tz && TIMEZONE_TO_COUNTRY[tz]) {
      return TIMEZONE_TO_COUNTRY[tz]
    }
  }
  if (typeof navigator !== 'undefined' && navigator.language) {
    const parts = navigator.language.split('-')
    if (parts.length > 1 && /^[A-Z]{2}$/i.test(parts[1])) {
      return parts[1].toUpperCase()
    }
  }
  return 'US'
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

const RADIO_MIRRORS = [
  'https://de1.api.radio-browser.info',
  'https://at1.api.radio-browser.info',
  'https://nl1.api.radio-browser.info',
]

async function queryMirror(path: string): Promise<RawRadioBrowserStation[]> {
  for (const base of RADIO_MIRRORS) {
    try {
      const res = await fetch(`${base}${path}`, { mode: 'cors' })
      if (!res.ok) continue
      const data = (await res.json()) as RawRadioBrowserStation[]
      if (Array.isArray(data)) return data
    } catch {
      // try next mirror
    }
  }
  return []
}

function isPlayableHttps(st: RawRadioBrowserStation): boolean {
  const url = st.url_resolved?.trim()
  if (!url || !url.startsWith('https://')) return false
  if (url.toLowerCase().includes('.m3u8')) return false
  if (st.lastcheckok === 0) return false
  return true
}

function mapStations(
  raw: RawRadioBrowserStation[],
  coords?: { lat: number; lon: number },
): RadioStation[] {
  const valid = raw.filter(isPlayableHttps)

  if (coords) {
    valid.sort((a, b) => {
      const da =
        a.geo_lat != null && a.geo_long != null
          ? haversineKm(coords.lat, coords.lon, a.geo_lat, a.geo_long)
          : 99999
      const db =
        b.geo_lat != null && b.geo_long != null
          ? haversineKm(coords.lat, coords.lon, b.geo_lat, b.geo_long)
          : 99999
      return da - db
    })
  }

  const seen = new Set<string>()
  const result: RadioStation[] = []
  for (const st of valid) {
    const streamUrl = st.url_resolved!.trim()
    if (seen.has(streamUrl)) continue
    seen.add(streamUrl)

    const cleanName = (st.name || 'Live FM').trim().replace(/\s+/g, ' ').slice(0, 32)
    const placeBits = [st.state?.trim(), st.countrycode?.trim()].filter(Boolean)
    result.push({
      id: st.stationuuid || streamUrl,
      name: cleanName,
      place: placeBits.join(', ') || 'FM',
      streamUrl,
      tags: st.tags || '',
    })
    if (result.length >= 16) break
  }
  return result
}

export async function fetchNearbyStations(coords?: { lat: number; lon: number }): Promise<RadioStation[]> {
  const cc = inferCountryCode()
  const localRaw = await queryMirror(
    `/json/stations/search?countrycode=${encodeURIComponent(cc)}&limit=60&order=clickcount&reverse=true&hidebroken=true`,
  )
  let stations = mapStations(localRaw, coords)

  // Supplement with global popular music channels if few local HTTPS streams are available
  if (stations.length < 5) {
    const globalRaw = await queryMirror(
      `/json/stations/search?limit=50&order=clickcount&reverse=true&hidebroken=true`,
    )
    const extra = mapStations(globalRaw, coords)
    const existingUrls = new Set(stations.map((s) => s.streamUrl))
    for (const s of extra) {
      if (!existingUrls.has(s.streamUrl)) {
        stations.push(s)
        if (stations.length >= 16) break
      }
    }
  }

  return stations
}
