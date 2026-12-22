/**
 * SVG loading + sanitising + image hover scaling & group/text/button reveal tagging.
 *
 * Pages are fetched as *text* and injected as live <svg> nodes, so the
 * artwork is never rasterised, images scale on hover, and separate entrance
 * reveal animations work for <g> groups, <text>, and buttons.
 */

import {
  AGRO_PRODUCT_MODELS,
  FOOD_PRODUCT_MODELS,
  LUBE_PRODUCT_MODELS,
  PAINT_PRODUCT_MODELS,
} from './glbModels';

const cache = new Map();

/** Give every id in the document a page-unique prefix so two pages that both
 *  use id="clip0" or gradient "a" can live in the DOM side-by-side. */
function uniquifyIds(svgEl) {
  const prefix = `p${Math.random().toString(36).slice(2, 8)}-`;
  const map = new Map();

  svgEl.querySelectorAll('[id]').forEach((el) => {
    const old = el.id;
    if (!el.dataset.groupId) {
      el.dataset.groupId = old;
    }
    const next = prefix + old;
    map.set(old, next);
    el.id = next;
  });

  if (!map.size) return;

  const attrRefs = [
    'href',
    'xlink:href',
    'fill',
    'stroke',
    'filter',
    'clip-path',
    'mask',
    'style',
    'marker-start',
    'marker-end',
    'marker-mid',
  ];

  svgEl.querySelectorAll('*').forEach((el) => {
    attrRefs.forEach((a) => {
      const v = el.getAttribute(a);
      if (!v || !v.includes('#')) return;
      let next = v;
      map.forEach((newId, oldId) => {
        next = next
          .split(`#${oldId})`).join(`#${newId})`)
          .split(`#${oldId}"`).join(`#${newId}"`)
          .split(`#${oldId} `).join(`#${newId} `)
          .split(`url(#${oldId})`).join(`url(#${newId})`)
          .split(`#${oldId};`).join(`#${newId};`);
        if (next === `#${oldId}`) next = `#${newId}`;
      });
      if (next !== v) el.setAttribute(a, next);
    });

    if (el.tagName.toLowerCase() === 'style' && el.textContent) {
      let css = el.textContent;
      map.forEach((newId, oldId) => {
        css = css.split(`#${oldId}`).join(`#${newId}`);
      });
      el.textContent = css;
    }
  });
}

/** Remove scripts and inline event handlers from third-party SVG. */
function sanitize(svgEl) {
  svgEl.querySelectorAll('script, foreignObject').forEach((n) => n.remove());
  svgEl.querySelectorAll('*').forEach((el) => {
    [...el.attributes].forEach((attr) => {
      const name = attr.name.toLowerCase();
      if (name.startsWith('on')) el.removeAttribute(attr.name);
      if (
        (name === 'href' || name === 'xlink:href') &&
        /^\s*javascript:/i.test(attr.value)
      ) {
        el.removeAttribute(attr.name);
      }
    });
  });
}

/**
 * Classify elements inside the SVG for:
 *  1. Image hover scaling (`.svg-image-hover` on <image> elements — NO hover scale on <g> groups)
 *  2. Three distinct entrance reveal animations when a page opens:
 *     - `.reveal-group`  for <g> content groups / cards / sections
 *     - `.reveal-text`   for standalone <text> headings / paragraphs / labels
 *     - `.reveal-button` for buttons / CTA pills / badges / standalone accents
 */
const PAGE_LINK_MAP = {
  'page-1': 0, // page 1
  'page-2': 3, // page 4
  'page-3': 5, // page 6
};

const HOME_CIRCLE_IDS = ['circle-1', 'circle-2', 'circle-3', 'circle-4'];
const HOME_HEADING_LINE_IDS = [
  'STRENGTH',
  'YOU CAN FEEL',
  'QUALITY',
  'YOU CAN TRUST',
];
const HOME_CAPTION_IDS = ['caption-1', 'caption-2', 'caption-3'];

/**
 * Choreographed entrance animations for the cover (`home-page.svg`):
 *  - `background` (and root `Home page` / `logo`) remain completely static
 *  - `circle-1` .. `circle-4` pop up one by one (with hover scaling on inner shapes)
 *  - `main-heading` reveals line by line + accent bar
 *  - `caption-1` .. `caption-3` reveal one by one
 */
function tagHomePageReveal(svgEl) {
  const bgGroup = svgEl.querySelector('[data-group-id="background"]');

  // Keep hover zoom on product circle images, but never on static background layers
  svgEl.querySelectorAll('rect, path, circle, ellipse, polygon').forEach((shape) => {
    if (shape.closest('defs, clipPath, mask, pattern, symbol, marker')) return;
    if (bgGroup && bgGroup.contains(shape)) return;
    const fill = shape.getAttribute('fill') || '';
    const match = fill.match(/url\(#([^)]+)\)/);
    if (!match) return;
    const ref = svgEl.getElementById(match[1]);
    if (ref && ref.tagName.toLowerCase() === 'pattern' && ref.querySelector('image')) {
      if (shape.dataset.groupId === 'logo') return;
      shape.classList.add('svg-image-hover');
    }
  });

  // 1. Circles pop up one by one
  HOME_CIRCLE_IDS.forEach((id, idx) => {
    const circleGroup = svgEl.querySelector(`[data-group-id="${id}"]`);
    if (!circleGroup) return;
    circleGroup.classList.add('home-circle-popup');
    circleGroup.style.setProperty('--rev-delay', `${80 + idx * 160}ms`);
    circleGroup.style.setProperty('--rev-dur', '480ms');
  });

  // 2. Main heading text reveal (line by line + accent rule)
  const mainHeading = svgEl.querySelector('[data-group-id="main-heading"]');
  if (mainHeading) {
    let headingStep = 0;
    const seen = new Set();

    HOME_HEADING_LINE_IDS.forEach((id) => {
      const lineGroup = mainHeading.querySelector(`[data-group-id="${id}"]`);
      if (!lineGroup) return;
      seen.add(lineGroup);
      lineGroup.classList.add('home-heading-line');
      lineGroup.style.setProperty('--rev-delay', `${760 + headingStep * 120}ms`);
      lineGroup.style.setProperty('--rev-dur', '520ms');
      headingStep++;
    });

    mainHeading.querySelectorAll(':scope > g, :scope > text').forEach((el) => {
      if (seen.has(el)) return;
      el.classList.add('home-heading-line');
      el.style.setProperty('--rev-delay', `${760 + headingStep * 120}ms`);
      el.style.setProperty('--rev-dur', '520ms');
      headingStep++;
    });

    mainHeading.querySelectorAll(':scope > line').forEach((ln) => {
      ln.classList.add('home-heading-accent');
      ln.style.setProperty('--rev-delay', `${760 + headingStep * 120}ms`);
      ln.style.setProperty('--rev-dur', '420ms');
    });
  }

  // 3. Captions reveal one by one
  HOME_CAPTION_IDS.forEach((id, idx) => {
    const captionGroup = svgEl.querySelector(`[data-group-id="${id}"]`);
    if (!captionGroup) return;
    captionGroup.classList.add('home-caption-reveal');
    captionGroup.style.setProperty('--rev-delay', `${1380 + idx * 240}ms`);
    captionGroup.style.setProperty('--rev-dur', '520ms');
  });

  svgEl.dataset.revealDuration = '2520';
}

const ABOUT_CIRCLE_IDS = [
  'circle-1',
  'circle-2',
  'circle-3',
  'circle-4',
  'circle-5',
];
const ABOUT_CONNECTOR_DELAYS = {
  'Rectangle 7386': 780,
  'Rectangle 7387': 920,
  'Rectangle 7388': 1200,
};

/**
 * Choreographed entrance animations for the About Us page (`about-page.svg`):
 *  - `background`, `Ellipse 218`, `logo` stay static
 *  - `about-content` reveals top-to-bottom
 *  - `product-image` reveals right-to-left (with soft shadow fade)
 *  - `heading-2` reveals normally
 *  - `circle-1` .. `circle-5` pop up one by one
 *  - `bottom-icons` reveal one by one
 */
function tagAboutPageReveal(svgEl) {
  const bgGroup = svgEl.querySelector('[data-group-id="background"]');

  // Keep hover zoom on product-image and circle icons, never on background/logo
  svgEl.querySelectorAll('rect, path, circle, ellipse, polygon').forEach((shape) => {
    if (shape.closest('defs, clipPath, mask, pattern, symbol, marker')) return;
    if (bgGroup && bgGroup.contains(shape)) return;
    const gid = shape.dataset.groupId || '';
    if (gid === 'logo' || gid === 'Ellipse 218') return;
    if (shape.closest('[data-group-id="Ellipse 218"]')) return;
    const fill = shape.getAttribute('fill') || '';
    const match = fill.match(/url\(#([^)]+)\)/);
    if (!match) return;
    const ref = svgEl.getElementById(match[1]);
    if (ref && ref.tagName.toLowerCase() === 'pattern' && ref.querySelector('image')) {
      shape.classList.add('svg-image-hover');
    }
  });

  // 1. about-content: top to bottom reveal
  const aboutContent = svgEl.querySelector('[data-group-id="about-content"]');
  if (aboutContent) {
    aboutContent.classList.add('about-content-reveal');
    aboutContent.style.setProperty('--rev-delay', '60ms');
    aboutContent.style.setProperty('--rev-dur', '540ms');
  }

  // 2. product-image: right to left reveal (+ shadow group fade)
  const productImage = svgEl.querySelector('[data-group-id="product-image"]');
  if (productImage) {
    productImage.classList.add('about-product-reveal');
    productImage.style.setProperty('--rev-delay', '180ms');
    productImage.style.setProperty('--rev-dur', '560ms');
  }
  const productShadow = svgEl.querySelector('[data-group-id="Group 437"]');
  if (productShadow) {
    productShadow.classList.add('about-connector-reveal');
    productShadow.style.setProperty('--rev-delay', '260ms');
    productShadow.style.setProperty('--rev-dur', '480ms');
  }

  // 3. heading-2: normal reveal
  const heading2 = svgEl.querySelector('[data-group-id="heading-2"]');
  if (heading2) {
    heading2.classList.add('about-heading-reveal');
    heading2.style.setProperty('--rev-delay', '420ms');
    heading2.style.setProperty('--rev-dur', '480ms');
  }

  // 4. circle-1 .. circle-5: popup reveal one by one
  ABOUT_CIRCLE_IDS.forEach((id, idx) => {
    const circleGroup = svgEl.querySelector(`[data-group-id="${id}"]`);
    if (!circleGroup) return;
    circleGroup.classList.add('about-circle-popup');
    circleGroup.style.setProperty('--rev-delay', `${580 + idx * 140}ms`);
    circleGroup.style.setProperty('--rev-dur', '440ms');
  });

  Object.entries(ABOUT_CONNECTOR_DELAYS).forEach(([id, delay]) => {
    const conn = svgEl.querySelector(`[data-group-id="${id}"]`);
    if (!conn) return;
    conn.classList.add('about-connector-reveal');
    conn.style.setProperty('--rev-delay', `${delay}ms`);
    conn.style.setProperty('--rev-dur', '320ms');
  });

  // 5. bottom-icons: one by one reveal
  const bottomIcons = svgEl.querySelector('[data-group-id="bottom-icons"]');
  if (bottomIcons) {
    let iconStep = 0;
    [...bottomIcons.children].forEach((child) => {
      const tag = child.tagName.toLowerCase();
      if (tag === 'g') {
        child.classList.add('about-bottom-icon-reveal');
        child.style.setProperty('--rev-delay', `${1420 + iconStep * 120}ms`);
        child.style.setProperty('--rev-dur', '440ms');
        iconStep++;
      } else if (tag === 'line') {
        child.classList.add('about-connector-reveal');
        const lineDelay = 1420 + Math.max(0, iconStep - 1) * 120 + 60;
        child.style.setProperty('--rev-delay', `${lineDelay}ms`);
        child.style.setProperty('--rev-dur', '320ms');
      }
    });
  }

  svgEl.dataset.revealDuration = '2580';
}

const TOC_ITEMS = [
  {
    contentIds: ['content-1'],
    productId: 'product-1',
    directionClass: 'toc-left-to-right',
    delay: 260,
    pageIndex: 3, // Page 04 (Paint Containers 01)
  },
  {
    contentIds: ['content-2'],
    productId: 'product-2',
    directionClass: 'toc-right-to-left',
    delay: 560,
    pageIndex: 7, // Page 08 (Agro Containers 01)
  },
  {
    contentIds: ['content-3'],
    productId: 'product-3',
    directionClass: 'toc-left-to-right',
    delay: 860,
    pageIndex: 9, // Page 10 (Food Containers 01)
  },
  {
    contentIds: ['content-4', 'Frame 1321318466_4'],
    productId: 'product-4',
    directionClass: 'toc-right-to-left',
    delay: 1160,
    pageIndex: 11, // Page 12 (Lube Containers 01)
  },
];

/**
 * Choreographed entrance animations and page links for the Table of Contents (`table-of-content-page.svg`):
 *  - `heading` reveals top-to-bottom
 *  - `logo` reveals normally
 *  - `content-1` & `product-1` reveal left-to-right  -> navigates to Page 04
 *  - `content-2` & `product-2` reveal right-to-left  -> navigates to Page 08
 *  - `content-3` & `product-3` reveal left-to-right  -> navigates to Page 10
 *  - `content-4` & `product-4` reveal right-to-left  -> navigates to Page 12
 */
function tagTocPageReveal(svgEl) {
  const heading = svgEl.querySelector('[data-group-id="heading"]');
  if (heading) {
    heading.classList.add('toc-heading-reveal');
    heading.style.setProperty('--rev-delay', '60ms');
    heading.style.setProperty('--rev-dur', '520ms');
  }

  const logo = svgEl.querySelector('[data-group-id="logo"]');
  if (logo) {
    logo.classList.add('toc-logo-reveal');
    logo.style.setProperty('--rev-delay', '140ms');
    logo.style.setProperty('--rev-dur', '460ms');
  }

  TOC_ITEMS.forEach(({ contentIds, productId, directionClass, delay, pageIndex }) => {
    contentIds.forEach((cid) => {
      const contentEl = svgEl.querySelector(`[data-group-id="${cid}"]`);
      if (!contentEl) return;
      contentEl.classList.add(directionClass, 'svg-toc-card-link');
      contentEl.dataset.goToPage = String(pageIndex);
      contentEl.style.setProperty('--rev-delay', `${delay}ms`);
      contentEl.style.setProperty('--rev-dur', '520ms');
    });

    const productEl = svgEl.querySelector(`[data-group-id="${productId}"]`);
    if (productEl) {
      productEl.classList.add(directionClass, 'svg-page-link');
      productEl.dataset.goToPage = String(pageIndex);
      productEl.style.setProperty('--rev-delay', `${delay + 80}ms`);
      productEl.style.setProperty('--rev-dur', '520ms');
    }
  });

  svgEl.dataset.revealDuration = '1900';
}

const FOOD_RIGHT_SIDE_NUMS = new Set([2, 5, 8, 11]);

/**
 * Choreographed entrance animations for Food Container showcase pages (`food-container-1..4.svg`):
 *  - `heading` reveals top-to-bottom; `logo` / `top-image` reveal normally
 *  - Items 1, 3, 4, 6, 7, 9, 10: `bg-N` left-to-right, `product-N-content` right-to-left
 *  - Items 2, 5, 8, 11: `bg-N` right-to-left, `product-N-content` left-to-right
 *  - `product-N` & corresponding `360-icon*` pop up
 *  - `product-N-icons` spec badges pop up one by one
 */
function tagFoodPageReveal(svgEl) {
  const heading = svgEl.querySelector('[data-group-id="heading"]');
  if (heading) {
    heading.classList.add('food-heading-reveal');
    heading.style.setProperty('--rev-delay', '40ms');
    heading.style.setProperty('--rev-dur', '480ms');
  }

  ['logo', 'top-image'].forEach((id, idx) => {
    const el = svgEl.querySelector(`[data-group-id="${id}"]`);
    if (!el) return;
    el.classList.add('food-normal-reveal');
    el.style.setProperty('--rev-delay', `${80 + idx * 50}ms`);
    el.style.setProperty('--rev-dur', '440ms');
  });

  // Discover product numbers present on this page (e.g. [1,2,3], [4,5,6], [7,8,9], [10,11])
  const productNums = [];
  svgEl.querySelectorAll('[data-group-id]').forEach((el) => {
    const match = (el.dataset.groupId || '').match(/^product-(\d+)$/);
    if (match) {
      productNums.push(Number(match[1]));
    }
  });
  productNums.sort((a, b) => a - b);

  // Match 360-icon* elements top-to-bottom with product rows
  const icons360 = [...svgEl.querySelectorAll('[data-group-id^="360-icon"]')].sort(
    (a, b) =>
      parseFloat(a.getAttribute('y') || '0') -
      parseFloat(b.getAttribute('y') || '0')
  );

  let maxEndMs = 600;

  productNums.forEach((num, rowIdx) => {
    const rowBase = 180 + rowIdx * 480;
    const isRightLayout = FOOD_RIGHT_SIDE_NUMS.has(num);

    const bgEl = svgEl.querySelector(`[data-group-id="bg-${num}"]`);
    if (bgEl) {
      bgEl.classList.add(
        isRightLayout ? 'food-right-to-left' : 'food-left-to-right'
      );
      bgEl.style.setProperty('--rev-delay', `${rowBase}ms`);
      bgEl.style.setProperty('--rev-dur', '500ms');
      maxEndMs = Math.max(maxEndMs, rowBase + 500);
    }

    const productEl = svgEl.querySelector(`[data-group-id="product-${num}"]`);
    const modelId = FOOD_PRODUCT_MODELS[num];
    if (productEl) {
      productEl.classList.add('food-product-popup');
      productEl.style.setProperty('--rev-delay', `${rowBase + 110}ms`);
      productEl.style.setProperty('--rev-dur', '460ms');
      if (modelId) {
        productEl.dataset.modelId = modelId;
        productEl.classList.add('svg-360-link');
      }
      productEl
        .querySelectorAll(':scope > rect, [data-group-id^="image 179"]')
        .forEach((imgRect) => {
          imgRect.classList.add('svg-image-hover');
        });
      maxEndMs = Math.max(maxEndMs, rowBase + 110 + 460);
    }

    const icon360El = icons360[rowIdx];
    if (icon360El) {
      icon360El.classList.add('food-product-popup');
      icon360El.style.setProperty('--rev-delay', `${rowBase + 220}ms`);
      icon360El.style.setProperty('--rev-dur', '420ms');
      if (modelId) {
        icon360El.dataset.modelId = modelId;
        icon360El.classList.add('svg-360-link', 'svg-image-hover');
      }
      maxEndMs = Math.max(maxEndMs, rowBase + 220 + 420);
    }

    const contentEl = svgEl.querySelector(
      `[data-group-id="product-${num}-content"]`
    );
    if (contentEl) {
      contentEl.classList.add(
        isRightLayout ? 'food-left-to-right' : 'food-right-to-left'
      );
      contentEl.style.setProperty('--rev-delay', `${rowBase + 160}ms`);
      contentEl.style.setProperty('--rev-dur', '500ms');
      maxEndMs = Math.max(maxEndMs, rowBase + 160 + 500);
    }

    const iconsGroup = svgEl.querySelector(
      `[data-group-id="product-${num}-icons"]`
    );
    if (iconsGroup) {
      let iconStep = 0;
      [...iconsGroup.children].forEach((child) => {
        const tag = child.tagName.toLowerCase();
        if (tag === 'g') {
          const delay = rowBase + 280 + iconStep * 95;
          child.classList.add('food-icon-popup');
          child.style.setProperty('--rev-delay', `${delay}ms`);
          child.style.setProperty('--rev-dur', '400ms');
          maxEndMs = Math.max(maxEndMs, delay + 400);
          iconStep++;
        } else if (tag === 'path' || tag === 'line') {
          const delay = rowBase + 320 + Math.max(0, iconStep - 1) * 95;
          child.classList.add('about-connector-reveal');
          child.style.setProperty('--rev-delay', `${delay}ms`);
          child.style.setProperty('--rev-dur', '280ms');
          maxEndMs = Math.max(maxEndMs, delay + 280);
        }
      });
    }
  });

  svgEl.dataset.revealDuration = String(maxEndMs + 120);
}

const LUBE_IMAGE_DELAYS = {
  1: 1440,
  2: 1580,
  3: 1720,
  4: 1860,
  5: 2000,
};

function staggerSpecRow(rowEl, rowDelay, textClass, iconClass = 'lube-icon-reveal') {
  let localMaxEnd = rowDelay;
  const iconBadge = rowEl.querySelector(':scope > [data-group-id^="Group 2999"]');
  if (iconBadge) {
    iconBadge.classList.add(iconClass);
    iconBadge.style.setProperty('--rev-delay', `${rowDelay}ms`);
    iconBadge.style.setProperty('--rev-dur', '360ms');
    localMaxEnd = Math.max(localMaxEnd, rowDelay + 360);

    [...rowEl.children].forEach((sub) => {
      if (sub === iconBadge) return;
      sub.classList.add(textClass);
      sub.style.setProperty('--rev-delay', `${rowDelay + 35}ms`);
      sub.style.setProperty('--rev-dur', '360ms');
      localMaxEnd = Math.max(localMaxEnd, rowDelay + 35 + 360);
    });
  } else {
    rowEl.classList.add(textClass);
    rowEl.style.setProperty('--rev-delay', `${rowDelay}ms`);
    rowEl.style.setProperty('--rev-dur', '360ms');
    localMaxEnd = Math.max(localMaxEnd, rowDelay + 360);
  }
  return localMaxEnd;
}

function staggerLubeContent(contentEl, baseDelay) {
  const specsEl = contentEl.querySelector(':scope > [data-group-id^="Frame 1321318730"]');
  const headerChildren = [...contentEl.children].filter((child) => child !== specsEl);

  if (!specsEl && !headerChildren.length) {
    contentEl.classList.add('lube-content-reveal');
    contentEl.style.setProperty('--rev-delay', `${baseDelay}ms`);
    contentEl.style.setProperty('--rev-dur', '520ms');
    return baseDelay + 520;
  }

  let localMaxEnd = baseDelay;
  headerChildren.forEach((child, idx) => {
    const delay = baseDelay + idx * 65;
    const dur = child.tagName.toLowerCase() === 'path' ? 300 : 400;
    child.classList.add('lube-content-reveal');
    child.style.setProperty('--rev-delay', `${delay}ms`);
    child.style.setProperty('--rev-dur', `${dur}ms`);
    localMaxEnd = Math.max(localMaxEnd, delay + dur);
  });

  if (specsEl) {
    const specBase = baseDelay + headerChildren.length * 65 + 40;
    let specIdx = 0;
    [...specsEl.children].forEach((child) => {
      if (child.tagName.toLowerCase() === 'g') {
        const rowDelay = specBase + specIdx * 75;
        localMaxEnd = Math.max(
          localMaxEnd,
          staggerSpecRow(child, rowDelay, 'lube-content-reveal', 'lube-icon-reveal')
        );
        specIdx += 1;
      } else {
        const divDelay = specBase + Math.max(0, specIdx - 1) * 75 + 45;
        child.classList.add('lube-content-reveal');
        child.style.setProperty('--rev-delay', `${divDelay}ms`);
        child.style.setProperty('--rev-dur', '300ms');
        localMaxEnd = Math.max(localMaxEnd, divDelay + 300);
      }
    });
  }

  return localMaxEnd;
}

/**
 * Choreographed entrance animations for Lube Container pages (`lube-container-1..2.svg`):
 *  - `heading` & `logo` reveal cleanly
 *  - `circle-1..6` popup animation
 *  - `product-1..6` popup animation (with hover zoom on container image & 360° click)
 *  - `content-1..6` one by one text & spec icon reveal animation
 *  - `image-1..5` one by one reveal across the bottom gallery strip
 */
function tagLubePageReveal(svgEl) {
  const heading = svgEl.querySelector('[data-group-id="heading"]');
  if (heading) {
    heading.classList.add('lube-heading-reveal');
    heading.style.setProperty('--rev-delay', '40ms');
    heading.style.setProperty('--rev-dur', '460ms');
  }

  const logo = svgEl.querySelector('[data-group-id="logo"]');
  if (logo) {
    logo.classList.add('lube-normal-reveal');
    logo.style.setProperty('--rev-delay', '90ms');
    logo.style.setProperty('--rev-dur', '440ms');
  }

  // Discover item numbers on this page ([1, 2, 3] on page 1, [4, 5, 6] on page 2)
  const itemSet = new Set();
  svgEl.querySelectorAll('[data-group-id]').forEach((el) => {
    const match = (el.dataset.groupId || '').match(/^content-(\d+)$/);
    if (match) itemSet.add(Number(match[1]));
  });
  const itemNums = [...itemSet].sort((a, b) => a - b);

  let maxEndMs = 600;

  itemNums.forEach((num, idx) => {
    const stepOffset = idx * 180;

    // 1. circle-1..6 popup animation
    const circleEl = svgEl.querySelector(`[data-group-id="circle-${num}"]`);
    if (circleEl) {
      const delay = 100 + stepOffset;
      circleEl.classList.add('lube-circle-popup');
      circleEl.style.setProperty('--rev-delay', `${delay}ms`);
      circleEl.style.setProperty('--rev-dur', '460ms');
      maxEndMs = Math.max(maxEndMs, delay + 460);
    }

    // 2. product-1..6 popup animation + 360° viewer trigger & hover zoom (no shadow)
    const productEl = svgEl.querySelector(`[data-group-id="product-${num}"]`);
    const lubeModelId = LUBE_PRODUCT_MODELS[num];
    if (productEl) {
      const delay = 220 + stepOffset;
      productEl.classList.add('lube-product-popup');
      productEl.style.setProperty('--rev-delay', `${delay}ms`);
      productEl.style.setProperty('--rev-dur', '460ms');
      if (lubeModelId) {
        productEl.dataset.modelId = lubeModelId;
        productEl.classList.add('svg-360-link');
      }
      productEl
        .querySelectorAll(':scope > g rect, :scope > rect')
        .forEach((imgRect) => {
          imgRect.classList.add('svg-image-hover');
        });
      maxEndMs = Math.max(maxEndMs, delay + 460);
    }

    // 3. content-1..6 one-by-one text & icon reveal animation
    const contentEl = svgEl.querySelector(`[data-group-id="content-${num}"]`);
    if (contentEl) {
      maxEndMs = Math.max(maxEndMs, staggerLubeContent(contentEl, 340 + stepOffset));
    }

    // 4. legacy icons-1..N fallback if present outside content-N
    const iconsGroup = svgEl.querySelector(`[data-group-id="icons-${num}"]`);
    if (iconsGroup) {
      const iconItems = [...iconsGroup.querySelectorAll('g')].filter((g) =>
        g.querySelector(':scope > [data-group-id^="Group 2999"]')
      );
      iconItems.forEach((iconEl, iconIdx) => {
        const delay = 760 + stepOffset + iconIdx * 90;
        iconEl.classList.add('lube-icon-reveal');
        iconEl.style.setProperty('--rev-delay', `${delay}ms`);
        iconEl.style.setProperty('--rev-dur', '400ms');
        maxEndMs = Math.max(maxEndMs, delay + 400);
      });
    }
  });

  // 5. image-1..5 reveal one by one
  svgEl.querySelectorAll('[data-group-id^="image-"]').forEach((imgEl) => {
    const match = (imgEl.dataset.groupId || '').match(/^image-(\d+)$/);
    if (!match) return;
    const imgNum = Number(match[1]);
    const delay = LUBE_IMAGE_DELAYS[imgNum] ?? 1440 + (imgNum - 1) * 140;
    imgEl.classList.add('lube-bottom-image-reveal');
    imgEl.style.setProperty('--rev-delay', `${delay}ms`);
    imgEl.style.setProperty('--rev-dur', '460ms');
    maxEndMs = Math.max(maxEndMs, delay + 460);
  });

  svgEl.dataset.revealDuration = String(maxEndMs + 120);
}

const CONTACT_SEQUENCE_IDS = [
  'contact-us',
  'caption',
  'name',
  'phone',
  'location',
  'mail-id',
  'qr-code',
];

const CONTACT_PHONE_PRIMARY = 'tel:+919080647468';
const CONTACT_PHONE_SECONDARY = 'tel:+919443126302';
const CONTACT_EMAIL = 'mailto:asircontainers@gmail.com';
const CONTACT_LOCATION_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Asir Containers, 1/734-C1, Pallapatti Road, Thiruthangal, Sivakasi 626 130');

/**
 * Choreographed one-by-one reveal for the Contact Us page (`contact-us-page.svg`):
 *  - Only `contact-us`, `caption`, `name`, `phone`, `location`, `mail-id`, `qr-code` animate
 *  - Background, photo (`Rectangle 131`), arches, and `logo` stay completely static
 *  - Wires `phone`, `location`, and `mail-id` for desktop click & mobile tap
 */
function tagContactPageReveal(svgEl) {
  let maxEndMs = 500;

  CONTACT_SEQUENCE_IDS.forEach((id, idx) => {
    const el = svgEl.querySelector(`[data-group-id="${id}"]`);
    if (!el) return;
    const delay = 80 + idx * 150;
    const dur = 480;
    el.classList.add('contact-item-reveal');
    el.style.setProperty('--rev-delay', `${delay}ms`);
    el.style.setProperty('--rev-dur', `${dur}ms`);
    maxEndMs = Math.max(maxEndMs, delay + dur);
  });

  const phoneGroup = svgEl.querySelector('[data-group-id="phone"]');
  if (phoneGroup) {
    const primaryNum = phoneGroup.querySelector('[data-group-id="+91 90806 47468"]');
    const secondaryNum = phoneGroup.querySelector('[data-group-id="+91 94431 26302"]');
    const callIcon = phoneGroup.querySelector('[data-group-id="famicons:call"]');
    if (primaryNum) {
      primaryNum.dataset.contactHref = CONTACT_PHONE_PRIMARY;
      primaryNum.classList.add('svg-contact-link');
    }
    if (secondaryNum) {
      secondaryNum.dataset.contactHref = CONTACT_PHONE_SECONDARY;
      secondaryNum.classList.add('svg-contact-link');
    }
    if (callIcon) {
      callIcon.dataset.contactHref = CONTACT_PHONE_PRIMARY;
      callIcon.classList.add('svg-contact-link');
    }
  }

  const locationGroup = svgEl.querySelector('[data-group-id="location"]');
  if (locationGroup) {
    locationGroup.dataset.contactHref = CONTACT_LOCATION_URL;
    locationGroup.classList.add('svg-contact-link');
  }

  const mailGroup = svgEl.querySelector('[data-group-id="mail-id"]');
  if (mailGroup) {
    mailGroup.dataset.contactHref = CONTACT_EMAIL;
    mailGroup.classList.add('svg-contact-link');
  }

  svgEl.dataset.revealDuration = String(maxEndMs + 120);
}

const PAINT_COLUMN_KEYS = [
  { cards: ['500ml'] },
  { cards: ['1ltr-a'] },
  { cards: ['1ltr-b', '1ltrb'] },
  { cards: ['4ltr'] },
  { cards: ['10ltr'] },
  { cards: ['10ltr-t', '10-ltr-t'], products: ['10ltr-t-product', '10-ltr-t-product'] },
  { cards: ['10ltr-p', '10-ltr-p'], products: ['10ltr-p-product', '10-ltr-p-product'] },
  { cards: ['20ltr-a'] },
  { cards: ['20ltr-b'] },
  { cards: ['20ltr-t-a'] },
  { cards: ['20ltr-p-a'] },
  { cards: ['20ltr-t-b'] },
  { cards: ['20ltr-p-b'] },
  { cards: ['10kg-t'], products: ['10kg-t-product', '10kg-product'] },
  { cards: ['1kg'] },
  { cards: ['2kg'] },
  { cards: ['5kg'] },
  { cards: ['10kg'] },
  { cards: ['20kg-t'], products: ['20kg-t-product', '20kg-p-product'] },
  { cards: ['20kg-p'], products: ['20kg-p-product', '20kg-p-product_2'] },
  { cards: ['20kg'] },
];

const PAINT_CARD_SELECTOR = PAINT_COLUMN_KEYS.flatMap((entry) =>
  (Array.isArray(entry) ? entry : entry.cards).map((id) => `[data-group-id="${id}"]`)
).join(', ');

const AGRO_COLUMN_KEYS = [
  { cards: ['20ltr-p-a'] },
  { cards: ['20ltr-p-b'] },
  { cards: ['10ltr-p'] },
  { cards: ['5ltr'], products: ['5ltr-product', '5-ltr-product', '5-ltr'] },
  { cards: ['10kg-p'] },
  { cards: ['5kg'] },
  { cards: ['2kg'], products: ['2kg-product', '2kg_2'] },
  ['500ml'],
  ['1ltr-a'],
  ['1ltr-b', '1ltrb'],
  ['4ltr'],
  ['10ltr'],
  ['20ltr-a', '20-ltr-a'],
  ['20ltr-b', '20-ltr-b'],
  ['10kg'],
  ['20kg'],
];

function findByAliases(svgEl, aliases, suffix = '', skipEls = null) {
  for (const alias of aliases) {
    const el = svgEl.querySelector(`[data-group-id="${alias}${suffix}"]`);
    if (el && !skipEls?.has(el)) return { alias, el };
  }
  return null;
}

function staggerPaintCardContents(cardEl, colBase) {
  const titleEl = cardEl.querySelector(':scope > [data-group-id^="Frame 1321318583"]');
  const codeEl = cardEl.querySelector(':scope > [data-group-id^="Frame 1321318653"]');
  const captionEl = cardEl.querySelector(':scope > [data-group-id^="Frame 1321318643"]');
  const specsEl = cardEl.querySelector(':scope > [data-group-id^="Frame 1321318609"]');

  if (!titleEl && !specsEl) {
    cardEl.classList.add('paint-card-reveal');
    cardEl.style.setProperty('--rev-delay', `${colBase}ms`);
    cardEl.style.setProperty('--rev-dur', '460ms');
    return colBase + 460;
  }

  let localMaxEnd = colBase + 380;
  const headerParts = [titleEl, codeEl, captionEl].filter(Boolean);
  headerParts.forEach((el, idx) => {
    const delay = colBase + idx * 65;
    const dur = 380;
    el.classList.add('paint-normal-reveal');
    el.style.setProperty('--rev-delay', `${delay}ms`);
    el.style.setProperty('--rev-dur', `${dur}ms`);
    localMaxEnd = Math.max(localMaxEnd, delay + dur);
  });

  if (specsEl) {
    let specIdx = 0;
    const specBase = colBase + headerParts.length * 65;
    [...specsEl.children].forEach((child) => {
      if (child.tagName.toLowerCase() === 'g') {
        const rowDelay = specBase + specIdx * 75;
        localMaxEnd = Math.max(
          localMaxEnd,
          staggerSpecRow(child, rowDelay, 'paint-normal-reveal', 'lube-icon-reveal')
        );
        specIdx += 1;
      } else {
        const divDelay = specBase + Math.max(0, specIdx - 1) * 75 + 45;
        child.classList.add('paint-normal-reveal');
        child.style.setProperty('--rev-delay', `${divDelay}ms`);
        child.style.setProperty('--rev-dur', '300ms');
        localMaxEnd = Math.max(localMaxEnd, divDelay + 300);
      }
    });
  }

  return localMaxEnd;
}

/**
 * Shared choreographed entrance animation & 360° viewer links for column/card product pages
 * (Paint Container pages and Agro Container pages).
 */
function tagColumnCatalogReveal(
  svgEl,
  {
    columnKeys,
    modelMap,
    iconSortAttr = 'x',
    includeFixed360Rects = false,
    revealInsideItems = false,
  }
) {
  const heading = svgEl.querySelector('[data-group-id="heading"]');
  if (heading) {
    heading.classList.add('paint-heading-reveal');
    heading.style.setProperty('--rev-delay', '40ms');
    heading.style.setProperty('--rev-dur', '460ms');
  }

  const logo = svgEl.querySelector('[data-group-id="logo"]');
  if (logo) {
    logo.classList.add('paint-normal-reveal');
    logo.style.setProperty('--rev-delay', '80ms');
    logo.style.setProperty('--rev-dur', '420ms');
  }

  const activeItems = [];
  columnKeys.forEach((entry) => {
    const aliases = Array.isArray(entry) ? entry : entry.cards;
    const productAliases = Array.isArray(entry)
      ? aliases.map((alias) => `${alias}-product`)
      : entry.products || aliases.map((alias) => `${alias}-product`);
    const matched = findByAliases(svgEl, aliases);
    if (matched) {
      activeItems.push({
        aliases,
        productAliases,
        key: matched.alias,
        cardEl: matched.el,
      });
    }
  });

  const iconSet = new Set(svgEl.querySelectorAll('[data-group-id^="360-icon"]'));
  if (includeFixed360Rects) {
    svgEl.querySelectorAll('rect[width="40"][height="26"]').forEach((el) => {
      iconSet.add(el);
    });
  }
  const icons360 = [...iconSet].sort(
    (a, b) =>
      parseFloat(a.getAttribute(iconSortAttr) || '0') -
      parseFloat(b.getAttribute(iconSortAttr) || '0')
  );

  let maxEndMs = 540;
  const usedProducts = new Set();
  const colStep = revealInsideItems ? 180 : 220;
  const startBase = revealInsideItems ? 100 : 120;

  activeItems.forEach(({ aliases, productAliases, key, cardEl }, colIdx) => {
    const colBase = startBase + colIdx * colStep;
    const modelId =
      modelMap[key] || aliases.map((alias) => modelMap[alias]).find(Boolean);

    if (revealInsideItems) {
      maxEndMs = Math.max(maxEndMs, staggerPaintCardContents(cardEl, colBase));
    } else {
      cardEl.classList.add('paint-card-reveal');
      cardEl.style.setProperty('--rev-delay', `${colBase}ms`);
      cardEl.style.setProperty('--rev-dur', '460ms');
      maxEndMs = Math.max(maxEndMs, colBase + 460);
    }

    const productDelay = colBase + (revealInsideItems ? 380 : 100);
    const iconDelay = colBase + (revealInsideItems ? 460 : 180);

    const productMatch = findByAliases(svgEl, productAliases, '', usedProducts);
    const productEl = productMatch?.el;
    if (productEl) {
      usedProducts.add(productEl);
      productEl.classList.add('paint-product-popup');
      productEl.style.setProperty('--rev-delay', `${productDelay}ms`);
      productEl.style.setProperty('--rev-dur', '440ms');
      if (modelId) {
        productEl.dataset.modelId = modelId;
        productEl.classList.add('svg-360-link');
      }
      productEl
        .querySelectorAll(':scope > rect, [data-group-id^="image 179"]')
        .forEach((imgRect) => {
          imgRect.classList.add('svg-image-hover');
        });
      maxEndMs = Math.max(maxEndMs, productDelay + 440);
    }

    const icon360El = icons360[colIdx];
    if (icon360El) {
      icon360El.classList.add('paint-product-popup');
      icon360El.style.setProperty('--rev-delay', `${iconDelay}ms`);
      icon360El.style.setProperty('--rev-dur', '400ms');
      if (modelId) {
        icon360El.dataset.modelId = modelId;
        icon360El.classList.add('svg-360-link', 'svg-image-hover');
      }
      maxEndMs = Math.max(maxEndMs, iconDelay + 400);
    }
  });

  svgEl.dataset.revealDuration = String(maxEndMs + 120);
}

/**
 * Choreographed entrance animations and 360° viewer links for Paint Container pages (`paint-container-1..4.svg`):
 *  - `heading` & `logo` reveal cleanly
 *  - Inside each card (`500ml`, `1ltr-a`, `1ltr-b`/`1ltrb`, `4ltr`, `10ltr-t`, `10ltr-p`, `20ltr-t-a`, `20ltr-p-a`, `20ltr-t-b`, `20ltr-p-b`, `20kg-t`, `20kg-p`, `10kg-t`, `1kg`),
 *    heading, product code, caption, and spec rows + icons reveal one by one when the page becomes active
 *  - Product images (`*-product`) & paired `360-icon*` pop up, scale cleanly on hover (no shadow), and open the 360° viewer tab
 */
function tagPaintPageReveal(svgEl) {
  tagColumnCatalogReveal(svgEl, {
    columnKeys: PAINT_COLUMN_KEYS,
    modelMap: PAINT_PRODUCT_MODELS,
    iconSortAttr: 'x',
    revealInsideItems: true,
  });
}

/**
 * Choreographed entrance animations and 360° viewer links for Agro Container pages (`agro-container-1..3.svg`):
 *  - `heading` & `logo` reveal cleanly
 *  - Cards (`500ml`, `1ltr-a`, `1ltr-b`/`1ltrb`, `4ltr`, `5ltr`, `10ltr`, `20ltr-a`/`20-ltr-a`, `20ltr-b`/`20-ltr-b`, `10kg`, `20kg`)
 *    reveal one by one when the page becomes active
 *  - Product images (`*-product`) & paired 360° icons pop up, scale cleanly on hover (no shadow), and open the 360° viewer tab
 */
function tagAgroPageReveal(svgEl) {
  tagColumnCatalogReveal(svgEl, {
    columnKeys: AGRO_COLUMN_KEYS,
    modelMap: AGRO_PRODUCT_MODELS,
    iconSortAttr: 'y',
    includeFixed360Rects: true,
  });
}

function tagInteractiveAndReveal(svgEl) {
  svgEl.setAttribute('shape-rendering', 'geometricPrecision');
  // 0. Tag page navigation links (page-1 -> 1, page-2 -> 4, page-3 -> 6)
  //    and popup trigger (page-4 -> 3D model coming soon).
  //    General IDs like image123, group, path, stroke, etc. are ignored.
  svgEl.querySelectorAll('[data-group-id]').forEach((el) => {
    const key = (el.dataset.groupId || '').toLowerCase();
    if (key in PAGE_LINK_MAP) {
      el.classList.add('svg-page-link');
      el.dataset.goToPage = String(PAGE_LINK_MAP[key]);
    } else if (key === 'page-4') {
      el.classList.add('svg-page-link');
      el.dataset.popup = '3d-coming-soon';
    }
  });

  if (svgEl.querySelector('[data-group-id="Home page"], [data-group-id="home-page"]')) {
    tagHomePageReveal(svgEl);
    return;
  }

  if (svgEl.querySelector('[data-group-id="About us"], [data-group-id="about-page"]')) {
    tagAboutPageReveal(svgEl);
    return;
  }

  if (svgEl.querySelector('[data-group-id="ago"], [data-group-id^="agro-container-"]')) {
    tagAgroPageReveal(svgEl);
    return;
  }

  if (svgEl.querySelector(PAINT_CARD_SELECTOR)) {
    tagPaintPageReveal(svgEl);
    return;
  }

  if (svgEl.querySelector('[data-group-id="TOC"], [data-group-id="table-of-content-page"]')) {
    tagTocPageReveal(svgEl);
    return;
  }

  if (svgEl.querySelector('[data-group-id="food"], [data-group-id^="food-container-"]')) {
    tagFoodPageReveal(svgEl);
    return;
  }

  if (svgEl.querySelector('[data-group-id="lube"], [data-group-id^="lube-container-"]')) {
    tagLubePageReveal(svgEl);
    return;
  }

  if (svgEl.querySelector('[data-group-id="Contact us"], [data-group-id="contact-us-page"]')) {
    tagContactPageReveal(svgEl);
    return;
  }

  // 1. Tag all <image> elements (and any element with data-role="image" / data-image="true")
  //    plus <rect>/<path>/etc. filled with a <pattern> containing an <image>
  const imageTargets = new Set(
    svgEl.querySelectorAll('image, [data-role="image"], [data-image="true"]')
  );

  svgEl.querySelectorAll('rect, path, circle, ellipse, polygon').forEach((shape) => {
    if (shape.closest('defs, clipPath, mask, pattern, symbol, marker')) return;
    const fill = shape.getAttribute('fill') || '';
    const match = fill.match(/url\(#([^)]+)\)/);
    if (!match) return;
    const ref = svgEl.getElementById(match[1]);
    if (ref && ref.tagName.toLowerCase() === 'pattern' && ref.querySelector('image')) {
      imageTargets.add(shape);
    }
  });

  imageTargets.forEach((img) => {
    if (img.closest('defs, clipPath, mask, pattern, symbol, marker')) return;
    img.classList.add('svg-image-hover');
    if (!img.closest('.reveal-group, .reveal-button')) {
      img.classList.add('reveal-group');
    }
  });

  // 2. Tag <g> groups for entrance reveal ONLY (no group hover animation)
  const allGroups = [...svgEl.querySelectorAll('g')];

  allGroups.forEach((g) => {
    if (g.closest('defs, clipPath, mask, pattern, symbol, marker')) return;
    if (g.dataset.hotspot === 'false') return;
    if (g.children.length === 0) return;

    const rawId = g.dataset.groupId || g.id || '';
    const isButton =
      g.dataset.role === 'button' ||
      /\b(btn|button|cta|badge|pill)\b/i.test(rawId);

    if (isButton) {
      g.classList.add('reveal-button');
      return;
    }

    const childGroups = g.querySelectorAll(':scope > g');
    if (childGroups.length > 0) {
      const hasDirectCardBg = g.querySelector(
        ':scope > rect, :scope > circle, :scope > ellipse, :scope > path, :scope > polygon'
      );
      if (!hasDirectCardBg) {
        return;
      }
    }

    g.classList.add('reveal-group');
  });

  // 3. Tag standalone <text> elements (outside .reveal-group / .reveal-button)
  svgEl.querySelectorAll('text').forEach((txt) => {
    if (txt.closest('defs, clipPath, mask, pattern, symbol, marker')) return;
    if (txt.closest('.reveal-group, .reveal-button')) return;
    txt.classList.add('reveal-text');
  });

  // 4. Tag standalone divider lines / small accent shapes outside groups
  svgEl.querySelectorAll('line').forEach((ln) => {
    if (ln.closest('defs, clipPath, mask, pattern, symbol, marker')) return;
    if (ln.closest('.reveal-group, .reveal-button')) return;
    ln.classList.add('reveal-button');
  });

  // Assign staggered reveal delays per category
  svgEl.querySelectorAll('.reveal-text').forEach((el, idx) => {
    el.style.setProperty('--rev-delay', `${Math.min(260, 20 + idx * 35)}ms`);
  });

  svgEl.querySelectorAll('.reveal-group').forEach((el, idx) => {
    el.style.setProperty('--rev-delay', `${Math.min(340, 60 + idx * 55)}ms`);
  });

  svgEl.querySelectorAll('.reveal-button').forEach((el, idx) => {
    el.style.setProperty('--rev-delay', `${Math.min(380, 120 + idx * 60)}ms`);
  });
}

function prepare(svgEl) {
  sanitize(svgEl);

  if (!svgEl.getAttribute('viewBox')) {
    const w = parseFloat(svgEl.getAttribute('width')) || 800;
    const h = parseFloat(svgEl.getAttribute('height')) || 1130;
    svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
  }

  uniquifyIds(svgEl);
  tagInteractiveAndReveal(svgEl);

  svgEl.removeAttribute('width');
  svgEl.removeAttribute('height');
  svgEl.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  svgEl.setAttribute('focusable', 'false');
  svgEl.classList.add('svg-page');

  return svgEl;
}

export async function loadSvg(src) {
  if (cache.has(src)) {
    return prepare(cache.get(src).cloneNode(true));
  }

  const res = await fetch(src);
  if (!res.ok) throw new Error(`Could not load ${src} (${res.status})`);
  const text = await res.text();

  const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
  const parseError = doc.querySelector('parsererror');
  const svg = doc.documentElement;
  if (parseError || !svg || svg.nodeName.toLowerCase() !== 'svg') {
    throw new Error(`${src} is not a valid SVG file`);
  }

  cache.set(src, svg.cloneNode(true));
  return prepare(svg);
}

export function registerInlineSvg(key, svgText) {
  const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
  const parseError = doc.querySelector('parsererror');
  const svg = doc.documentElement;
  if (parseError || !svg || svg.nodeName.toLowerCase() !== 'svg') {
    throw new Error('Uploaded file is not a valid SVG document');
  }
  cache.set(key, svg.cloneNode(true));
  return key;
}

export function clearSvgCache() {
  cache.clear();
}
