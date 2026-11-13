'use server';
import { headers } from 'next/headers';
import { contactConfigured, validateContact, type ContactErrors } from '@/lib/contact';
import { site } from '@/content/site';

export type ContactState =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'error'; message: string; errors?: ContactErrors; values?: Record<string, string> };

// ponytail: in-memory rate limit is per server instance; move to Redis/Upstash if spam gets through.
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  const values = {
    name: String(form.get('name') ?? ''),
    contact: String(form.get('contact') ?? ''),
    message: String(form.get('message') ?? ''),
  };

  // Spam traps: hidden field bots fill in, and forms submitted faster than a person can type.
  const started = Number(form.get('started'));
  if (String(form.get('company') ?? '') !== '' || (started && Date.now() - started < 3000)) {
    return { status: 'success' }; // look successful to bots, send nothing
  }
  if (!started) {
    // Submitted before the page finished loading: never drop a real message silently.
    return { status: 'error', message: 'The page was still loading. Please press Send again.', values };
  }

  const result = validateContact(values);
  if (!result.ok) return { status: 'error', message: 'Please fix the highlighted fields.', errors: result.errors, values };

  // Only well-formed messages count toward the limit, so fixing typos never locks anyone out.
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) {
    return { status: 'error', message: 'Too many messages in a short time. Please try again in a few minutes, or call us.', values };
  }

  if (!contactConfigured()) {
    return { status: 'error', message: `Our contact form is offline right now. Please WhatsApp or call ${site.phoneDisplay}.`, values };
  }

  const { name, contact, message } = result.data;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? 'DFK Website <onboarding@resend.dev>',
        to: [process.env.CONTACT_TO_EMAIL],
        ...(contact.includes('@') ? { reply_to: contact } : {}),
        subject: `Website message from ${name}`,
        text: `Name: ${name}\nEmail / phone: ${contact}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}`);
  } catch (e) {
    console.error('contact form send failed', e);
    return { status: 'error', message: `We couldn’t send your message. Please try again, or WhatsApp us on ${site.phoneDisplay}.`, values };
  }
  return { status: 'success' };
}
