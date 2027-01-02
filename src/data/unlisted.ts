// Pages that are live but unlisted: no nav link, noindex, and left out of sitemap.xml.
// Company pages (src/pages/<slug>.astro built with src/components/Pitch.astro) go here.
export const UNLISTED = ['openai', 'gemini', 'anthropic', 'anthropic-web', 'netomi', 'booking', 'soda',
  // Hebrew pages stay out of the sitemap while the wording is a draft
  'he', 'he/film', 'he/about',
  // trailer share pages
  'film/trailer', 'film/trailer-dont-go'];
