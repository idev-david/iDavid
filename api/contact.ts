export const config = {
  runtime: 'edge',
}

interface ContactPayload {
  name?: string
  email?: string
  projectType?: string
  message?: string
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  let body: ContactPayload
  try {
    body = (await req.json()) as ContactPayload
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const name = (body.name || '').trim()
  const email = (body.email || '').trim()
  const projectType = (body.projectType || 'General Project').trim()
  const message = (body.message || '').trim()

  if (!name || !email || !message) {
    return new Response(JSON.stringify({ error: 'Name, email, and message are required.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const resendKey = process.env.RESEND_API_KEY
  if (!resendKey) {
    return new Response(
      JSON.stringify({
        error: 'Email service not configured yet. Add RESEND_API_KEY in Vercel Environment Variables.',
        fallbackMailto: `mailto:hello@idavid.dev?subject=${encodeURIComponent(
          `Project Inquiry (${projectType}) from ${name}`,
        )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`,
      }),
      { status: 503, headers: { 'Content-Type': 'application/json' } },
    )
  }

  const fromAddress = process.env.CONTACT_FROM_EMAIL || 'iDavid Portfolio <onboarding@resend.dev>'
  const toAddress = process.env.CONTACT_TO_EMAIL || 'hello@idavid.dev'

  const resendRes = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [toAddress],
      reply_to: email,
      subject: `New Project Inquiry (${projectType}) — ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\nMessage:\n${message}`,
    }),
  })

  if (!resendRes.ok) {
    const errText = await resendRes.text().catch(() => 'Resend API error')
    return new Response(JSON.stringify({ error: `Could not send email: ${errText}` }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
}
