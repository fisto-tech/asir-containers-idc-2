/**
 * Catalogue configuration.
 * ------------------------------------------------------------------
 * Replace the entries in `pages` with your own SVG files:
 *  1. drop the .svg files into  public/pages/
 *  2. list them here, in reading order
 *  3. keep the `title` short — it is used in the table of contents and
 *     in the share text.
 *
 * Page 1 (the cover) and the last page are shown on their own, centred.
 * Everything in between is shown two-up on desktop and one-up on
 * tablet / phone.
 */
export const catalogue = {
  id: 'azure-2026',
  title: 'Azure Series',
  subtitle: 'Digital Catalogue 2026',
  issuer: 'Atlas',
  edition: 'Volume 01',
  link: typeof window !== 'undefined' ? window.location.href : '',

  // Reading order = flip order (14 pages total).
  pages: [
    { src: '/pages/home-page.svg', title: 'Cover' },
    { src: '/pages/about-page.svg', title: 'About' },
    { src: '/pages/table-of-content-page.svg', title: 'Contents' },
    { src: '/pages/food-container-1.svg', title: 'Showcase 04' },
    { src: '/pages/food-container-2.svg', title: 'Showcase 05' },
    { src: '/pages/food-container-3.svg', title: 'Showcase 06' },
    { src: '/pages/food-container-4.svg', title: 'Showcase 07' },
    { src: '/pages/food-container-1.svg', title: 'Showcase 08' },
    { src: '/pages/food-container-2.svg', title: 'Showcase 09' },
    { src: '/pages/food-container-1.svg', title: 'Food Containers 01' },
    { src: '/pages/food-container-2.svg', title: 'Food Containers 02' },
    { src: '/pages/food-container-3.svg', title: 'Food Containers 03' },
    { src: '/pages/food-container-4.svg', title: 'Food Containers 04' },
    { src: '/pages/contactus-last.svg', title: 'Contact' },
  ],  

  /**
   * Optional table of contents. If omitted, one is generated from
   * `pages` automatically.
   * Keys starting with `#` jump to a group inside an SVG, e.g.
   *   { label: 'Meridian lamp', page: 4, target: '#p-meridian' }
   */
  contents: null,
};

export const THEME = {
  brand: '#1565c0',
  brandDark: '#08213a',
};
