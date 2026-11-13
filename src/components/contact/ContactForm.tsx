'use client';
import { useActionState, useEffect, useRef, useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { sendContact, type ContactState } from '@/app/actions/contact';
import { btn } from '@/components/ui/styles';

const field =
  'mt-2 block w-full rounded-xl border bg-paper px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-green/30 aria-[invalid=true]:border-chili border-line focus:border-green';

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: 'idle' });
  const [started, setStarted] = useState(0);
  const summary = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- timestamp must come from the client, after mount
  useEffect(() => setStarted(Date.now()), []);
  useEffect(() => {
    if (state.status === 'error') summary.current?.focus();
  }, [state]);

  if (state.status === 'success') {
    return (
      <div role="status" className="rounded-3xl border border-green/30 bg-cream p-8">
        <CheckCircle2 className="size-8 text-green" aria-hidden />
        <p className="mt-4 font-display text-3xl text-green-deep">Thanks — message sent.</p>
        <p className="mt-2 text-muted">We&apos;ll reply on the email or number you gave us. For anything urgent, please call.</p>
      </div>
    );
  }

  const err = state.status === 'error' ? state.errors ?? {} : {};
  const values = state.status === 'error' ? state.values ?? {} : {};

  return (
    <form action={action} noValidate className="space-y-5">
      {state.status === 'error' && (
        <div ref={summary} tabIndex={-1} role="alert" className="rounded-xl border border-chili/40 bg-chili/5 p-4 text-sm text-chili focus:outline-none">
          {state.message}
        </div>
      )}
      <input type="hidden" name="started" value={started} />
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor="cf-name" className="text-sm font-semibold text-green-deep">Name</label>
        <input id="cf-name" name="name" required autoComplete="name" maxLength={80} defaultValue={values.name} aria-invalid={!!err.name} aria-describedby={err.name ? 'cf-name-err' : undefined} className={field} />
        {err.name && <p id="cf-name-err" className="mt-1.5 text-sm text-chili">{err.name}</p>}
      </div>
      <div>
        <label htmlFor="cf-contact" className="text-sm font-semibold text-green-deep">Email or phone</label>
        <input id="cf-contact" name="contact" required autoComplete="email" inputMode="email" maxLength={120} defaultValue={values.contact} aria-invalid={!!err.contact} aria-describedby={`cf-contact-hint${err.contact ? ' cf-contact-err' : ''}`} className={field} />
        <p id="cf-contact-hint" className="mt-1.5 text-xs text-muted">Only used to reply to you.</p>
        {err.contact && <p id="cf-contact-err" className="mt-1 text-sm text-chili">{err.contact}</p>}
      </div>
      <div>
        <label htmlFor="cf-message" className="text-sm font-semibold text-green-deep">Message</label>
        <textarea id="cf-message" name="message" required rows={5} maxLength={2000} defaultValue={values.message} aria-invalid={!!err.message} aria-describedby={err.message ? 'cf-message-err' : undefined} className={field} />
        {err.message && <p id="cf-message-err" className="mt-1.5 text-sm text-chili">{err.message}</p>}
      </div>
      <p className="text-xs text-muted">
        By sending this you agree we may use these details to reply. See our <a href="/privacy-policy" className="underline underline-offset-4">privacy policy</a>.
      </p>
      <button type="submit" disabled={pending} className={btn.primary} aria-disabled={pending}>
        {pending ? <><Loader2 className="size-4 animate-spin" aria-hidden /> Sending…</> : 'Send message'}
      </button>
    </form>
  );
}
