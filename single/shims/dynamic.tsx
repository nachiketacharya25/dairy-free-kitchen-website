import { lazy, Suspense, type ComponentType } from 'react';
export default function dynamic<P extends object>(load: () => Promise<{ default: ComponentType<P> } | ComponentType<P>>) {
  const C = lazy(async () => {
    const m = await load();
    return 'default' in m ? m : { default: m };
  });
  return function Dynamic(props: P) {
    return (
      <Suspense fallback={null}>
        <C {...props} />
      </Suspense>
    );
  };
}
