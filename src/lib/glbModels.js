/**
 * Registry of interactive 360-degree GLB models stored under `src/GLB/`.
 * Served in dev, preview, and production builds at `/GLB/...`.
 */
export const GLB_MODELS = {
  'liter-500ml': {
    id: 'liter-500ml',
    title: '500 ml Container',
    code: 'P/2',
    series: 'Litre Series',
    glbPath: '/GLB/liter/500ml.glb',
  },
  'liter-1': {
    id: 'liter-1',
    title: '1 Ltr Container',
    code: '1 Ltr',
    series: 'Litre Series',
    glbPath: '/GLB/liter/1ltr.glb',
  },
  'liter-4': {
    id: 'liter-4',
    title: '4 Ltr Container',
    code: '4 Ltr',
    series: 'Litre Series',
    glbPath: '/GLB/liter/4LTR.glb',
  },
  'liter-5': {
    id: 'liter-5',
    title: '5 Ltr Round Container',
    code: 'A5',
    series: 'Litre Series',
    glbPath: '/GLB/liter/5LTR.glb',
  },
  'liter-10': {
    id: 'liter-10',
    title: '10 Ltr Container',
    code: 'P10p / P10t',
    series: 'Litre Series',
    glbPath: '/GLB/liter/10LTR.glb',
  },
  'liter-15': {
    id: 'liter-15',
    title: '15 Ltr Container',
    code: 'F15p / F15s',
    series: 'Litre Series',
    glbPath: '/GLB/liter/15LTR.glb',
  },
  'liter-20': {
    id: 'liter-20',
    title: '20 Ltr Container',
    code: 'P20ap / P20at · P20bp / P20bt',
    series: 'Litre Series',
    glbPath: '/GLB/liter/20LTR.glb',
  },
  'kg-1': {
    id: 'kg-1',
    title: '1 Kg Container',
    code: 'K1',
    series: 'Kg Series',
    glbPath: '/GLB/kg/1kg.glb',
  },
  'kg-2': {
    id: 'kg-2',
    title: '2 Kg Container',
    code: 'K2',
    series: 'Kg Series',
    glbPath: '/GLB/kg/2kg.glb',
  },
  'kg-5': {
    id: 'kg-5',
    title: '5 Kg Container',
    code: 'K5',
    series: 'Kg Series',
    glbPath: '/GLB/kg/5KG.glb',
  },
  'kg-10': {
    id: 'kg-10',
    title: '10 Kg Container',
    code: '10 Kg',
    series: 'Kg Series',
    glbPath: '/GLB/kg/10Kg.glb',
  },
  'kg-20': {
    id: 'kg-20',
    title: '20 Kg Container',
    code: 'K20p / K20t',
    series: 'Kg Series',
    glbPath: '/GLB/kg/20kG.glb',
  },
  'square-5': {
    id: 'square-5',
    title: '5 Ltr Square Interlock Lid',
    code: 'F5p / F5s',
    series: 'Square Series',
    glbPath: '/GLB/square/5Kg.glb',
  },
  'square-17': {
    id: 'square-17',
    title: '17 Ltr Square Outer Lock Lid',
    code: 'F17op / F17os',
    series: 'Square Series',
    glbPath: '/GLB/square/17Kg.glb',
  },
  'square-17-interlock': {
    id: 'square-17-interlock',
    title: '17 Ltr Square Interlock Lid',
    code: 'F17ip / F17is',
    series: 'Square Series',
    glbPath: '/GLB/square/17Kginterlock.glb',
  },
};

export const GLB_MODEL_LIST = Object.values(GLB_MODELS);

export const FOOD_PRODUCT_MODELS = {
  1: 'liter-500ml',
  2: 'liter-10',
  3: 'liter-20',
  4: 'liter-20',
  5: 'kg-1',
  6: 'kg-2',
  7: 'kg-5',
  8: 'liter-15',
  9: 'square-17-interlock',
  10: 'square-17',
  11: 'square-5',
};

export const LUBE_PRODUCT_MODELS = {
  1: 'liter-15',
  2: 'liter-15',
  3: 'liter-5',
  4: 'kg-5',
  5: 'kg-2',
  6: 'liter-1',
};

export const PAINT_PRODUCT_MODELS = {
  '500ml': 'liter-500ml',
  '1ltr-a': 'liter-1',
  '1ltr-b': 'liter-1',
  '1ltrb': 'liter-1',
  '4ltr': 'liter-4',
  '10ltr': 'liter-10',
  '10ltr-t': 'liter-10',
  '10-ltr-t': 'liter-10',
  '10ltr-p': 'liter-10',
  '10-ltr-p': 'liter-10',
  '20ltr-a': 'liter-20',
  '20ltr-b': 'liter-20',
  '20ltr-t-a': 'liter-20',
  '20ltr-p-a': 'liter-20',
  '20ltr-t-b': 'liter-20',
  '20ltr-p-b': 'liter-20',
  '1kg': 'kg-1',
  '2kg': 'kg-2',
  '5kg': 'kg-5',
  '10kg': 'kg-10',
  '10kg-t': 'kg-10',
  '20kg': 'kg-20',
  '20kg-t': 'kg-20',
  '20kg-p': 'kg-20',
};

export const AGRO_PRODUCT_MODELS = {
  '500ml': 'liter-500ml',
  '1ltr-a': 'liter-1',
  '1ltr-b': 'liter-1',
  '1ltrb': 'liter-1',
  '4ltr': 'liter-4',
  '5ltr': 'liter-5',
  '10ltr': 'liter-10',
  '10ltr-p': 'liter-10',
  '20ltr-a': 'liter-20',
  '20-ltr-a': 'liter-20',
  '20ltr-p-a': 'liter-20',
  '20ltr-b': 'liter-20',
  '20-ltr-b': 'liter-20',
  '20ltr-p-b': 'liter-20',
  '2kg': 'kg-2',
  '5kg': 'kg-5',
  '10kg': 'kg-10',
  '10kg-p': 'kg-10',
  '20kg': 'kg-20',
};

export function getGlbModel(modelId) {
  return GLB_MODELS[modelId] || GLB_MODEL_LIST[0];
}

export function getViewer360Url(modelId) {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('view360', modelId);
  return url.toString();
}

