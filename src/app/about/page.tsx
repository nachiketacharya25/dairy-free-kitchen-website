import Image from 'next/image';
import Link from 'next/link';
import { LeafSprig } from '@/components/motion/LeafSprig';
import { Parallax } from '@/components/motion/Parallax';
import { Reveal } from '@/components/motion/Reveal';
import { PageHeader } from '@/components/ui/PageHeader';
import { btn } from '@/components/ui/styles';
import { pageMeta } from '@/lib/seo';
import { about } from '@/content/about';
import { photos } from '@/content/images';
import { activeCategories, menu } from '@/content/menu';
import { site } from '@/content/site';

export const metadata = pageMeta({
  title: 'About — A Vegan, Dairy-Free Kitchen in Fatehgunj',
  description: `${site.name} is a vegan, dairy-free kitchen in Fatehgunj, Vadodara: plant-based pasta, tofu wraps and small-batch desserts.`,
  path: '/about',
  image: photos.alfredo.src,
});

// Ingredients the kitchen itself names on its menu and posts.
const pantry = [
  { name: 'Tofu', note: 'Fried crisp for fritters and wraps, grilled for tikka, spiced for the kathi roll.' },
  { name: 'Almond milk', note: 'The base of our Alfredo sauce, frappes and the seasonal mango shake.' },
  { name: 'Coconut & soy milk', note: 'For frappes and drinks — ask for your preferred plant milk.' },
  { name: 'House-made sauces', note: 'Chilli oil, creamy house sauce, pepper-and-herb dressing, mint chutney.' },
  { name: 'Vegan mascarpone', note: 'Layered with Biscoff and espresso in our tiramisu.' },
];

export default function AboutPage() {
  const counts = activeCategories.map((c) => ({ ...c, n: menu.filter((m) => m.category === c.id).length }));

  return (
    <>
      <PageHeader eyebrow="About" title={<>A kitchen that leaves <em>dairy out.</em></>}>
        <p>
          {site.name} is a vegan kitchen in Fatehgunj, Vadodara. Pasta, wraps, appetisers and desserts — everyday comfort food, cooked without milk, butter, cream or cheese.
        </p>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10" aria-label="Kitchen photos">
        <div className="grid grid-cols-12 gap-3 sm:gap-4">
          <Parallax speed={8} className="col-span-12 sm:col-span-7">
            <div className="grain relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src={photos.tofuTikka.src} alt={photos.tofuTikka.alt} fill loading="eager" sizes="(min-width: 640px) 58vw, 100vw" className="object-cover" />
            </div>
          </Parallax>
          <Parallax speed={18} className="col-span-6 sm:col-span-5 sm:mt-24">
            <div className="grain relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image src={photos.biscoffJar.src} alt={photos.biscoffJar.alt} fill loading="eager" sizes="(min-width: 640px) 40vw, 50vw" className="object-cover" />
            </div>
          </Parallax>
          <div className="col-span-6 sm:hidden">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image src={photos.arrabbiata.src} alt={photos.arrabbiata.alt} fill sizes="50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {about.story && (
        <section aria-labelledby="story-title" className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
          <h2 id="story-title" className="text-5xl text-green-deep">Our story</h2>
          {about.story.map((p) => <p key={p.slice(0, 24)} className="mt-6 text-lg leading-relaxed text-ink/80">{p}</p>)}
        </section>
      )}

      <section aria-labelledby="philosophy-title" className="relative overflow-hidden py-24 lg:py-32">
        <LeafSprig className="pointer-events-none absolute right-0 top-10 w-64 text-green/20 lg:w-96" flip />
        <Reveal className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p data-reveal className="eyebrow text-green-soft">Philosophy</p>
          <h2 data-reveal id="philosophy-title" className="mt-6 font-display text-[clamp(2.2rem,5vw,3.8rem)] italic leading-tight text-green-deep">
            “{site.tagline}”
          </h2>
          <p data-reveal className="mx-auto mt-6 max-w-xl text-muted">The line printed at the top of our menu card. Everything below it follows from it.</p>
        </Reveal>
      </section>

      <section aria-labelledby="food-title" className="bg-cream py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-green-soft">The food</p>
            <h2 id="food-title" className="mt-4 text-5xl text-green-deep">What we cook</h2>
            <p className="mt-6 text-ink/80">
              A short menu we can do well: artisan pasta, tofu wraps and rolls, appetisers, desserts baked in small batches, and drinks made with plant milks. Cakes and bakes like our New York cheesecake and banana loaf are made to pre-order.
            </p>
            <Link href="/menu" className={`${btn.primary} mt-8`}>See the full menu</Link>
          </div>
          <ul className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-2xl border border-line bg-line lg:col-span-6 lg:col-start-7">
            {counts.map((c) => (
              <li key={c.id} className="bg-paper p-6">
                <p className="font-display text-5xl text-green-deep tabular-nums">{c.n}</p>
                <p className="mt-1 text-sm text-muted">{c.name.replace(/^Vegan /, '')}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="ingredients-title" className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <p className="eyebrow text-green-soft">Ingredients</p>
            <h2 id="ingredients-title" className="mt-4 text-5xl text-green-deep">In our pantry</h2>
            <p className="mt-6 text-muted">The plant-based staples behind the menu. Ask us about anything specific — we&apos;re happy to tell you what goes into a dish.</p>
          </div>
          <Reveal as="ul" className="divide-y divide-line border-y border-line lg:col-span-7 lg:col-start-6">
            {pantry.map((p) => (
              <li key={p.name} data-reveal className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr]">
                <p className="font-display text-2xl text-green-deep">{p.name}</p>
                <p className="text-ink/75">{p.note}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="different-title" className="bg-green-deep py-24 text-cream lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-sage">What makes DFK different</p>
          <h2 id="different-title" className="mt-4 max-w-3xl text-5xl">Dairy-free isn&apos;t a section of our menu. It&apos;s the whole menu.</h2>
          <ul className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              { t: 'Nothing to pick around', d: 'Every dish is plant-based, so you never have to scan the menu for the one vegan option.' },
              { t: 'Built to be customised', d: 'Gluten-free pasta and bakes, nut-free and refined-sugar-free options on several items, and a choice of plant milk on some.' },
              { t: 'Small batches', d: 'Desserts are baked in small batches; cakes and loaves are made to pre-order.' },
            ].map((x) => (
              <li key={x.t} className="border-t border-cream/20 pt-6">
                <h3 className="text-xl font-semibold [font-family:var(--font-sans)] tracking-normal">{x.t}</h3>
                <p className="mt-3 text-cream/75">{x.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {about.founders.length > 0 && (
        <section aria-labelledby="people-title" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10">
          <h2 id="people-title" className="text-5xl text-green-deep">The people</h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-2">
            {about.founders.map((f) => (
              <li key={f.name}>
                <p className="font-display text-3xl text-green-deep">{f.name}</p>
                <p className="text-sm text-muted">{f.role}</p>
                <p className="mt-4 text-ink/80">{f.bio}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
