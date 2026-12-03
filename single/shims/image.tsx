import type { CSSProperties, ImgHTMLAttributes } from 'react';
import { asset } from './assets';

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & { src: string; fill?: boolean; preload?: boolean; priority?: boolean; quality?: number };
// The single-file build has no image optimiser; a plain <img> is the point.
/* eslint-disable @next/next/no-img-element */
export default function Image({ src, alt, fill, style, loading, ...props }: Props) {
  const { preload, priority, quality, ...rest } = props;
  void quality;
  const s: CSSProperties = fill ? { position: 'absolute', inset: 0, width: '100%', height: '100%', color: 'transparent', ...style } : { color: 'transparent', ...style };
  return <img src={asset(src)} alt={alt ?? ''} style={s} loading={loading ?? (priority || preload ? 'eager' : 'lazy')} decoding="async" {...rest} />;
}
