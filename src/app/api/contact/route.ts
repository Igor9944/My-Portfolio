import { NextRequest, NextResponse } from 'next/server';
import { contactFormSchema } from '@/lib/validations';
import { siteConfig } from '@/lib/config';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: NextRequest) {
  try {
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: 'Le corps de la requête doit être un JSON valide.',
        },
        { status: 400 }
      );
    }

    if (
      typeof body === 'object' &&
      body !== null &&
      'honeypot' in body &&
      typeof body.honeypot === 'string' &&
      body.honeypot.trim().length > 0
    ) {
      return NextResponse.json({
        success: true,
        message: 'Message envoyé avec succès !',
      });
    }

    const validationResult = contactFormSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Données invalides. Veuillez vérifier les champs du formulaire.',
          errors: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = validationResult.data;
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message);

    const resendApiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL || siteConfig.email;

    if (resendApiKey) {
      try {
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'Portfolio Contact <onboarding@resend.dev>',
            to: [contactEmail],
            subject: `[Portfolio] ${subject}`,
            html: `
              <!DOCTYPE html>
              <html>
                <head>
                  <meta charset="utf-8">
                  <meta name="viewport" content="width=device-width, initial-scale=1.0">
                </head>
                <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 20px;">
                  <div style="background: linear-gradient(135deg, #00d47e 0%, #00b8d4 100%); padding: 30px; border-radius: 12px 12px 0 0;">
                    <h1 style="color: white; margin: 0; font-size: 24px;">Nouveau message du portfolio</h1>
                  </div>
                  <div style="background: #f8fafc; padding: 30px; border-radius: 0 0 12px 12px; border: 1px solid #e2e8f0; border-top: none;">
                    <div style="margin-bottom: 20px;">
                      <label style="display: block; font-weight: 600; color: #475569; margin-bottom: 4px;">Nom</label>
                      <p style="margin: 0; color: #1a1a1a;">${safeName}</p>
                    </div>
                    <div style="margin-bottom: 20px;">
                      <label style="display: block; font-weight: 600; color: #475569; margin-bottom: 4px;">Email</label>
                      <p style="margin: 0; color: #1a1a1a;"><a href="mailto:${safeEmail}" style="color: #00a862; text-decoration: none;">${safeEmail}</a></p>
                    </div>
                    <div style="margin-bottom: 20px;">
                      <label style="display: block; font-weight: 600; color: #475569; margin-bottom: 4px;">Sujet</label>
                      <p style="margin: 0; color: #1a1a1a;">${safeSubject}</p>
                    </div>
                    <div>
                      <label style="display: block; font-weight: 600; color: #475569; margin-bottom: 4px;">Message</label>
                      <div style="background: white; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0; white-space: pre-wrap; color: #1a1a1a;">${safeMessage}</div>
                    </div>
                    <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;">
                    <p style="margin: 0; font-size: 12px; color: #64748b;">
                      Ce message a été envoyé depuis le formulaire de contact du portfolio de Dylan ADIGBLI.
                    </p>
                  </div>
                </body>
              </html>
            `,
            replyTo: email,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          console.error('Resend error:', data);
          throw new Error(data.message || 'Erreur lors de l\'envoi');
        }

        return NextResponse.json({
          success: true,
          message: 'Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.',
        });
      } catch (emailError) {
        console.error('Email sending failed:', emailError);
        return NextResponse.json(
          {
            success: false,
            message: 'Erreur lors de l\'envoi de l\'email. Veuillez réessayer ou me contacter directement.',
            fallback: `mailto:${contactEmail}?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}&body=${encodeURIComponent(`Nom: ${name}\nEmail: ${email}\n\n${message}`)}`,
          },
          { status: 500 }
        );
      }
    } else {
      return NextResponse.json(
        {
          success: false,
          message: 'Service d\'email non configuré sur cet environnement. Vous pouvez m\'écrire directement via votre client mail.',
          fallback: `mailto:${contactEmail}?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}&body=${encodeURIComponent(`Nom: ${name}\nEmail: ${email}\n\n${message}`)}`,
        },
        { status: 503 }
      );
    }
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Une erreur inattendue est survenue. Veuillez réessayer plus tard.',
      },
      { status: 500 }
    );
  }
}
