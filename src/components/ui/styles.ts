// Shared button styles. Min 44px touch targets everywhere.
const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold tracking-wide transition-[background-color,color,box-shadow,transform] duration-300 ease-out-expo active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50';

export const btn = {
  primary: `${base} bg-green text-cream shadow-[0_10px_30px_-12px_rgba(27,48,37,0.7)] hover:bg-green-deep`,
  secondary: `${base} border border-green/30 bg-paper/70 text-green backdrop-blur hover:border-green hover:bg-paper`,
  light: `${base} bg-cream text-green-deep hover:bg-white`,
  ghost: `${base} px-4 text-green hover:bg-green/5`,
};
