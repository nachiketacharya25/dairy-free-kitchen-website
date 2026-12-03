import '../src/app/globals.css';
import './fonts/fonts.css';
import { Component, Suspense, use, useEffect, useLayoutEffect, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import cutouts from '../src/content/cutouts.json';
import { printedMenu } from '../src/content/images';
import { site } from '../src/content/site';
import { asset } from './shims/assets';
import { NotFound } from './shims/navigation';
import { usePath } from './shims/router';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileActionBar } from '@/components/layout/MobileActionBar';
import { CartProvider } from '@/components/menu/CartProvider';
import { CartDrawer } from '@/components/menu/CartDrawer';
import { WorldProvider } from '@/components/world/WorldProvider';
import NotFoundPage from '../src/app/not-found';

// Point the content's image paths at the inlined copies.
for (const c of Object.values(cutouts as Record<string, { src: string }>)) c.src = asset(c.src);
fetch(asset(printedMenu.src))
  .then((r) => r.blob())
  .then((b) => (printedMenu.src = URL.createObjectURL(b)))
  .catch(() => {});

type Meta = { title?: unknown };
type PageProps = { params: Promise<Record<string, string>> };
type PageModule = { default: (p: PageProps) => ReactNode | Promise<ReactNode>; metadata?: Meta; generateMetadata?: (p: PageProps) => Promise<Meta> };
const pages = import.meta.glob('../src/app/**/page.tsx', { eager: true }) as Record<string, PageModule>;
const routes = Object.entries(pages).map(([file, mod]) => {
  const path = file.replace('../src/app', '').replace(/\/page\.tsx$/, '') || '/';
  const keys: string[] = [];
  const re = new RegExp(`^${path.replace(/\[(\w+)\]/g, (_, k) => (keys.push(k), '([^/]+)'))}$`);
  return { re, keys, mod };
});

const cache = new Map<string, Promise<ReactNode>>();
function render(path: string) {
  for (const r of routes) {
    const m = path.match(r.re);
    if (!m) continue;
    const params = Object.fromEntries(r.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])]));
    if (!cache.has(path)) cache.set(path, Promise.resolve().then(() => r.mod.default({ params: Promise.resolve(params) })));
    return { promise: cache.get(path)!, mod: r.mod, params };
  }
  return null;
}

function Page({ promise }: { promise: Promise<ReactNode> }) {
  return <>{use(promise)}</>;
}

class Boundary extends Component<{ children: ReactNode; path: string }, { missing: boolean; path: string }> {
  state = { missing: false, path: this.props.path };
  static getDerivedStateFromError(e: unknown) {
    if (e instanceof NotFound) return { missing: true };
    throw e;
  }
  static getDerivedStateFromProps(p: { path: string }, s: { path: string }) {
    return p.path !== s.path ? { missing: false, path: p.path } : null;
  }
  render() {
    return this.state.missing ? <NotFoundPage /> : this.props.children;
  }
}

function Routed() {
  const path = usePath();
  const hit = render(path);
  useLayoutEffect(() => {
    window.scrollTo(0, 0); // returns a Promise in newer Chrome: never let it become the cleanup
  }, [path]);
  useEffect(() => {
    const h = render(path);
    const name = (m?: Meta) => {
      const t = m?.title;
      return typeof t === 'string' ? t : (t as { absolute?: string } | undefined)?.absolute;
    };
    let live = true;
    Promise.resolve(h?.mod.generateMetadata ? h.mod.generateMetadata({ params: Promise.resolve(h.params) }) : h?.mod.metadata)
      .catch(() => undefined)
      .then((m) => {
        const t = name(m);
        if (live) document.title = t ? `${t} | ${site.name}` : `${site.name} | Vegan & Dairy-Free Restaurant in Vadodara`;
      });
    return () => {
      live = false;
    };
  }, [path]);
  return (
    <Boundary path={path}>
      {hit ? (
        <Suspense fallback={null}>
          <Page key={path} promise={hit.promise} />
        </Suspense>
      ) : (
        <NotFoundPage />
      )}
    </Boundary>
  );
}

function App() {
  // In-page anchors (#main, legal page sections) scroll instead of changing route.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]');
      const href = a?.getAttribute('href');
      if (!href || href.startsWith('#/') || href === '#') return;
      e.preventDefault();
      document.getElementById(decodeURIComponent(href.slice(1)))?.scrollIntoView({ behavior: 'smooth' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only z-[60] rounded-full bg-green px-5 py-3 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <WorldProvider>
        <CartProvider>
          <Header />
          <main id="main" className="flex-1">
            <Routed />
          </main>
          <Footer />
          <MobileActionBar />
          <CartDrawer />
        </CartProvider>
      </WorldProvider>
    </div>
  );
}

createRoot(document.getElementById('root')!, {
  // A missing page is expected, not an error worth logging.
  onCaughtError: (e) => {
    if (!(e instanceof NotFound)) console.error(e);
  },
}).render(<App />);
