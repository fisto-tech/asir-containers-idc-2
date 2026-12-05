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
  id: 'asir-containers-2026',
  title: 'Product Catalogue',
  subtitle: 'Digital Catalogue 2026',
  issuer: 'Asir Containers',
  edition: '2026',
  link: typeof window !== 'undefined' ? window.location.href : '',

  // Reading order = flip order (14 pages total).
  pages: [
    { src: '/pages/home-page.svg', title: 'Cover' },
    { src: '/pages/about-page.svg', title: 'About' },
    { src: '/pages/table-of-content-page.svg', title: 'Contents' },
    { src: '/pages/paint-container-1.svg', title: 'Paint Containers 01' },
    { src: '/pages/paint-container-2.svg', title: 'Paint Containers 02' },
    { src: '/pages/paint-container-3.svg', title: 'Paint Containers 03' },
    { src: '/pages/agro-container-1.svg', title: 'agro Containers 01' },
    { src: '/pages/agro-container-2.svg', title: 'agro Containers 02' },
    { src: '/pages/agro-container-3.svg', title: 'agro Containers 03' },
    { src: '/pages/food-container-1.svg', title: 'Food Containers 01' },
    { src: '/pages/food-container-2.svg', title: 'Food Containers 02' },
    { src: '/pages/food-container-3.svg', title: 'Food Containers 03' },
    { src: '/pages/food-container-4.svg', title: 'Food Containers 04' },
    { src: '/pages/lube-container-1.svg', title: 'Lube Containers 01' },
    { src: '/pages/lube-container-2.svg', title: 'Lube Containers 02' },
    { src: '/pages/contact-us-page.svg', title: 'Contact' },
  ],  

  /**
   * Optional table of contents. If omitted, one is generated from
   * `pages` automatically.
   * Keys starting with `#` jump to a group inside an SVG, e.g.
   *   { label: 'Meridian lamp', page: 4, target: '#p-meridian' }
   */
  contents: [
    { label: 'Home', page: 0, note: 'Cover · Page 01' },
    { label: 'About Us', page: 1, note: 'Company profile · Page 02' },
    { label: 'Table of Content', page: 2, note: 'Overview · Page 03' },
    { label: 'Paint Containers', page: 3, note: 'Pages 04 – 06' },
    { label: 'Agro Containers', page: 6, note: 'Pages 07 – 09' },
    { label: 'Food Containers', page: 9, note: 'Pages 10 – 13' },
    { label: 'Lube Containers', page: 13, note: 'Pages 14 – 15' },
    { label: 'Contact Us', page: 15, note: 'Back cover · Page 16' },
  ],
};

export const THEME = {
  brand: '#1565c0',
  brandDark: '#08213a',
};
