import { usePath } from './router';
export const usePathname = usePath;
export class NotFound extends Error {}
export function notFound(): never {
  throw new NotFound();
}
export const useRouter = () => ({ push: (h: string) => (location.hash = h), back: () => history.back() });
