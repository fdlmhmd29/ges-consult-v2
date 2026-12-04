import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    throw new Error('Missing RESEND_API_KEY')
  }

  return new Resend(apiKey)
}

export async function POST(request: NextRequest) {
  try {
    const resend = getResendClient()
    const body = await request.json()
    const { name, email, company, phone, service, message } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const toEmail = process.env.CONTACT_EMAIL_TO || 'info@greenfieldenv.co.id'
    const fromEmail = process.env.CONTACT_EMAIL_FROM || 'noreply@greenfieldenv.co.id'

    // Send notification email to company
    await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      subject: `[Website Contact] New inquiry from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <table style="border-collapse: collapse; width: 100%;">
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd;"><strong>Name</strong></td>
            <td style="padding: 8px; border: 1px solid #ddd;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd;"><strong>Email</strong></td>
            <td style="padding: 8px; border: 1px solid #ddd;">${email}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd;"><strong>Company</strong></td>
            <td style="padding: 8px; border: 1px solid #ddd;">${company || '-'}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd;"><strong>Phone</strong></td>
            <td style="padding: 8px; border: 1px solid #ddd;">${phone || '-'}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd;"><strong>Service Interest</strong></td>
            <td style="padding: 8px; border: 1px solid #ddd;">${service || '-'}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd;"><strong>Message</strong></td>
            <td style="padding: 8px; border: 1px solid #ddd;">${message}</td>
          </tr>
        </table>
      `,
    })

    // Send auto-reply to the sender
    await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: 'Terima kasih telah menghubungi PT Greenfield Environment Solution',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #1a7a4a; padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">PT Greenfield Environment Solution</h1>
          </div>
          <div style="padding: 30px; background-color: #f9f9f9;">
            <h2 style="color: #333;">Terima kasih, ${name}!</h2>
            <p style="color: #666; line-height: 1.6;">
              Kami telah menerima pesan Anda dan akan segera menghubungi Anda dalam 1-2 hari kerja.
            </p>
            <p style="color: #666; line-height: 1.6;">
              Berikut ringkasan pesan yang Anda kirimkan:
            </p>
            <div style="background-color: white; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p style="color: #666; margin: 0;"><strong>Layanan:</strong> ${service || 'Tidak dipilih'}</p>
              <p style="color: #666; margin: 10px 0 0;"><strong>Pesan:</strong></p>
              <p style="color: #666; margin: 5px 0;">${message}</p>
            </div>
            <p style="color: #666; line-height: 1.6;">
              Jika Anda membutuhkan respons lebih cepat, silakan hubungi kami melalui:
            </p>
            <ul style="color: #666;">
              <li>WhatsApp: +62 812 3456 7890</li>
              <li>Telepon: +62 21 123 4567</li>
            </ul>
            <p style="color: #666; line-height: 1.6;">
              Salam,<br/>
              <strong>Tim PT Greenfield Environment Solution</strong>
            </p>
          </div>
          <div style="background-color: #333; padding: 15px; text-align: center;">
            <p style="color: #999; margin: 0; font-size: 12px;">
              © ${new Date().getFullYear()} PT Greenfield Environment Solution. All rights reserved.
            </p>
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    )
  }
}
