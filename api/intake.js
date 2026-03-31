/* global process */
import { Resend } from 'resend'

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null

const clean = (value) => String(value || '').trim()
const escapeHtml = (value) =>
  clean(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  try {
    const {
      name,
      email,
      company,
      role,
      problem,
      petPeeve,
      tools,
      timeline,
      website,
    } = req.body || {}

    if (clean(website)) {
      return res.status(200).json({ ok: true })
    }

    if (!clean(name) || !clean(email) || !clean(problem) || !clean(petPeeve)) {
      return res.status(400).json({
        error: 'Please complete the required fields before submitting.',
      })
    }

    if (!resend || !process.env.LEAD_NOTIFICATION_EMAIL) {
      return res.status(500).json({
        error:
          'The form is not configured yet. Add the Vercel environment variables first.',
      })
    }

    const summary = [
      `Name: ${clean(name)}`,
      `Email: ${clean(email)}`,
      `Company: ${clean(company) || 'Not provided'}`,
      `Role: ${clean(role) || 'Not provided'}`,
      `Timeline: ${clean(timeline) || 'Not provided'}`,
      `Tools: ${clean(tools) || 'Not provided'}`,
      '',
      'Highest-value problem:',
      clean(problem),
      '',
      'Biggest pet peeves:',
      clean(petPeeve),
    ].join('\n')

    await resend.emails.send({
      from:
        process.env.RESEND_FROM_EMAIL ||
        'Supply Chain AI Intake <onboarding@resend.dev>',
      to: [process.env.LEAD_NOTIFICATION_EMAIL],
      replyTo: clean(email),
      subject: `New consulting lead from ${clean(company) || clean(name)}`,
      text: summary,
      html: `
        <h1>New AI consulting intake</h1>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Company:</strong> ${escapeHtml(company) || 'Not provided'}</p>
        <p><strong>Role:</strong> ${escapeHtml(role) || 'Not provided'}</p>
        <p><strong>Timeline:</strong> ${escapeHtml(timeline) || 'Not provided'}</p>
        <p><strong>Tools:</strong> ${escapeHtml(tools) || 'Not provided'}</p>
        <h2>Highest-value problem</h2>
        <p>${escapeHtml(problem)}</p>
        <h2>Biggest pet peeves</h2>
        <p>${escapeHtml(petPeeve)}</p>
      `,
    })

    return res.status(200).json({ ok: true })
  } catch (error) {
    console.error('Intake submission failed:', error)
    return res.status(500).json({
      error: 'Something went wrong while sending your intake. Please try again.',
    })
  }
}