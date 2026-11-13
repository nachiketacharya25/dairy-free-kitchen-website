// About-page content the restaurant hasn't supplied yet. Leave null/empty until
// they confirm it; the matching sections stay hidden.
export const about = {
  story: null as string[] | null, // paragraphs
  founders: [] as { name: string; role: string; bio: string; photo?: string }[],
  established: null as string | null,
};
