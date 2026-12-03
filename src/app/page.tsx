import { HeroPoster } from '@/components/home/HeroPoster';
import { Journey } from '@/components/home/Journey';
import { PickFighter } from '@/components/home/PickFighter';
import { Signatures } from '@/components/home/Signatures';
import { SpinPick } from '@/components/home/SpinPick';
import { OrderBand } from '@/components/home/OrderBand';
import { LocationBlock } from '@/components/home/LocationBlock';
import { Marquee } from '@/components/motion/Marquee';
import { StageMount } from '@/components/three/StageMount';
import { site } from '@/content/site';

const tape = [...site.tagline.split(' · '), `${site.address.locality}, ${site.address.city}`, 'No cows were bothered'];

export default function Home() {
  return (
    <>
      <StageMount />
      <HeroPoster />
      <div aria-hidden className="relative z-10 -my-3 -rotate-1 scale-x-105 bg-green-deep py-3 font-display text-2xl uppercase tracking-wide text-butter sm:text-3xl">
        <Marquee items={tape} />
      </div>
      <Journey />
      <PickFighter />
      <Signatures />
      <SpinPick />
      <OrderBand />
      <LocationBlock />
    </>
  );
}
