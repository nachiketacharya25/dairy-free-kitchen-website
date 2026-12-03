import Link from 'next/link';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { btn } from '@/components/ui/styles';
import { directionsUrl, site, telUrl } from '@/content/site';

// The split-poster hero: a colour panel, a giant vertical word cut by the
// split, and the 3D drink standing in front of the letters.
function Word({ className }: { className: string }) {
  return (
    <div aria-hidden className={`absolute inset-0 grid place-items-center max-md:pt-28 ${className}`}>
      <div className="rotate-180 font-display text-[min(35svh,49vw)] leading-[0.84] [writing-mode:vertical-rl]">
        Dairy
        <br />
        Free
      </div>
    </div>
  );
}

export function HeroPoster() {
  return (
    <section className="relative isolate -mt-16 min-h-svh overflow-hidden bg-cream lg:-mt-20">
      <h1 className="sr-only">
        {site.name}: vegan, dairy-free restaurant in {site.address.locality}, {site.address.city}
      </h1>
      <div aria-hidden className="absolute inset-y-0 left-0 w-[38%] bg-world" />
      <Word className="text-on-world [clip-path:inset(0_62%_0_0)]" />
      <Word className="text-world [clip-path:inset(0_0_0_38%)]" />

      {/* panel copy */}
      <div className="absolute left-0 top-24 z-10 w-[38%] px-4 text-on-world sm:px-8 lg:top-32 lg:px-12">
        <p className="script text-2xl leading-none sm:text-4xl">Vadodara&apos;s</p>
        <p className="font-display text-3xl leading-none sm:text-5xl">All-vegan</p>
        <p className="script text-2xl leading-none sm:text-4xl">kitchen</p>
        <svg viewBox="0 0 120 12" className="mt-3 w-24 sm:w-36" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M1 4c7-5 8 5 15 0s8 5 15 0 8 5 15 0 8 5 15 0 8 5 15 0 8 5 15 0 8 5 15 0 8 5 13 1" />
          <path d="M1 9c7-5 8 5 15 0s8 5 15 0 8 5 15 0 8 5 15 0 8 5 15 0 8 5 15 0 8 5 15 0 8 5 13 1" />
        </svg>
      </div>

      <div className="absolute bottom-24 left-0 z-10 w-[38%] px-4 sm:px-8 md:bottom-10 lg:px-12">
        <div className="hidden flex-wrap gap-3 pb-8 md:flex">
          <Link href="/menu" className={btn.light}>See the menu</Link>
          <Link href="/order" className={`${btn.light} !bg-green-deep !text-cream`}>Order</Link>
        </div>
        <ul className="space-y-1 text-[0.72rem] font-semibold leading-snug text-world-ink sm:text-sm">
          <li>{site.tagline.split(' · ')[0]}</li>
          <li>
            <TrackedLink event="directions_click" params={{ source: 'hero' }} href={directionsUrl} className="underline-offset-4 hover:underline">
              {site.address.locality}, {site.address.city}
            </TrackedLink>
          </li>
          <li>
            <TrackedLink event="phone_click" params={{ source: 'hero' }} href={telUrl} className="underline-offset-4 hover:underline">
              {site.phoneDisplay}
            </TrackedLink>
          </li>
        </ul>
      </div>

      {/* where the drink stands */}
      <div data-stage data-rot="0.12,-0.5,0.1" className="absolute bottom-[16%] right-[3%] h-[46svh] w-[46vw] md:bottom-auto md:right-[13%] md:top-[54%] md:h-[66svh] md:w-[28vw] md:-translate-y-1/2" />

      <p className="absolute bottom-24 right-4 z-10 hidden max-w-[11rem] text-right text-xs font-semibold uppercase tracking-[0.18em] text-green-deep md:bottom-10 md:right-10 md:block">
        Scroll. The drink comes with you.
      </p>
    </section>
  );
}
