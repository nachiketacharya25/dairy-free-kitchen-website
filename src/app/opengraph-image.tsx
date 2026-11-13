import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { site } from '@/content/site';

export const alt = `${site.name} — vegan, dairy-free kitchen in Fatehgunj, Vadodara`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const photo = await readFile(join(process.cwd(), 'public/images/chilli-oil-garlic.jpg'), 'base64');
  const logo = await readFile(join(process.cwd(), 'public/images/logo.png'), 'base64');
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#1b3025' }}>
        <div style={{ width: 520, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 56, color: '#f5f1e8' }}>
          <img src={`data:image/png;base64,${logo}`} width={96} height={96} alt="" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 64, lineHeight: 1.02, letterSpacing: -1 }}>The Dairy-Free Kitchen</div>
            <div style={{ fontSize: 26, marginTop: 20, color: '#b7c4ad' }}>Vegan · Dairy-free · Fatehgunj, Vadodara</div>
          </div>
        </div>
        <img src={`data:image/jpeg;base64,${photo}`} width={680} height={630} style={{ objectFit: 'cover' }} alt="" />
      </div>
    ),
    size,
  );
}
