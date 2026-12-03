import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { toHref } from './router';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; prefetch?: boolean; scroll?: boolean; replace?: boolean };
const Link = forwardRef<HTMLAnchorElement, Props>(function Link({ href, ...props }, ref) {
  const { prefetch, scroll, replace, ...rest } = props;
  void [prefetch, scroll, replace]; // Next-only props, not DOM attributes
  return <a ref={ref} href={toHref(String(href))} {...rest} />;
});
export default Link;
