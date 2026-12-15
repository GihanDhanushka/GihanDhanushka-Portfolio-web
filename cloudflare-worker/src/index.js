const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const LIMITS = {
  name: 120,
  email: 254,
  subject: 200,
  message: 5000,
}

function getCorsHeaders(request, env) {
  const origin = request.headers.get('Origin') || ''
  const rawAllowed = (env.ALLOWED_ORIGINS || '*').trim()

  if (rawAllowed === '*') {
    return {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    }
  }

  const allowedList = rawAllowed
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

  const allowOrigin = allowedList.includes(origin) ? origin : allowedList[0]

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  }
}

function jsonResponse(payload, status, corsHeaders) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders,
    },
  })
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function sanitizeHeaderValue(value) {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

function validatePayload(body) {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid request payload.' }
  }

  // Silently succeed for bots filling the hidden honeypot field.
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return { honeypot: true }
  }

  const name = sanitizeHeaderValue(typeof body.name === 'string' ? body.name : '')
  const email = sanitizeHeaderValue(typeof body.email === 'string' ? body.email : '')
  const subject = sanitizeHeaderValue(typeof body.subject === 'string' ? body.subject : '')
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (!name || !email || !subject || !message) {
    return { error: 'Please fill in all fields.' }
  }

  if (!EMAIL_REGEX.test(email)) {
    return { error: 'Please enter a valid email address.' }
  }

  if (
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    subject.length > LIMITS.subject ||
    message.length > LIMITS.message
  ) {
    return { error: 'One or more fields exceed the maximum allowed length.' }
  }

  return { data: { name, email, subject, message } }
}

export default {
  async fetch(request, env) {
    const corsHeaders = getCorsHeaders(request, env)

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders })
    }

    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405, corsHeaders)
    }

    let body
    try {
      body = await request.json()
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON body.' }, 400, corsHeaders)
    }

    const validation = validatePayload(body)
    if (validation.honeypot) {
      return jsonResponse({ ok: true }, 200, corsHeaders)
    }
    if (validation.error) {
      return jsonResponse({ ok: false, error: validation.error }, 400, corsHeaders)
    }

    if (!env.EMAIL) {
      return jsonResponse(
        { ok: false, error: 'Email service binding is not configured.' },
        500,
        corsHeaders,
      )
    }

    const { name, email, subject, message } = validation.data
    const toEmail = env.TO_EMAIL || 'gihandhanushka2003@gmail.com'
    const fromEmail = env.FROM_EMAIL
    const fromName = env.FROM_NAME || 'Portfolio Contact Form'

    if (!fromEmail || fromEmail.endsWith('@yourdomain.com')) {
      return jsonResponse(
        { ok: false, error: 'Sender domain is not configured yet.' },
        500,
        corsHeaders,
      )
    }

    const safeName = escapeHtml(name)
    const safeEmail = escapeHtml(email)
    const safeSubject = escapeHtml(subject)
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br>')

    try {
      const result = await env.EMAIL.send({
        to: [{ email: toEmail, name: 'Gihan Dhanushka' }],
        from: { email: fromEmail, name: fromName },
        replyTo: { email, name },
        subject: `[Portfolio] ${subject}`,
        text: [
          `New message from your portfolio contact form`,
          ``,
          `Name: ${name}`,
          `Email: ${email}`,
          `Subject: ${subject}`,
          ``,
          `Message:`,
          message,
        ].join('\n'),
        html: `
          <div style="font-family:system-ui,-apple-system,sans-serif;line-height:1.5;color:#111">
            <h2 style="margin:0 0 12px">New Portfolio Message</h2>
            <p style="margin:4px 0"><strong>Name:</strong> ${safeName}</p>
            <p style="margin:4px 0"><strong>Email:</strong> ${safeEmail}</p>
            <p style="margin:4px 0"><strong>Subject:</strong> ${safeSubject}</p>
            <hr style="border:none;border-top:1px solid #e5e5e5;margin:16px 0" />
            <p style="margin:0">${safeMessage}</p>
          </div>
        `.trim(),
      })

      console.info('Contact email sent', {
        messageId: result?.messageId || null,
        delivered: result?.delivered || null,
      })

      return jsonResponse(
        { ok: true, messageId: result?.messageId || null },
        200,
        corsHeaders,
      )
    } catch (error) {
      console.error('Contact email send failed', {
        message: error?.message || String(error),
      })
      return jsonResponse(
        { ok: false, error: error?.message || 'Failed to send email.' },
        500,
        corsHeaders,
      )
    }
  },
}
