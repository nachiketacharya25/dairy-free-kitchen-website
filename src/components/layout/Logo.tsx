import Image from 'next/image';
import Link from 'next/link';
import { logo } from '@/content/images';
import { site } from '@/content/site';

export function Logo({ tone = 'dark', size = 44, priority = false }: { tone?: 'dark' | 'light'; size?: number; priority?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} — home`}>
      <Image
        src={logo.src}
        width={size}
        height={size}
        alt=""
        loading={priority ? 'eager' : 'lazy'}
        className="rounded-full transition-transform duration-700 ease-out-expo group-hover:rotate-[-12deg]"
      />
      <span className={`flex items-baseline gap-1.5 whitespace-nowrap leading-none ${tone === 'light' ? 'text-cream' : 'text-green-deep'}`}>
        <span className="font-display text-xl sm:text-2xl">Dairy-Free</span> <span className="script text-2xl sm:text-3xl">Kitchen</span>
      </span>
    </Link>
  );
}
