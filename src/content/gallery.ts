import { photos, type Photo } from './images';

// Restaurant / behind-the-scenes sets appear automatically once photos are added.
export const galleryCategories = ['Food', 'Desserts', 'Drinks', 'Restaurant', 'Behind the scenes'] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export const gallery: { photo: Photo; category: GalleryCategory; caption: string }[] = [
  { photo: photos.chilliOilGarlic, category: 'Food', caption: 'Chilli Oil & Garlic' },
  { photo: photos.alfredo, category: 'Food', caption: 'Creamy Alfredo' },
  { photo: photos.tofuTikka, category: 'Food', caption: 'Tofu Tikka' },
  { photo: photos.chiliTofuWrap, category: 'Food', caption: 'Crispy Chili Tofu Wrap' },
  { photo: photos.arrabbiata, category: 'Food', caption: 'Classic Arrabbiata' },
  { photo: photos.tiramisu, category: 'Desserts', caption: 'Biscoff Tiramisu' },
  { photo: photos.tofuFritters, category: 'Food', caption: 'Crisp Tofu Fritters' },
  { photo: photos.biscoffJar, category: 'Desserts', caption: 'Biscoff Cheesecake Jar' },
  { photo: photos.kathiRoll, category: 'Food', caption: 'Tofu Kathi Roll' },
  { photo: photos.mangoShake, category: 'Drinks', caption: 'Mango Milkshake (seasonal)' },
  { photo: photos.fudgyBrownie, category: 'Desserts', caption: 'Fudgy Brownie' },
  { photo: photos.potatoWedges, category: 'Food', caption: 'Signature Fried Potato Wedges' },
  { photo: photos.blueberryJar, category: 'Desserts', caption: 'Blueberry Cheesecake Jar' },
  { photo: photos.herbTofuWrap, category: 'Food', caption: 'Creamy Herb Tofu Wrap' },
  { photo: photos.pineappleCake, category: 'Desserts', caption: 'Vegan Pineapple Cake' },
  { photo: photos.frappe, category: 'Drinks', caption: 'Almond Milk Frappe' },
  { photo: photos.nyCheesecake, category: 'Desserts', caption: 'New York Baked Blueberry Cheesecake' },
  { photo: photos.bananaLoaf, category: 'Desserts', caption: 'Banana Chocochip Loaf' },
  { photo: photos.mangoJar, category: 'Desserts', caption: 'Mango Cheesecake Jar' },
  { photo: photos.cookies, category: 'Desserts', caption: 'Choco Chip Cookies' },
  { photo: photos.almondBrownie, category: 'Desserts', caption: 'Almond Fudgy Brownie' },
];
