'use client';
import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { fullAddress, site } from '@/content/site';

export function CopyAddress({ className = '' }: { className?: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${site.name}, ${fullAddress}`);
      setState('copied');
    } catch {
      setState('failed');
    }
    setTimeout(() => setState('idle'), 2200);
  };
  return (
    <button type="button" onClick={copy} className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium transition-colors hover:border-green ${className}`}>
      {state === 'copied' ? <Check className="size-4 text-green" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      <span aria-live="polite">{state === 'copied' ? 'Address copied' : state === 'failed' ? 'Copy failed — select the text' : 'Copy address'}</span>
    </button>
  );
}
