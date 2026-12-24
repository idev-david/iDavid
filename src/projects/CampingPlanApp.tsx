import { useEffect, useMemo, useRef, useState } from 'react'
import './campingplan.css'

type Campground = {
  name: string
  sites: number
  terrain: string
  amenities: string[]
}

type CampSite = {
  id: string
  name: string
  shortName: string
  region: string
  badge: string
  bearCountry?: boolean
  season: string
  lat: number
  lon: number
  kind: 'park' | 'camp' | 'cluster'
  count?: number
  distLabel: string
  image: string
  bookingUrl: string
  activities: string[]
  description: string
  campgrounds: Campground[]
}

type ForecastDay = {
  day: string
  code: number
  maxC: number
  minC: number
  rainPct: number
}

const SITES: CampSite[] = [
  {
    id: 'whiteshell', name: 'Whiteshell Provincial Park', shortName: 'Whiteshell', region: 'Manitoba', badge: 'provincial', bearCountry: true,
    season: 'May 15 – Oct 15', lat: 49.95, lon: -95.4, kind: 'camp', distLabel: '10.1k km',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://manitoba.goingtocamp.com',
    activities: ['Canoeing', 'Kayaking', 'Fishing', 'Swimming', 'Hiking', 'Wildlife Viewing'],
    description: "Manitoba's flagship provincial park on the Canadian Shield, a landscape of granite outcrops, boreal forest, and hundreds of lakes.",
    campgrounds: [
      { name: 'Big Whiteshell Lake', sites: 76, terrain: 'Lakeside Terrain', amenities: ['Fire Pits', 'Potable Water', 'Vault Toilets', 'Boat Launch', 'Swimming'] },
      { name: 'West Hawk Lake', sites: 108, terrain: 'Crater Lake', amenities: ['Fire Pits', 'Potable Water', 'Flush Toilets', 'Showers', 'Electricity', 'Swimming'] },
    ],
  },
  {
    id: 'nopiming', name: 'Nopiming Provincial Park', shortName: 'Nopiming', region: 'Manitoba', badge: 'provincial', bearCountry: true,
    season: 'May 15 – Oct 10', lat: 50.65, lon: -95.3, kind: 'park', distLabel: '10.1k km',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://manitoba.goingtocamp.com',
    activities: ['Canoeing', 'Fishing', 'Caribou Watching'],
    description: 'Remote granite ridge and black spruce wilderness north of Whiteshell.',
    campgrounds: [{ name: 'Beresford Lake', sites: 42, terrain: 'Granite Shore', amenities: ['Fire Pits', 'Boat Launch', 'Vault Toilets'] }],
  },
  {
    id: 'riding-mountain', name: 'Riding Mountain National Park', shortName: 'Riding Mtn', region: 'Manitoba', badge: 'national', bearCountry: true,
    season: 'May 18 – Oct 12', lat: 50.66, lon: -99.97, kind: 'park', distLabel: '10.4k km',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['Hiking', 'Bison Viewing', 'Swimming', 'Cycling'],
    description: 'Escarpment forests rising above prairie grasslands around Clear Lake.',
    campgrounds: [{ name: 'Wasagaming Campground', sites: 396, terrain: 'Lakeside Forest', amenities: ['Showers', 'Electricity', 'Flush Toilets', 'Swimming'] }],
  },
  {
    id: 'banff', name: 'Banff National Park', shortName: 'Banff', region: 'Alberta', badge: 'national', bearCountry: true,
    season: 'May 18 – Oct 10', lat: 51.4968, lon: -115.9281, kind: 'park', distLabel: '11.4k km',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['Hiking', 'Glacier Lakes', 'Canoeing', 'Wildlife Viewing'],
    description: 'Turquoise glacial lakes, rugged limestone peaks, and iconic Rocky Mountain valley campgrounds.',
    campgrounds: [
      { name: 'Two Jack Lakeside', sites: 64, terrain: 'Alpine Lake', amenities: ['Fire Pits', 'Potable Water', 'Washrooms', 'Showers'] },
      { name: 'Tunnel Mountain Village', sites: 320, terrain: 'Pine Forest', amenities: ['Electricity', 'Flush Toilets', 'Showers', 'Shuttle'] },
    ],
  },
  {
    id: 'jasper', name: 'Jasper National Park', shortName: 'Jasper', region: 'Alberta', badge: 'national', bearCountry: true,
    season: 'May 15 – Oct 14', lat: 52.8734, lon: -118.0814, kind: 'park', distLabel: '11.5k km',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['Stargazing', 'Glacier Walks', 'Hiking', 'Kayaking'],
    description: 'Dark-sky preserve alpine valleys, Athabasca Falls, and Maligne Lake.',
    campgrounds: [{ name: 'Whistlers Campground', sites: 781, terrain: 'Mountain Valley', amenities: ['Showers', 'Electricity', 'Flush Toilets', 'Fire Pits'] }],
  },
  {
    id: 'kananaskis', name: 'Kananaskis Country', shortName: 'Kananaskis', region: 'Alberta', badge: 'provincial', bearCountry: true,
    season: 'May 15 – Oct 15', lat: 50.85, lon: -115.15, kind: 'camp', distLabel: '11.3k km',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reserve.albertaparks.ca',
    activities: ['Scrambling', 'Mountain Biking', 'Canoeing'],
    description: 'Front-range Rocky Mountain lakes and quiet larch-lined campgrounds.',
    campgrounds: [{ name: 'Boulton Creek', sites: 118, terrain: 'Subalpine Forest', amenities: ['Fire Pits', 'Showers', 'Store', 'Trails'] }],
  },
  {
    id: 'waterton', name: 'Waterton Lakes National Park', shortName: 'Waterton', region: 'Alberta', badge: 'national', bearCountry: true,
    season: 'May 15 – Oct 08', lat: 49.05, lon: -113.91, kind: 'park', distLabel: '11.3k km',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['Hiking', 'Boat Cruises', 'Wildflowers'],
    description: 'Where the prairies abruptly meet dramatic glacier-carved Rockies.',
    campgrounds: [{ name: 'Townsite Campground', sites: 238, terrain: 'Lakeside', amenities: ['Showers', 'Electricity', 'Flush Toilets'] }],
  },
  {
    id: 'elk-island', name: 'Elk Island National Park', shortName: 'Elk Island', region: 'Alberta', badge: 'national',
    season: 'May 01 – Oct 15', lat: 53.61, lon: -112.87, kind: 'camp', distLabel: '11.2k km',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['Bison Viewing', 'Canoeing', 'Stargazing'],
    description: 'Aspen parkland oasis protecting free-roaming plains and wood bison.',
    campgrounds: [{ name: 'Astotin Lake', sites: 75, terrain: 'Lake & Aspen', amenities: ['Fire Pits', 'Showers', 'Beach'] }],
  },
  {
    id: 'yoho', name: 'Yoho National Park', shortName: 'Yoho', region: 'British Columbia', badge: 'national', bearCountry: true,
    season: 'Jun 01 – Oct 10', lat: 51.4, lon: -116.5, kind: 'park', distLabel: '11.5k km',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['Emerald Lake', 'Takakkaw Falls', 'Hiking'],
    description: 'Towering rock walls, roaring waterfalls, and turquoise glacial basins.',
    campgrounds: [{ name: 'Kicking Horse', sites: 88, terrain: 'River Valley', amenities: ['Fire Pits', 'Flush Toilets', 'Showers'] }],
  },
  {
    id: 'pacific-rim', name: 'Pacific Rim & Tofino', shortName: 'Pacific Rim', region: 'British Columbia', badge: 'national', bearCountry: true,
    season: 'Mar 15 – Oct 31', lat: 49.05, lon: -125.7, kind: 'park', distLabel: '12.1k km',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['Surfing', 'Rainforest Trails', 'Kayaking', 'Storm Watching'],
    description: 'Temperate coastal rainforest meeting rugged Pacific surf and sandy coves.',
    campgrounds: [{ name: 'Green Point Campground', sites: 94, terrain: 'Coastal Forest', amenities: ['Flush Toilets', 'Showers', 'Beach Access'] }],
  },
  {
    id: 'garibaldi', name: 'Garibaldi Provincial Park', shortName: 'Garibaldi', region: 'British Columbia', badge: 'provincial', bearCountry: true,
    season: 'Jun 15 – Oct 15', lat: 49.93, lon: -122.98, kind: 'camp', distLabel: '12.0k km',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://camping.bcparks.ca',
    activities: ['Alpine Backpacking', 'Glacier Views', 'Photography'],
    description: 'High-elevation volcanic peaks and electric-blue Garibaldi Lake.',
    campgrounds: [{ name: 'Garibaldi Lake', sites: 50, terrain: 'Subalpine Shore', amenities: ['Tent Pads', 'Bear Caches', 'Pit Toilets'] }],
  },
  {
    id: 'strathcona', name: 'Strathcona Provincial Park', shortName: 'Strathcona', region: 'British Columbia', badge: 'provincial', bearCountry: true,
    season: 'May 15 – Oct 10', lat: 49.75, lon: -125.55, kind: 'camp', distLabel: '12.1k km',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://camping.bcparks.ca',
    activities: ['Hiking', 'Canoeing', 'Waterfalls'],
    description: 'Vancouver Island alpine ridges, Della Falls, and old-growth valleys.',
    campgrounds: [{ name: 'Buttle Lake', sites: 85, terrain: 'Lakeside Forest', amenities: ['Fire Pits', 'Boat Launch', 'Vault Toilets'] }],
  },
  {
    id: 'algonquin', name: 'Algonquin Provincial Park', shortName: 'Algonquin', region: 'Ontario', badge: 'provincial', bearCountry: true,
    season: 'Apr 28 – Oct 22', lat: 45.8, lon: -78.4, kind: 'park', distLabel: '9.4k km',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservations.ontarioparks.ca',
    activities: ['Canoeing', 'Portaging', 'Hiking', 'Wildlife Viewing'],
    description: 'Maple hills, rocky ridges, and thousands of interconnected lakes built for canoe tripping.',
    campgrounds: [
      { name: 'Mew Lake', sites: 131, terrain: 'River & Pines', amenities: ['Fire Pits', 'Potable Water', 'Flush Toilets', 'Year-Round'] },
      { name: 'Lake of Two Rivers', sites: 241, terrain: 'Sandy Beach', amenities: ['Showers', 'Electricity', 'Swimming', 'Store'] },
    ],
  },
  {
    id: 'killarney', name: 'Killarney Provincial Park', shortName: 'Killarney', region: 'Ontario', badge: 'provincial', bearCountry: true,
    season: 'May 01 – Oct 20', lat: 46.01, lon: -81.4, kind: 'camp', distLabel: '9.6k km',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservations.ontarioparks.ca',
    activities: ['La Cloche Ridge', 'Kayaking', 'Photography'],
    description: 'White quartzite mountains and sapphire lakes on Georgian Bay.',
    campgrounds: [{ name: 'George Lake', sites: 128, terrain: 'Quartzite Shore', amenities: ['Fire Pits', 'Showers', 'Beach', 'Canoe Rental'] }],
  },
  {
    id: 'bruce-peninsula', name: 'Bruce Peninsula National Park', shortName: 'Bruce Pen.', region: 'Ontario', badge: 'national',
    season: 'May 01 – Oct 31', lat: 45.22, lon: -81.55, kind: 'park', distLabel: '9.7k km',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['The Grotto', 'Snorkeling', 'Cliff Trails'],
    description: 'Turquoise Georgian Bay waters, sea caves, and ancient cedar cliffs.',
    campgrounds: [{ name: 'Cyprus Lake', sites: 232, terrain: 'Limestone & Cedar', amenities: ['Fire Pits', 'Potable Water', 'Flush Toilets'] }],
  },
  {
    id: 'pukaskwa', name: 'Pukaskwa National Park', shortName: 'Pukaskwa', region: 'Ontario', badge: 'national', bearCountry: true,
    season: 'May 15 – Oct 15', lat: 48.59, lon: -86.29, kind: 'park', distLabel: '9.8k km',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['Coastal Hiking', 'Sea Kayaking', 'Suspension Bridge'],
    description: 'Wild granite shores of Lake Superior and boreal suspension bridges.',
    campgrounds: [{ name: 'Hattie Cove', sites: 67, terrain: 'Superior Cove', amenities: ['Fire Pits', 'Showers', 'Beach'] }],
  },
  {
    id: 'laurentides', name: 'Parc des Laurentides', shortName: 'Laurentides', region: 'Quebec', badge: 'provincial',
    season: 'May 15 – Oct 14', lat: 47.4, lon: -71.2, kind: 'camp', distLabel: '8.7k km',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://www.sepaq.com',
    activities: ['Canoeing', 'Fishing', 'Hiking', 'Stargazing'],
    description: 'Boreal highlands north of Quebec City with misty spruce lakes and wildlife.',
    campgrounds: [{ name: 'Lac-Jacques-Cartier', sites: 58, terrain: 'Boreal Lake', amenities: ['Fire Pits', 'Potable Water', 'Showers', 'Boat Rental'] }],
  },
  {
    id: 'saguenay', name: 'Saguenay Fjord National Park', shortName: 'Saguenay', region: 'Quebec', badge: 'provincial',
    season: 'May 18 – Oct 14', lat: 48.22, lon: -69.92, kind: 'park', distLabel: '8.5k km',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://www.sepaq.com',
    activities: ['Beluga Watching', 'Sea Kayaking', 'Via Ferrata'],
    description: 'Dramatic fjord cliffs where beluga whales surface below forested capes.',
    campgrounds: [{ name: 'Baie-Éternité', sites: 82, terrain: 'Fjord Valley', amenities: ['Showers', 'Fire Pits', 'Kayak Launch'] }],
  },
  {
    id: 'gaspesie', name: 'Parc de la Gaspésie', shortName: 'Gaspésie', region: 'Quebec', badge: 'provincial',
    season: 'Jun 01 – Oct 14', lat: 48.94, lon: -66.12, kind: 'park', distLabel: '8.2k km',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://www.sepaq.com',
    activities: ['Alpine Summits', 'Caribou Trails', 'Hiking'],
    description: 'Chic-Choc alpine tundra summits overlooking the St. Lawrence Gulf.',
    campgrounds: [{ name: 'Mont-Albert', sites: 112, terrain: 'Mountain Base', amenities: ['Showers', 'Electricity', 'Visitor Center'] }],
  },
  {
    id: 'cape-breton', name: 'Cape Breton Highlands', shortName: 'Cape Breton', region: 'Nova Scotia', badge: 'national',
    season: 'May 15 – Oct 20', lat: 46.72, lon: -60.66, kind: 'park', distLabel: '7.8k km',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['Skyline Trail', 'Whale Watching', 'Cabot Trail'],
    description: 'Ocean-carved highlands along the famous Cabot Trail.',
    campgrounds: [{ name: 'Chéticamp Campground', sites: 162, terrain: 'Coastal Highlands', amenities: ['Showers', 'Electricity', 'Ocean Views'] }],
  },
  {
    id: 'fundy', name: 'Fundy National Park', shortName: 'Fundy', region: 'New Brunswick', badge: 'national',
    season: 'May 17 – Oct 14', lat: 45.6, lon: -64.95, kind: 'camp', distLabel: '8.1k km',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['Tidal Exploration', 'Waterfall Trails', 'Kayaking'],
    description: "Home to the world's highest tides and lush Acadian coastal forests.",
    campgrounds: [{ name: 'Headquarters Campground', sites: 120, terrain: 'Ocean Bluff', amenities: ['Showers', 'Electricity', 'Pool'] }],
  },
  {
    id: 'grosmorne', name: 'Gros Morne National Park', shortName: 'Gros Morne', region: 'Newfoundland', badge: 'national',
    season: 'May 20 – Oct 12', lat: 49.6, lon: -57.7, kind: 'park', distLabel: '7.4k km',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['Fjord Tours', 'Hiking', 'Kayaking', 'Geology'],
    description: 'Ancient mantle rock tablelands, steep glacial fjords, and Atlantic coastal campsites.',
    campgrounds: [{ name: 'Green Point', sites: 31, terrain: 'Ocean Bluff', amenities: ['Fire Pits', 'Potable Water', 'Flush Toilets', 'Beach'] }],
  },
  {
    id: 'kluane', name: 'Kluane National Park', shortName: 'Kluane', region: 'Yukon', badge: 'national', bearCountry: true,
    season: 'May 15 – Sep 20', lat: 60.75, lon: -137.5, kind: 'park', distLabel: '11.8k km',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['Alpine Hiking', 'Flightseeing', 'Fishing', 'Photography'],
    description: "Home to Canada's highest peaks and largest icefields outside the polar regions.",
    campgrounds: [{ name: 'Kathleen Lake', sites: 38, terrain: 'Glacial Shore', amenities: ['Fire Pits', 'Vault Toilets', 'Boat Launch', 'Trailhead'] }],
  },
  {
    id: 'yosemite', name: 'Yosemite National Park', shortName: 'Yosemite', region: 'California, USA', badge: 'national', bearCountry: true,
    season: 'Apr 15 – Nov 01', lat: 37.7456, lon: -119.5936, kind: 'park', distLabel: '12.5k km',
    image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://www.recreation.gov',
    activities: ['Half Dome', 'Granite Climbing', 'Valley Biking'],
    description: 'Iconic granite domes, giant sequoias, and Merced River valley camps.',
    campgrounds: [{ name: 'Upper Pines', sites: 238, terrain: 'Valley Pines', amenities: ['Bear Boxes', 'Flush Toilets', 'Potable Water'] }],
  },
  {
    id: 'zion', name: 'Zion National Park', shortName: 'Zion', region: 'Utah, USA', badge: 'national',
    season: 'Year-Round', lat: 37.2982, lon: -113.0263, kind: 'camp', distLabel: '12.1k km',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://www.recreation.gov',
    activities: ['The Narrows', 'Angels Landing', 'Canyoneering'],
    description: 'Towering Navajo sandstone cliffs and emerald Virgin River campgrounds.',
    campgrounds: [{ name: 'Watchman Campground', sites: 176, terrain: 'Canyon Floor', amenities: ['Electricity', 'Flush Toilets', 'Shuttle'] }],
  },
  {
    id: 'glacier-mt', name: 'Glacier National Park', shortName: 'Glacier', region: 'Montana, USA', badge: 'national', bearCountry: true,
    season: 'Jun 01 – Oct 01', lat: 48.7596, lon: -113.787, kind: 'park', distLabel: '11.4k km',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://www.recreation.gov',
    activities: ['Going-to-the-Sun', 'Alpine Lakes', 'Backpacking'],
    description: 'Carved alpine peaks, mountain goats, and clear glacial lakes.',
    campgrounds: [{ name: 'Many Glacier', sites: 109, terrain: 'Alpine Valley', amenities: ['Flush Toilets', 'Camp Store', 'Trailheads'] }],
  },
  {
    id: 'nahanni', name: 'Nahanni National Park', shortName: 'Nahanni', region: 'Northwest Territories', badge: 'national', bearCountry: true,
    season: 'Jun 01 – Sep 15', lat: 61.6, lon: -125.6, kind: 'park', distLabel: '11.3k km',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['River Expeditions', 'Virginia Falls', 'Backcountry'],
    description: 'Deep limestone canyons and Virginia Falls twice the height of Niagara.',
    campgrounds: [{ name: 'Rabbitkettle Lake', sites: 18, terrain: 'Canyon Basin', amenities: ['Bear Caches', 'Tent Pads', 'River Access'] }],
  },
  {
    id: 'wood-buffalo', name: 'Wood Buffalo National Park', shortName: 'Wood Buffalo', region: 'Alberta / NWT', badge: 'national', bearCountry: true,
    season: 'May 15 – Sep 30', lat: 59.5, lon: -112.2, kind: 'camp', distLabel: '10.9k km',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['Dark-Sky Stargazing', 'Salt Plains', 'Bison'],
    description: "World's largest dark-sky preserve and vast boreal salt plains.",
    campgrounds: [{ name: 'Pine Lake', sites: 36, terrain: 'Sinkhole Lake', amenities: ['Fire Pits', 'Beach', 'Vault Toilets'] }],
  },
  {
    id: 'athabasca', name: 'Athabasca Sand Dunes', shortName: 'Athabasca', region: 'Saskatchewan', badge: 'provincial',
    season: 'Jun 01 – Sep 15', lat: 58.6, lon: -115.6, kind: 'camp', distLabel: '11.2k km',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://parks.saskatchewan.ca',
    activities: ['Dune Hiking', 'Canoeing', 'Wilderness'],
    description: 'Northernmost active sand dunes stretching along Lake Athabasca.',
    campgrounds: [{ name: 'Lake Shore Camp', sites: 22, terrain: 'Sand & Pine', amenities: ['Fire Rings', 'Lakeside'] }],
  },
  {
    id: 'wapusk', name: 'Wapusk Wilderness', shortName: 'Wapusk', region: 'Manitoba', badge: 'national', bearCountry: true,
    season: 'Jun 15 – Sep 30', lat: 57.3, lon: -102.5, kind: 'park', distLabel: '10.7k km',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['Tundra', 'Wildlife', 'Photography'],
    description: 'Subarctic tundra lakes and boreal transition zone.',
    campgrounds: [{ name: 'Reindeer Lake North', sites: 24, terrain: 'Boreal Shield', amenities: ['Boat Launch', 'Fire Pits'] }],
  },
  {
    id: 'polar-bear', name: 'Polar Bear Provincial Camp', shortName: 'Hudson Coast', region: 'Ontario North', badge: 'provincial', bearCountry: true,
    season: 'Jun 15 – Sep 15', lat: 53.8, lon: -88.2, kind: 'camp', distLabel: '10.1k km',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservations.ontarioparks.ca',
    activities: ['Paddling', 'Tundra', 'Fishing'],
    description: 'Remote boreal shield lakes and Hudson Bay lowland rivers.',
    campgrounds: [{ name: 'Winisk River Camp', sites: 16, terrain: 'Riverbank', amenities: ['Tent Pads', 'Fire Rings'] }],
  },
  {
    id: 'haida-gwaii', name: 'Gwaii Haanas', shortName: 'Haida Gwaii', region: 'British Columbia', badge: 'national', bearCountry: true,
    season: 'May 01 – Sep 30', lat: 53.2, lon: -132.1, kind: 'camp', distLabel: '12.2k km',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['Sea Kayaking', 'Hot Springs', 'Cedar Forests'],
    description: 'Misty Pacific archipelago of ancient spruce and Haida heritage.',
    campgrounds: [{ name: 'Moresby Camp', sites: 28, terrain: 'Fjord Coast', amenities: ['Boat Launch', 'Tent Pads'] }],
  },
  {
    id: 'skeena', name: 'Tweedsmuir & Skeena', shortName: 'Skeena', region: 'British Columbia', badge: 'provincial', bearCountry: true,
    season: 'May 15 – Oct 05', lat: 54.6, lon: -128.4, kind: 'camp', distLabel: '11.9k km',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://camping.bcparks.ca',
    activities: ['Salmon Rivers', 'Glacier Trails', 'Fishing'],
    description: 'Coast Mountain peaks and emerald glacier-fed rivers.',
    campgrounds: [{ name: 'Lakelse Lake', sites: 156, terrain: 'Old Growth', amenities: ['Showers', 'Fire Pits', 'Beach'] }],
  },
  {
    id: 'wells-gray', name: 'Wells Gray Provincial Park', shortName: 'Wells Gray', region: 'British Columbia', badge: 'provincial', bearCountry: true,
    season: 'May 15 – Oct 10', lat: 51.95, lon: -120.0, kind: 'park', distLabel: '11.7k km',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://camping.bcparks.ca',
    activities: ['Helmcken Falls', 'Canoeing', 'Hiking'],
    description: '41 named waterfalls and volcanic canyon campgrounds.',
    campgrounds: [{ name: 'Clearwater Lake', sites: 75, terrain: 'Lakeside Forest', amenities: ['Fire Pits', 'Canoe Launch', 'Vault Toilets'] }],
  },
  {
    id: 'cypress-hills', name: 'Cypress Hills Interprovincial', shortName: 'Cypress Hills', region: 'Saskatchewan / AB', badge: 'provincial',
    season: 'May 15 – Oct 10', lat: 49.65, lon: -109.5, kind: 'park', distLabel: '10.9k km',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://parks.saskatchewan.ca',
    activities: ['Dark-Sky', 'Pine Trails', 'Ziplining'],
    description: 'Lodgepole pine plateau rising high above the surrounding prairies.',
    campgrounds: [{ name: 'Loch Leven', sites: 145, terrain: 'Pine Plateau', amenities: ['Showers', 'Electricity', 'Beach'] }],
  },
  {
    id: 'quetico', name: 'Quetico Provincial Park', shortName: 'Quetico', region: 'Ontario', badge: 'provincial', bearCountry: true,
    season: 'May 15 – Oct 15', lat: 48.65, lon: -91.2, kind: 'park', distLabel: '9.9k km',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservations.ontarioparks.ca',
    activities: ['Canoe Country', 'Portaging', 'Fishing'],
    description: '2,000+ wilderness lakes along the Boundary Waters.',
    campgrounds: [{ name: 'Dawson Trail', sites: 107, terrain: 'Shield Lake', amenities: ['Showers', 'Canoe Rental', 'Beach'] }],
  },
  {
    id: 'lake-superior', name: 'Lake Superior Provincial Park', shortName: 'Lake Superior', region: 'Ontario', badge: 'provincial', bearCountry: true,
    season: 'May 15 – Oct 15', lat: 47.6, lon: -84.8, kind: 'camp', distLabel: '9.7k km',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservations.ontarioparks.ca',
    activities: ['Agawa Pictographs', 'Coastal Hiking', 'Swimming'],
    description: 'Dramatic Lake Superior cliffs and sandy crescent beaches.',
    campgrounds: [{ name: 'Agawa Bay', sites: 147, terrain: 'Superior Beach', amenities: ['Showers', 'Electricity', 'Beach'] }],
  },
  {
    id: 'tremblant', name: 'Parc du Mont-Tremblant', shortName: 'Tremblant', region: 'Quebec', badge: 'provincial',
    season: 'May 15 – Oct 14', lat: 46.4, lon: -74.5, kind: 'park', distLabel: '9.0k km',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://www.sepaq.com',
    activities: ['Via Ferrata', 'Canoeing', 'Mountain Trails'],
    description: 'Laurentian peaks, 400 lakes, and six winding rivers.',
    campgrounds: [{ name: 'La Diable', sites: 215, terrain: 'River & Forest', amenities: ['Showers', 'Store', 'Beach'] }],
  },
  {
    id: 'kejimkujik', name: 'Kejimkujik National Park', shortName: 'Kejimkujik', region: 'Nova Scotia', badge: 'national',
    season: 'May 18 – Oct 31', lat: 44.38, lon: -65.25, kind: 'park', distLabel: '8.2k km',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80',
    bookingUrl: 'https://reservation.pc.gc.ca',
    activities: ['Dark-Sky', 'Canoeing', 'Petroglyphs'],
    description: 'Old-growth hemlock forests and Mi’kmaq canoe routes.',
    campgrounds: [{ name: 'Jeremy’s Bay', sites: 360, terrain: 'Lakeside Hemlock', amenities: ['Showers', 'Electricity', 'Canoe Rental'] }],
  },
]

const PACKING_GROUPS: { group: string; items: string[] }[] = [
  { group: 'Shelter & Sleep', items: ['4-Season Tent & Stakes', 'Insulated Sleeping Pad', 'Sub-Zero Sleeping Bag', 'Camp Pillow'] },
  { group: 'Clothing', items: ['Merino Base Layers', 'Insulated Down Jacket', 'Waterproof Rain Shell', 'Wool Trail Socks'] },
  { group: 'Cooking & Food', items: ['Camp Stove & Fuel', '2L Water Filter', 'Bear-Proof Food Canister', 'Cookware & Utensils'] },
  { group: 'Safety & Navigation', items: ['Headlamp + Extra Batteries', 'First Aid Kit', 'Offline Topo Maps', 'Fire Starter'] },
]

type MapLibreInstance = {
  on: (event: string, cb: () => void) => void
  remove: () => void
  zoomIn: () => void
  zoomOut: () => void
  getZoom: () => number
  getStyle: () => { layers?: { id: string; type: string; 'source-layer'?: string }[] } | undefined
  setPaintProperty: (layerId: string, name: string, value: unknown) => void
  setStyle: (style: string) => void
  flyTo: (opts: { center: [number, number]; zoom: number; duration?: number }) => void
}

function applyMapPalette(map: MapLibreInstance, isDark: boolean) {
  const layers = map.getStyle()?.layers ?? []
  const land = isDark ? '#262623' : '#f4f2eb'
  const water = isDark ? '#0b0c0a' : '#b9ccd9'
  const border = isDark ? '#706351' : '#a89984'
  const label = isDark ? '#a8a69e' : '#4a4c47'

  for (const layer of layers) {
    try {
      if (layer.type === 'background') {
        map.setPaintProperty(layer.id, 'background-color', land)
      } else if (layer.type === 'fill' && (layer.id.includes('water') || layer['source-layer'] === 'water')) {
        map.setPaintProperty(layer.id, 'fill-color', water)
      } else if (layer.type === 'fill' && (layer.id.includes('land') || layer.id.includes('park') || layer.id.includes('wood'))) {
        map.setPaintProperty(layer.id, 'fill-color', isDark ? '#2c2d29' : '#ebe8df')
      } else if (layer.type === 'line' && (layer.id.includes('boundary') || layer.id.includes('border') || layer.id.includes('admin'))) {
        map.setPaintProperty(layer.id, 'line-color', border)
      } else if (layer.type === 'symbol') {
        map.setPaintProperty(layer.id, 'text-color', label)
        map.setPaintProperty(layer.id, 'text-halo-color', isDark ? '#181816' : '#f4f2eb')
      }
    } catch {
      // ignore unsupported paint properties
    }
  }
}

type MapLibreLib = {
  Map: new (opts: Record<string, unknown>) => MapLibreInstance
  Marker: new (opts: { element: HTMLElement }) => {
    setLngLat: (lngLat: [number, number]) => { addTo: (map: MapLibreInstance) => { remove: () => void } }
  }
}

function loadMapLibre(): Promise<MapLibreLib> {
  const win = window as Window & { maplibregl?: MapLibreLib }
  if (win.maplibregl) return Promise.resolve(win.maplibregl)
  return new Promise((resolve, reject) => {
    if (!document.querySelector('link[data-maplibre-css]')) {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.dataset.maplibreCss = '1'
      link.href = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css'
      document.head.appendChild(link)
    }
    const script = document.createElement('script')
    script.src = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js'
    script.async = true
    script.onload = () => (win.maplibregl ? resolve(win.maplibregl) : reject(new Error('MapLibre error')))
    script.onerror = () => reject(new Error('Failed to load MapLibre'))
    document.head.appendChild(script)
  })
}

function weatherDesc(code: number) {
  if (code <= 1) return { label: 'Clear', icon: '☀️' }
  if (code <= 3) return { label: 'Overcast', icon: '☁️' }
  if (code <= 67) return { label: 'Rain', icon: '🌧️' }
  return { label: 'Snow', icon: '❄️' }
}

export default function CampingPlanApp() {
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MapLibreInstance | null>(null)
  const markersRef = useRef<{ remove: () => void }[]>([])

  const [mapReady, setMapReady] = useState(false)
  const [dark, setDark] = useState(false)
  const [mapZoom, setMapZoom] = useState(3.85)
  const [scaleLabel, setScaleLabel] = useState('1000 km')
  const [filterBadge, setFilterBadge] = useState<'all' | 'national' | 'provincial'>('all')
  const [nearbyOnly, setNearbyOnly] = useState(false)
  const [provinceFilter, setProvinceFilter] = useState('all')
  const [amenityFilter, setAmenityFilter] = useState('all')
  const [filterExpanded, setFilterExpanded] = useState(false)
  const [searchExpanded, setSearchExpanded] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSite, setSelectedSite] = useState<CampSite | null>(null)
  const [detailMode, setDetailMode] = useState(false)
  const [selectedCampIdx, setSelectedCampIdx] = useState(0)
  const [forecast, setForecast] = useState<ForecastDay[]>([])
  const [openPackGroup, setOpenPackGroup] = useState<string | null>('Shelter & Sleep')
  const [packed, setPacked] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('campingplan_packed_v2')
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    document.title = detailMode && selectedSite ? `${selectedSite.name} — CampingPlan` : 'CampingPlan'
    return () => { document.title = 'David - software engineer' }
  }, [detailMode, selectedSite])

  useEffect(() => {
    try { localStorage.setItem('campingplan_packed_v2', JSON.stringify(packed)) } catch { /* ignore */ }
  }, [packed])

  const provinces = useMemo(
    () => Array.from(new Set(SITES.map(s => s.region))).sort(),
    [],
  )

  const visibleSites = useMemo(() => {
    return SITES.filter(s => {
      if (filterBadge !== 'all' && s.badge !== filterBadge) return false
      if (provinceFilter !== 'all' && s.region !== provinceFilter) return false
      if (amenityFilter !== 'all' && !s.campgrounds.some(c => c.amenities.includes(amenityFilter))) return false
      if (nearbyOnly && s.lon < -118) return false
      return true
    })
  }, [filterBadge, provinceFilter, amenityFilter, nearbyOnly])

  useEffect(() => {
    if (detailMode) return
    let cancelled = false
    loadMapLibre()
      .then(ml => {
        if (cancelled || !mapContainerRef.current) return
        const map = new ml.Map({
          container: mapContainerRef.current,
          style: 'https://tiles.openfreemap.org/styles/positron',
          center: selectedSite ? [selectedSite.lon, selectedSite.lat] : [-95, 56.5],
          zoom: selectedSite ? 5.8 : 3.85,
          attributionControl: false,
        })
        mapRef.current = map
        const updateScale = () => {
          const z = map.getZoom()
          setMapZoom(z)
          const metersPerPx = (156543.03392 * Math.cos((54 * Math.PI) / 180)) / Math.pow(2, z)
          const rawKm = (metersPerPx * 84) / 1000
          const steps = [2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000]
          const nice = steps.find(s => s >= rawKm) ?? 1000
          setScaleLabel(`${nice} km`)
        }
        map.on('load', () => {
          if (!cancelled) {
            applyMapPalette(map, dark)
            setMapReady(true)
            updateScale()
          }
        })
        map.on('zoom', () => {
          if (!cancelled) updateScale()
        })
        map.on('zoomend', () => {
          if (!cancelled) updateScale()
        })
        window.setTimeout(() => { if (!cancelled) setMapReady(true) }, 2200)
      })
      .catch(() => { if (!cancelled) setMapReady(true) })

    return () => {
      cancelled = true
      markersRef.current.forEach(m => m.remove())
      markersRef.current = []
      mapRef.current?.remove()
      mapRef.current = null
    }
  }, [detailMode])

  useEffect(() => {
    if (mapRef.current && mapReady) {
      applyMapPalette(mapRef.current, dark)
    }
  }, [dark, mapReady])

  useEffect(() => {
    const map = mapRef.current
    const win = window as Window & { maplibregl?: MapLibreLib }
    if (!map || !win.maplibregl || detailMode) return

    markersRef.current.forEach(m => m.remove())
    markersRef.current = []

    // Dynamic zoom-based clustering: nearby pins group into numbered clusters when zoomed out,
    // and split into individual clickable parks when clicked or zoomed in.
    const thresholdDeg = mapZoom < 4.3 ? 2.6 : mapZoom < 5.1 ? 1.5 : mapZoom < 5.9 ? 0.7 : 0
    const used = new Set<string>()
    type RenderItem =
      | { type: 'single'; site: CampSite }
      | { type: 'cluster'; lat: number; lon: number; sites: CampSite[] }
    const items: RenderItem[] = []

    for (const site of visibleSites) {
      if (used.has(site.id)) continue
      if (thresholdDeg === 0 || selectedSite?.id === site.id) {
        used.add(site.id)
        items.push({ type: 'single', site })
        continue
      }
      const group = visibleSites.filter(
        other =>
          !used.has(other.id) &&
          selectedSite?.id !== other.id &&
          Math.hypot(other.lat - site.lat, (other.lon - site.lon) * 0.65) <= thresholdDeg,
      )
      group.forEach(g => used.add(g.id))
      if (group.length > 1) {
        const avgLat = group.reduce((s, g) => s + g.lat, 0) / group.length
        const avgLon = group.reduce((s, g) => s + g.lon, 0) / group.length
        items.push({ type: 'cluster', lat: avgLat, lon: avgLon, sites: group })
      } else {
        items.push({ type: 'single', site })
      }
    }

    for (const item of items) {
      const el = document.createElement('div')
      el.className = 'cp-marker'

      if (item.type === 'cluster') {
        const dot = document.createElement('div')
        dot.className = 'cp-marker-dot is-cluster'
        dot.textContent = String(item.sites.length)
        el.appendChild(dot)

        el.addEventListener('click', e => {
          e.stopPropagation()
          map.flyTo({ center: [item.lon, item.lat], zoom: Math.min(7.5, mapZoom + 2.1), duration: 750 })
        })
        const marker = new win.maplibregl.Marker({ element: el }).setLngLat([item.lon, item.lat]).addTo(map)
        markersRef.current.push(marker)
        continue
      }

      const site = item.site
      const isSelected = selectedSite?.id === site.id
      const dot = document.createElement('div')
      if (isSelected) {
        dot.className = 'cp-marker-dot is-selected'
        dot.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3 5 19h14L12 3Z"/></svg>'
      } else if (site.kind === 'park') {
        dot.className = 'cp-marker-dot is-park'
        dot.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m3 20 6.5-11 4 6.5 2.5-4L21 20H3Z"/></svg>'
      } else {
        dot.className = 'cp-marker-dot is-camp'
        dot.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3 5 19h14L12 3Z"/></svg>'
      }
      el.appendChild(dot)

      if (isSelected) {
        const pill = document.createElement('span')
        pill.className = 'cp-marker-pill'
        pill.textContent = site.shortName
        el.appendChild(pill)
      }

      if (site.distLabel) {
        const dist = document.createElement('span')
        dist.className = 'cp-marker-dist'
        dist.textContent = site.distLabel
        el.appendChild(dist)
      }

      el.addEventListener('click', e => {
        e.stopPropagation()
        setSelectedSite(site)
        setSelectedCampIdx(0)
        map.flyTo({ center: [site.lon, site.lat], zoom: Math.max(5.8, mapZoom), duration: 850 })
      })

      const marker = new win.maplibregl.Marker({ element: el }).setLngLat([site.lon, site.lat]).addTo(map)
      markersRef.current.push(marker)
    }
  }, [visibleSites, mapReady, mapZoom, selectedSite, detailMode])

  useEffect(() => {
    if (!selectedSite) { setForecast([]); return }
    let active = true
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${selectedSite.lat}&longitude=${selectedSite.lon}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto`)
      .then(r => r.json())
      .then((d: { daily?: { time: string[]; weather_code: number[]; temperature_2m_max: number[]; temperature_2m_min: number[]; precipitation_probability_max: number[] } }) => {
        if (!active || !d.daily) return
        setForecast(d.daily.time.slice(0, 7).map((date, i) => ({
          day: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : new Date(date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short' }),
          code: d.daily!.weather_code[i] ?? 2,
          maxC: Math.round(d.daily!.temperature_2m_max[i] ?? 10),
          minC: Math.round(d.daily!.temperature_2m_min[i] ?? 2),
          rainPct: Math.round(d.daily!.precipitation_probability_max[i] ?? 10),
        })))
      })
      .catch(() => {
        if (active) setForecast([{ day: 'Today', code: 2, maxC: 12, minC: 3, rainPct: 10 }])
      })
    return () => { active = false }
  }, [selectedSite])

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return q ? SITES.filter(s => s.name.toLowerCase().includes(q) || s.region.toLowerCase().includes(q)) : SITES
  }, [searchQuery])

  const totalPackItems = PACKING_GROUPS.reduce((s, g) => s + g.items.length, 0)
  const packedCount = Object.values(packed).filter(Boolean).length

  if (detailMode && selectedSite) {
    const activeCampground = selectedSite.campgrounds[selectedCampIdx] ?? selectedSite.campgrounds[0]
    const totalSitesCount = selectedSite.campgrounds.reduce((s, c) => s + c.sites, 0)
    const minLow = forecast.length ? Math.min(...forecast.map(f => f.minC)) : 0
    return (
      <div className={`cp-detail-page${dark ? ' is-dark' : ''}`}>
        <nav className="cp-detail-nav">
          <button type="button" className="cp-detail-back" onClick={() => setDetailMode(false)}>
            ← CampingPlan
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="cp-tool-btn"
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={() => setDark(d => !d)}
            >
              {dark ? (
                <svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
              ) : (
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" /></svg>
              )}
            </button>
            <a className="cp-back-pill" href="/">← iDavid</a>
          </div>
        </nav>

        <div className="cp-detail-grid">
          <div>
            <div className="cp-detail-photo">
              <img src={selectedSite.image} alt={selectedSite.name} />
              <div className="cp-detail-photo-scrim">
                <span className="cp-badge-soft">△ {selectedSite.badge}</span>
                <h1>{selectedSite.name}</h1>
                <div style={{ fontSize: 13, opacity: 0.9 }}>📍 {selectedSite.region}</div>
              </div>
            </div>

            <p className="cp-detail-desc">{selectedSite.description}</p>
            <div style={{ fontSize: 12.5, color: '#6b6e66', marginBottom: 14 }}>
              📅 Open {selectedSite.season}
            </div>
            <div className="cp-amenities" style={{ marginBottom: 20 }}>
              {selectedSite.activities.map(a => <span key={a} className="cp-amenity">{a}</span>)}
            </div>

            <a
              className="cp-btn-terra"
              style={{ width: '100%', height: 44 }}
              href={selectedSite.bookingUrl}
              target="_blank"
              rel="noreferrer"
            >
              ↗ Book a Campsite
            </a>
          </div>

          <div>
            <div className="cp-sb-section-label">☀ WEATHER</div>
            <div className="cp-sb-weather" style={{ marginBottom: 8 }}>
              <span>🔥 Fire Danger: <strong>Low</strong> — Campfires likely permitted</span>
            </div>
            {minLow <= 2 && (
              <div className="cp-sb-weather" style={{ background: '#f8dfd6', color: '#8f341a', marginBottom: 10 }}>
                <span>🌡 Cold nights expected ({minLow}°C) — Pack a 4-season sleeping bag.</span>
              </div>
            )}

            <div className="cp-weather-grid">
              {forecast.map((d, i) => {
                const w = weatherDesc(d.code)
                return (
                  <div className="cp-wday" key={i}>
                    <div style={{ fontWeight: 700 }}>{d.day}</div>
                    <div style={{ fontSize: 18, margin: '4px 0' }}>{w.icon}</div>
                    <div style={{ color: '#6b6e66', fontSize: 11 }}>{w.label}</div>
                    <div style={{ fontWeight: 700, marginTop: 3 }}>{d.maxC}° / {d.minC}°</div>
                    <div style={{ color: '#6b6e66', fontSize: 10.5 }}>💧 {d.rainPct}%</div>
                  </div>
                )
              })}
            </div>
            <div style={{ fontSize: 11, color: '#7b7e75', marginBottom: 20 }}>ⓘ Live forecast from Open-Meteo</div>

            <div className="cp-sb-section-label">⛺ CAMPGROUND ({totalSitesCount} sites)</div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
              {selectedSite.campgrounds.map((cg, idx) => (
                <button
                  key={cg.name}
                  type="button"
                  className="cp-btn-outline"
                  style={{
                    flex: 1,
                    height: 36,
                    fontSize: 12,
                    background: idx === selectedCampIdx ? '#fff' : '#efede5',
                    borderColor: idx === selectedCampIdx ? '#c8633b' : undefined,
                  }}
                  onClick={() => setSelectedCampIdx(idx)}
                >
                  {cg.name}
                </button>
              ))}
            </div>
            {activeCampground && (
              <div className="cp-cg-card" style={{ marginBottom: 22 }}>
                <div className="cp-cg-head">
                  <strong>{activeCampground.sites} sites · {activeCampground.terrain}</strong>
                  {selectedSite.bearCountry && <span style={{ color: '#c8633b' }}>Bear Country</span>}
                </div>
                <div className="cp-amenities">
                  {activeCampground.amenities.map(a => <span key={a} className="cp-amenity">{a}</span>)}
                </div>
              </div>
            )}

            <div className="cp-sb-section-label">🎒 PACKING LIST</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#6b6e66' }}>
              <span>{packedCount} / {totalPackItems} items packed</span>
              <span>{Math.round((packedCount / totalPackItems) * 100)}%</span>
            </div>
            <div className="cp-pack-bar">
              <div className="cp-pack-fill" style={{ width: `${(packedCount / totalPackItems) * 100}%` }} />
            </div>

            {PACKING_GROUPS.map(g => {
              const isOpen = openPackGroup === g.group
              const done = g.items.filter(it => packed[it]).length
              return (
                <div className="cp-pack-acc" key={g.group}>
                  <button
                    type="button"
                    className="cp-pack-btn"
                    onClick={() => setOpenPackGroup(isOpen ? null : g.group)}
                  >
                    <span>{g.group} ({done}/{g.items.length})</span>
                    <span>{isOpen ? '⌄' : '›'}</span>
                  </button>
                  {isOpen && (
                    <div className="cp-pack-items">
                      {g.items.map(it => (
                        <label key={it}>
                          <input
                            type="checkbox"
                            checked={Boolean(packed[it])}
                            onChange={() => setPacked(p => ({ ...p, [it]: !p[it] }))}
                          />
                          <span>{it}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`cp-map-root${selectedSite ? ' has-sidebar' : ''}${dark ? ' is-dark' : ''}`}>
      <div className="cp-map-canvas" ref={mapContainerRef} />

      <div className={`cp-splash${mapReady ? ' is-hidden' : ''}`} aria-hidden={mapReady}>
        <h1>CampingPlan</h1>
        <div className="cp-splash-sub">
          <span className="cp-spin" />
          <span>Loading map...</span>
        </div>
      </div>

      <div className="cp-top-left">
        <span className="cp-brand-pill">CampingPlan</span>
        <a className="cp-back-pill" href="/">← iDavid</a>
      </div>

      <div className="cp-top-right">
        <button
          type="button"
          className="cp-tool-btn"
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={() => setDark(d => !d)}
        >
          {dark ? (
            <svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" /></svg>
          )}
        </button>
        {filterExpanded ? (
          <div className="cp-pill-bar">
            <button
              type="button"
              className={`cp-pill-opt${filterBadge === 'national' ? ' is-on' : ''}`}
              onClick={() => setFilterBadge(v => (v === 'national' ? 'all' : 'national'))}
            >
              National
            </button>
            <button
              type="button"
              className={`cp-pill-opt${filterBadge === 'provincial' ? ' is-on' : ''}`}
              onClick={() => setFilterBadge(v => (v === 'provincial' ? 'all' : 'provincial'))}
            >
              Provincial
            </button>
            <span className="cp-pill-div" />
            <button
              type="button"
              className={`cp-pill-opt${nearbyOnly ? ' is-on' : ''}`}
              onClick={() => setNearbyOnly(v => !v)}
            >
              Nearby
            </button>
            <select
              className="cp-pill-select"
              aria-label="Filter by province"
              value={provinceFilter}
              onChange={e => setProvinceFilter(e.target.value)}
            >
              <option value="all">All provinces</option>
              {provinces.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <select
              className="cp-pill-select"
              aria-label="Filter by amenities"
              value={amenityFilter}
              onChange={e => setAmenityFilter(e.target.value)}
            >
              <option value="all">Amenities</option>
              {['Fire Pits', 'Showers', 'Electricity', 'Potable Water', 'Boat Launch', 'Beach'].map(a => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
            {(filterBadge !== 'all' || nearbyOnly || provinceFilter !== 'all' || amenityFilter !== 'all') && (
              <button
                type="button"
                className="cp-pill-opt"
                onClick={() => { setFilterBadge('all'); setNearbyOnly(false); setProvinceFilter('all'); setAmenityFilter('all') }}
              >
                × Clear
              </button>
            )}
            <button
              type="button"
              className="cp-pill-opt"
              aria-label="Collapse filters"
              onClick={() => setFilterExpanded(false)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M4 6h16M7 12h10M10 18h4" /></svg>
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="cp-tool-btn"
            aria-label="Filter parks"
            onClick={() => setFilterExpanded(true)}
          >
            <svg viewBox="0 0 24 24"><path d="M4 6h16M7 12h10M10 18h4" /></svg>
          </button>
        )}

        {searchExpanded ? (
          <div className="cp-search-pill">
            <input
              type="search"
              placeholder="Search parks..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              autoFocus
            />
            <button
              type="button"
              aria-label="Close search"
              onClick={() => { setSearchExpanded(false); setSearchQuery('') }}
            >
              ×
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="cp-tool-btn"
            aria-label="Search parks"
            onClick={() => setSearchExpanded(true)}
          >
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          </button>
        )}
      </div>

      {searchExpanded && searchQuery.trim() && (
        <div className="cp-popover">
          <div className="cp-pop-list" style={{ marginTop: 0 }}>
            {searchResults.map(site => (
              <button
                key={site.id}
                type="button"
                className="cp-pop-item"
                onClick={() => {
                  setSelectedSite(site)
                  setSearchExpanded(false)
                  setSearchQuery('')
                  mapRef.current?.flyTo({ center: [site.lon, site.lat], zoom: 5.8, duration: 900 })
                }}
              >
                <strong>{site.name}</strong>
                <span style={{ fontSize: 11, color: '#6b6e66' }}>{site.region}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedSite && (
        <aside className="cp-sidebar" aria-label={selectedSite.name}>
          <img className="cp-sb-hero" src={selectedSite.image} alt={selectedSite.name} />
          <div className="cp-sb-body">
            <div className="cp-sb-top">
              <div className="cp-sb-badges">
                <span className="cp-badge-soft">△ {selectedSite.badge}</span>
                {selectedSite.bearCountry && <span className="cp-badge-soft cp-badge-warn">Bear Country</span>}
              </div>
              <button type="button" className="cp-sb-close" aria-label="Close sidebar" onClick={() => setSelectedSite(null)}>×</button>
            </div>

            <h2 className="cp-sb-title">{selectedSite.name}</h2>
            <div className="cp-sb-meta">
              <span>📍 {selectedSite.region}</span>
              <span className="is-accent">{selectedSite.distLabel} away</span>
              <span>📅 {selectedSite.season}</span>
            </div>

            <p className="cp-sb-desc">{selectedSite.description}</p>

            <div className="cp-sb-weather">
              <span>{forecast[0] ? `${weatherDesc(forecast[0].code).icon} Today  ${weatherDesc(forecast[0].code).label}` : '☁️ Today'}</span>
              <strong>{forecast[0] ? `${forecast[0].maxC}° / ${forecast[0].minC}°` : 'Loading…'}</strong>
            </div>

            <div className="cp-sb-section-label">
              ⛺ Campgrounds ({selectedSite.campgrounds.reduce((s, c) => s + c.sites, 0)} total sites)
            </div>
            {selectedSite.campgrounds.map(cg => (
              <div className="cp-cg-card" key={cg.name}>
                <div className="cp-cg-head">
                  <strong>{cg.name}</strong>
                  <span>{cg.sites} sites</span>
                </div>
                <div className="cp-amenities">
                  {cg.amenities.map(a => <span key={a} className="cp-amenity">{a}</span>)}
                </div>
              </div>
            ))}
          </div>

          <div className="cp-sb-footer">
            <button type="button" className="cp-btn-terra" onClick={() => setDetailMode(true)}>
              View Details
            </button>
            <a className="cp-btn-outline" href={selectedSite.bookingUrl} target="_blank" rel="noreferrer">
              ↗ Book
            </a>
          </div>
        </aside>
      )}

      <div className="cp-scale-pill">{scaleLabel}</div>

      <div className="cp-zoom-dock" aria-label="Map zoom">
        <button type="button" aria-label="Zoom in" onClick={() => mapRef.current?.zoomIn()}>+</button>
        <button type="button" aria-label="Zoom out" onClick={() => mapRef.current?.zoomOut()}>−</button>
      </div>
    </div>
  )
}
