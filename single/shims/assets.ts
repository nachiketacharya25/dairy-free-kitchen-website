// Every image in public/images, inlined as a data URI at build time.
const files = import.meta.glob('../../public/images/**/*.{jpg,png,webp}', { eager: true, query: '?inline', import: 'default' }) as Record<string, string>;
export const asset = (src: string) => files[`../../public${src}`] ?? src;
