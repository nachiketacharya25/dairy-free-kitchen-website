// Shared button styles. Min 44px touch targets everywhere.
const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 font-display text-base uppercase tracking-wider transition-[background-color,color,box-shadow,transform] duration-300 ease-out-expo active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50';

export const btn = {
  primary: `${base} bg-green text-cream shadow-[4px_4px_0_var(--color-green-deep)] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-green-deep)]`,
  secondary: `${base} border border-green/30 bg-paper/70 text-green backdrop-blur hover:border-green hover:bg-paper`,
  light: `${base} bg-cream text-green-deep hover:bg-white`,
  ghost: `${base} px-4 text-green hover:bg-green/5`,
};
