// Real DFK photography (from @thedairyfreekitchen_), processed by scripts/process-images.mjs.
// Swap in high-resolution originals with the same file names when available.

export type Photo = { src: string; alt: string; width: number; height: number };

const p = (file: string, width: number, height: number, alt: string): Photo => ({
  src: `/images/${file}.jpg`,
  width,
  height,
  alt,
});

export const photos = {
  chilliOilGarlic: p('chilli-oil-garlic', 1179, 634, 'Noodles tossed in chilli oil and garlic, topped with sesame, spring onion and coriander, in a speckled ceramic bowl with chopsticks'),
  tofuFritters: p('crisp-tofu-fritters', 990, 884, 'Crisp golden tofu fritters on a speckled plate with a bowl of creamy orange dip'),
  nyCheesecake: p('ny-baked-blueberry-cheesecake', 1000, 598, 'A slice of baked vegan cheesecake topped with glossy blueberry compote'),
  chiliTofuWrap: p('crispy-chili-tofu-wrap', 738, 398, 'Crispy chili tofu wrap cut in half, showing fried tofu, fresh vegetables and creamy house sauce'),
  kathiRoll: p('tofu-kathi-roll', 738, 398, 'Tofu kathi roll cut in half with spiced tofu, onions and peppers, served with a creamy dip'),
  almondBrownie: p('almond-fudgy-brownie', 738, 568, 'Vegan chocolate brownie topped with toasted almond slivers'),
  arrabbiata: p('classic-arrabbiata', 738, 734, 'Penne arrabbiata in tomato sauce with black olives and herbs'),
  alfredo: p('creamy-alfredo', 738, 642, 'Fusilli in a creamy almond-milk alfredo sauce with black olives and parsley'),
  herbTofuWrap: p('creamy-herb-tofu-wrap', 738, 398, 'Creamy herb tofu wrap cut in half with grilled tofu and crisp vegetables, served with a pepper dip'),
  blueberryJar: p('blueberry-cheesecake-jar', 738, 655, 'Blueberry cheesecake in a glass jar with a biscuit base and blueberry topping'),
  cookies: p('choco-chip-cookies', 738, 637, 'Vegan chocolate chip cookies with melted chocolate on a speckled plate'),
  frappe: p('vegan-frappe', 738, 399, 'Tall glass of plant-milk frappe with almonds scattered at its base'),
  mangoShake: p('mango-milkshake', 738, 664, 'Mango milkshake made with almond milk, topped with fresh mango cubes, beside whole mangoes'),
  biscoffJar: p('biscoff-cheesecake-jar', 738, 655, 'Biscoff cheesecake jar with a caramel Biscoff layer and biscuit crumbs on top'),
  mangoJar: p('mango-cheesecake-jar', 738, 655, 'Mango cheesecake jar topped with fresh mango cubes'),
  bananaLoaf: p('banana-chocochip-loaf', 738, 735, 'Banana chocolate chip loaf with one slice cut, on a ceramic plate'),
  tofuTikka: p('tofu-tikka', 738, 735, 'Grilled tofu tikka skewers with peppers and onion, served with mint chutney, lemon and onion rings'),
  tiramisu: p('biscoff-tiramisu', 738, 735, 'Layered vegan Biscoff tiramisu dusted with cocoa, with a bite taken'),
  pineappleCake: p('vegan-pineapple-cake', 738, 734, 'Vegan pineapple cake decorated with pineapple slices and cherries'),
  fudgyBrownie: p('fudgy-brownie', 738, 735, 'Fudgy vegan brownie drizzled with dark chocolate'),
  potatoWedges: p('signature-potato-wedges', 738, 735, 'Seasoned fried potato wedges on a wooden board with a creamy house dip'),
} satisfies Record<string, Photo>;

export const logo = { src: '/images/logo.png', width: 226, height: 226 };
export const printedMenu = { src: '/images/printed-menu.jpg', width: 898, height: 1600 };

// Background-removed versions (scripts/cutout-images.mjs). Falls back to the photo.
import cutouts from './cutouts.json';
export const cutoutOf = (photo: Photo): Photo => {
  const c = (cutouts as Record<string, Omit<Photo, 'alt'>>)[photo.src.slice('/images/'.length, -'.jpg'.length)];
  return c ? { ...c, alt: photo.alt } : photo;
};
export const hasCutout = (photo: Photo) => cutoutOf(photo) !== photo;
