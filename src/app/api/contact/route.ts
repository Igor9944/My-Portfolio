import { NextRequest, NextResponse } from 'next/server';
import { contactFormSchema } from '@/lib/validations';
import { siteConfig } from '@/lib/config';

// Simple in-memory rate limiter (for production, use Upstash Redis)
interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();
const RATE_LIMIT_MAX = 5; // 5 requests
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

function checkRateLimit(ip: string): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  // Clean up expired entries periodically
  if (rateLimitStore.size > 1000) {
    for (const [key, value] of rateLimitStore.entries()) {
      if (value.resetAt < now) {
        rateLimitStore.delete(key);
      }
    }
  }

  if (!entry || entry.resetAt < now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1, resetAt: now + RATE_LIMIT_WINDOW_MS };
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }

  entry.count++;
  return { allowed: true, remaining: RATE_LIMIT_MAX - entry.count, resetAt: entry.resetAt };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: NextRequest) {
  // Rate limiting - check before any processing
  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit(clientIp);

  if (!rateLimit.allowed) {
    const resetInSeconds = Math.max(0, Math.ceil((rateLimit.resetAt - Date.now()) / 1000));
    const resetInMinutes = Math.ceil(resetInSeconds / 60);
    return NextResponse.json(
      {
        success: false,
        message: 'Trop de tentatives. Réessayez dans ' + resetInMinutes + ' minute(s).',
      },
      {
        status: 429,
        headers: {
          'X-RateLimit-Limit': RATE_LIMIT_MAX.toString(),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': Math.ceil(rateLimit.resetAt / 1000).toString(),
          'Retry-After': resetInSeconds.toString(),
        },
      }
    );
  }

  // Rate limit headers (defined early so all returns can use them)
  const rateLimitHeaders = {
    'X-RateLimit-Limit': RATE_LIMIT_MAX.toString(),
    'X-RateLimit-Remaining': rateLimit.remaining.toString(),
    'X-RateLimit-Reset': Math.ceil(rateLimit.resetAt / 1000).toString(),
  };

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
        { status: 400, headers: rateLimitHeaders }
      );
    }

    if (
      typeof body === 'object' &&
      body !== null &&
      'honeypot' in body &&
      typeof body.honeypot === 'string' &&
      body.honeypot.trim().length > 0
    ) {
      return NextResponse.json(
        {
          success: true,
          message: 'Message envoyé avec succès !',
        },
        { headers: rateLimitHeaders }
      );
    }

    const validationResult = contactFormSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Données invalides. Veuillez vérifier les champs du formulaire.',
          errors: validationResult.error.flatten().fieldErrors,
        },
        { status: 400, headers: rateLimitHeaders }
      );
    }

    const { name, email, subject, message } = validationResult.data;
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message);

    const resendApiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_TO_EMAIL || process.env.CONTACT_EMAIL || siteConfig.email;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

    if (resendApiKey) {
      try {
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: 'Bearer ' + resendApiKey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [contactEmail],
            subject: '[Portfolio] ' + subject,
            html: '\n              <!DOCTYPE html>\n              <html>\n                <head>\n                  <meta charset="utf-8">\n                  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n                </head>\n                <body style="font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 20px;">\n                  <div style="background: linear-gradient(135deg, #00d47e 0%, #00b8d4 100%); padding: 30px; border-radius: 12px 12px 0 0;">\n                    <h1 style="color: white; margin: 0; font-size: 24px;">Nouveau message du portfolio</h1>\n                  </div>\n                  <div style="background: #f8fafc; padding: 30px; border-radius: 0 0 12px 12px; border: 1px solid #e2e8f0; border-top: none;">\n                    <div style="margin-bottom: 20px;">\n                      <label style="display: block; font-weight: 600; color: #475569; margin-bottom: 4px;">Nom</label>\n                      <p style="margin: 0; color: #1a1a1a;">' + safeName + '</p>\n                    </div>\n                    <div style="margin-bottom: 20px;">\n                      <label style="display: block; font-weight: 600; color: #475569; margin-bottom: 4px;">Email</label>\n                      <p style="margin: 0; color: #1a1a1a;"><a href="mailto:' + safeEmail + '" style="color: #00a862; text-decoration: none;">' + safeEmail + '</a></p>\n                    </div>\n                    <div style="margin-bottom: 20px;">\n                      <label style="display: block; font-weight: 600; color: #475569; margin-bottom: 4px;">Sujet</label>\n                      <p style="margin: 0; color: #1a1a1a;">' + safeSubject + '</p>\n                    </div>\n                    <div>\n                      <label style="display: block; font-weight: 600; color: #475569; margin-bottom: 4px;">Message</label>\n                      <div style="background: white; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0; white-space: pre-wrap; color: #1a1a1a;">' + safeMessage + '</div>\n                    </div>\n                    <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;">\n                    <p style="margin: 0; font-size: 12px; color: #64748b;">\n                      Ce message a été envoyé depuis le formulaire de contact du portfolio de Dylan ADIGBLI.\n                    </p>\n                  </div>\n                </body>\n              </html>\n            ',
            replyTo: email,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          console.error('Resend error:', data);
          throw new Error(data.message || 'Erreur lors de l\'envoi');
        }

        return NextResponse.json(
          {
            success: true,
            message: 'Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.',
          },
          { headers: rateLimitHeaders }
        );
      } catch (emailError) {
        console.error('Email sending failed:', emailError);
        return NextResponse.json(
          {
            success: false,
            message: 'Erreur lors de l\'envoi de l\'email. Veuillez réessayer ou me contacter directement.',
            fallback: 'mailto:' + contactEmail + '?subject=' + encodeURIComponent('[Portfolio] ' + subject) + '&body=' + encodeURIComponent('Nom: ' + name + '\nEmail: ' + email + '\n\n' + message),
          },
          { status: 500, headers: rateLimitHeaders }
        );
      }
    } else {
      return NextResponse.json(
        {
          success: false,
          message: 'Service d\'email non configuré sur cet environnement. Vous pouvez m\'écrire directement via votre client mail.',
          fallback: 'mailto:' + contactEmail + '?subject=' + encodeURIComponent('[Portfolio] ' + subject) + '&body=' + encodeURIComponent('Nom: ' + name + '\nEmail: ' + email + '\n\n' + message),
        },
        { status: 503, headers: rateLimitHeaders }
      );
    }
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Une erreur inattendue est survenue. Veuillez réessayer plus tard.',
      },
      { status: 500, headers: rateLimitHeaders }
    );
  }
}
