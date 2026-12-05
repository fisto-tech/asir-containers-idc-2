import React from 'react';

const base = {
  width: 19,
  height: 19,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.85,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const IconMenu = (p) => (
  <svg {...base} {...p}>
    <rect x="4" y="3.5" width="16" height="17" rx="2.5" fill="currentColor" fillOpacity="0.14" />
    <path d="M8.5 3.5v17" />
    <path d="M11.5 8h5.5M11.5 12h5.5M11.5 16h3.5" />
    <circle cx="6.25" cy="8" r="0.85" fill="currentColor" stroke="none" />
    <circle cx="6.25" cy="12" r="0.85" fill="currentColor" stroke="none" />
    <circle cx="6.25" cy="16" r="0.85" fill="currentColor" stroke="none" />
  </svg>
);

export const IconPlay = (p) => (
  <svg {...base} {...p}>
    <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3" />
    <path d="M19.5 4.2v3.1h-3.1" />
    <path d="M10.3 9.2 15.3 12l-5 2.8V9.2Z" fill="currentColor" stroke="none" />
  </svg>
);

export const IconPause = (p) => (
  <svg {...base} {...p}>
    <rect x="4" y="4" width="16" height="16" rx="4.5" fill="currentColor" fillOpacity="0.16" />
    <rect x="9" y="8.4" width="2.2" height="7.2" rx="1" fill="currentColor" stroke="none" />
    <rect x="12.8" y="8.4" width="2.2" height="7.2" rx="1" fill="currentColor" stroke="none" />
  </svg>
);

export const IconZoomIn = (p) => (
  <svg {...base} {...p}>
    <rect x="4" y="4" width="12.5" height="12.5" rx="4" fill="currentColor" fillOpacity="0.14" />
    <path d="M10.25 7.8v4.9M7.8 10.25h4.9M15.4 15.4 20 20" />
  </svg>
);

export const IconZoomOut = (p) => (
  <svg {...base} {...p}>
    <rect x="4" y="4" width="12.5" height="12.5" rx="4" fill="currentColor" fillOpacity="0.14" />
    <path d="M7.8 10.25h4.9M15.4 15.4 20 20" />
  </svg>
);

export const IconVolumeOn = (p) => (
  <svg {...base} {...p}>
    <path d="M9.5 17V6.2l9-1.7v10.8" />
    <circle cx="7" cy="17" r="2.5" fill="currentColor" fillOpacity="0.22" />
    <circle cx="16" cy="15.3" r="2.5" fill="currentColor" fillOpacity="0.22" />
    <path d="M9.5 9.5 18.5 7.8" />
  </svg>
);

export const IconVolumeOff = (p) => (
  <svg {...base} {...p}>
    <path d="M9.5 17V6.2l9-1.7v10.8" />
    <circle cx="7" cy="17" r="2.5" fill="currentColor" fillOpacity="0.12" />
    <circle cx="16" cy="15.3" r="2.5" fill="currentColor" fillOpacity="0.12" />
    <path d="M4 4.5 20 19.5" />
  </svg>
);

export const IconFullscreen = (p) => (
  <svg {...base} strokeWidth={2.15} {...p}>
    <path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9" />
    <path d="M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9" />
    <path d="M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15" />
    <path d="M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15" />
  </svg>
);

export const IconExitFullscreen = (p) => (
  <svg {...base} strokeWidth={2.15} {...p}>
    <path d="M9 4v3.5A1.5 1.5 0 0 1 7.5 9H4" />
    <path d="M15 4v3.5A1.5 1.5 0 0 0 16.5 9H20" />
    <path d="M4 15h3.5A1.5 1.5 0 0 1 9 16.5V20" />
    <path d="M20 15h-3.5a1.5 1.5 0 0 0-1.5 1.5V20" />
  </svg>
);

export const IconShare = (p) => (
  <svg {...base} {...p}>
    <circle cx="18" cy="5.5" r="2.75" fill="currentColor" fillOpacity="0.16" />
    <circle cx="6" cy="12" r="2.75" fill="currentColor" fillOpacity="0.16" />
    <circle cx="18" cy="18.5" r="2.75" fill="currentColor" fillOpacity="0.16" />
    <path d="m8.4 13.3 7.2 3.9M15.6 6.8l-7.2 3.9" />
  </svg>
);

export const IconDownload = (p) => (
  <svg {...base} {...p}>
    <path d="M12 4.2v10.3m0 0-3.8-3.8M12 14.5l3.8-3.8" />
    <path d="M5 14.5v3.3A2.2 2.2 0 0 0 7.2 20h9.6a2.2 2.2 0 0 0 2.2-2.2v-3.3" />
  </svg>
);

export const Icon360 = (p) => (
  <svg
    width={46}
    height={28}
    viewBox="0 0 46 28"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...p}
  >
    <text
      x="23"
      y="13"
      textAnchor="middle"
      fill="currentColor"
      stroke="none"
      fontSize="11"
      fontWeight="700"
      fontFamily="inherit"
      letterSpacing="0.03em"
    >
      360°
    </text>
    <path d="M9.5 14.8C5.4 16 3 17.7 3 19.6c0 2.9 9 5.2 20 5.2 10.6 0 19.3-2.1 19.9-4.9.4-1.8-1.9-3.5-5.9-4.7" />
    <path d="m25.8 22.3-3.2 2.5 3.3 2.2" />
  </svg>
);

export const IconClose = (p) => (
  <svg {...base} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>
);

export const IconArrowLeft = (p) => (
  <svg {...base} {...p}>
    <path d="m14.5 6.5-5.5 5.5 5.5 5.5" />
    <path d="M10 12h8" strokeOpacity="0.6" />
  </svg>
);

export const IconArrowRight = (p) => (
  <svg {...base} {...p}>
    <path d="m9.5 6.5 5.5 5.5-5.5 5.5" />
    <path d="M6 12h8" strokeOpacity="0.6" />
  </svg>
);

export const IconCopy = (p) => (
  <svg {...base} {...p}><rect x="9" y="9" width="11" height="11" rx="2.4" /><path d="M15 6.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h.5" /></svg>
);

export const IconCheck = (p) => (
  <svg {...base} {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

export const IconBook = (p) => (
  <svg {...base} {...p}><path d="M12 6.5C10.4 5.2 8.3 4.6 5 4.6v13c3.3 0 5.4.6 7 1.9 1.6-1.3 3.7-1.9 7-1.9v-13c-3.3 0-5.4.6-7 1.9Z" /><path d="M12 6.5v13" /></svg>
);

export const IconGlobe = (p) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="8" /><path d="M4.4 9.5h15.2M4.4 14.5h15.2M12 4a15 15 0 0 1 0 16 15 15 0 0 1 0-16Z" /></svg>
);

export const IconUpload = (p) => (
  <svg {...base} {...p}><path d="M12 15V4m0 0-4.2 4.2M12 4l4.2 4.2" /><path d="M4.5 15.5v2.3A2.2 2.2 0 0 0 6.7 20h10.6a2.2 2.2 0 0 0 2.2-2.2v-2.3" /></svg>
);

export const IconGrid = (p) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="4" width="4.4" height="6.6" rx="1.1" fill="currentColor" fillOpacity="0.2" />
    <rect x="9.8" y="4" width="4.4" height="6.6" rx="1.1" />
    <rect x="16.1" y="4" width="4.4" height="6.6" rx="1.1" fill="currentColor" fillOpacity="0.2" />
    <rect x="3.5" y="13.4" width="4.4" height="6.6" rx="1.1" />
    <rect x="9.8" y="13.4" width="4.4" height="6.6" rx="1.1" fill="currentColor" fillOpacity="0.2" />
    <rect x="16.1" y="13.4" width="4.4" height="6.6" rx="1.1" />
  </svg>
);

export const IconMusic = (p) => (
  <svg {...base} {...p}><path d="M9 18V5l10-2v13" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="16.5" cy="16" r="2.5" /></svg>
);

export const IconMaximize = (p) => (
  <svg {...base} {...p}><path d="M8 4H5a1 1 0 0 0-1 1v3M16 4h3a1 1 0 0 1 1 1v3M8 20H5a1 1 0 0 1-1-1v-3M16 20h3a1 1 0 0 0 1-1v-3" /></svg>
);

export const IconMinimize = (p) => (
  <svg {...base} {...p}><path d="M4 8h3a1 1 0 0 0 1-1V4M20 8h-3a1 1 0 0 1-1-1V4M4 16h3a1 1 0 0 1 1 1v3M20 16h-3a1 1 0 0 0-1 1v3" /></svg>
);

/* ---------------------------------------------------------- social marks */

const brandBase = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'currentColor',
  'aria-hidden': true,
};

export const BrandWhatsApp = (p) => (
  <svg {...brandBase} {...p}>
    <path d="M17.5 14.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.5-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.6.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.7-1.7-.9-2.3-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2 0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.9 4.5 4 2.2.9 2.7.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3Z" />
    <path d="M12.05 2.2a9.8 9.8 0 0 0-8.3 14.9L2.2 22l5-1.5a9.8 9.8 0 1 0 4.85-18.3Zm0 1.8a8 8 0 0 1 0 16 8 8 0 0 1-4.3-1.25l-.35-.22-3 .9.92-2.9-.24-.37A8 8 0 0 1 12.05 4Z" />
  </svg>
);

export const BrandX = (p) => (
  <svg {...brandBase} {...p}>
    <path d="M17.3 3h3.05l-6.66 7.6L21.5 21h-6.1l-4.3-5.6L5.9 21H2.85l7.12-8.14L2.5 3h6.25l4 5.3L17.3 3Zm-1.07 16.2h1.7L7.85 4.7H6.03l10.2 14.5Z" />
  </svg>
);

export const BrandLinkedIn = (p) => (
  <svg {...brandBase} {...p}>
    <path d="M6.94 8.5H3.6V21h3.34V8.5ZM5.27 3a1.94 1.94 0 1 0 0 3.88 1.94 1.94 0 0 0 0-3.88ZM20.4 13.9c0-3.36-1.8-4.92-4.2-4.92a3.63 3.63 0 0 0-3.3 1.8V8.5H9.56V21h3.34v-6.68c0-1.6.6-2.54 1.98-2.54 1.32 0 1.85.94 1.85 2.54V21h3.34l.33-7.1Z" />
  </svg>
);

export const BrandFacebook = (p) => (
  <svg {...brandBase} {...p}>
    <path d="M13.5 21v-8.2h2.8l.42-3.25H13.5V7.47c0-.94.26-1.58 1.6-1.58h1.72V2.98c-.3-.04-1.33-.13-2.53-.13-2.5 0-4.22 1.53-4.22 4.34v2.36H7.26v3.25h2.8V21h3.44Z" />
  </svg>
);

export const BrandTelegram = (p) => (
  <svg {...brandBase} {...p}>
    <path d="M21.7 4.3 18.9 19c-.2 1-.8 1.2-1.6.75l-4.4-3.25-2.13 2.05c-.24.24-.44.44-.88.44l.32-4.5 8.2-7.4c.36-.32-.08-.5-.55-.18L6.7 12.1l-4.34-1.36c-.94-.3-.96-.94.2-1.4L20.2 3.1c.78-.28 1.46.19 1.5 1.2Z" />
  </svg>
);

export const BrandMail = (p) => (
  <svg {...base} {...p}><rect x="3" y="5.5" width="18" height="13" rx="2.4" /><path d="m3.8 7 7.3 5.4c.5.4 1.3.4 1.8 0L20.2 7" /></svg>
);
