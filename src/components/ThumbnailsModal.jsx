import React from 'react';
import Modal from './Modal';

function getThumbSrc(page) {
  if (page.thumb) return page.thumb;
  if (typeof page.src === 'string' && /^\/pages\/.+\.svg$/i.test(page.src)) {
    return page.src.replace(/^\/pages\//i, '/thumbs/').replace(/\.svg$/i, '.webp');
  }
  return page.src;
}

export default function ThumbnailsModal({
  open,
  onClose,
  pages,
  currentPages,
  onSelect,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Page thumbnails"
      subtitle={`${pages.length} pages`}
      labelId="thumbs-title"
      className="modal--thumbs"
    >
      <div className="thumbs" role="list" aria-label="Page thumbnails">
        {pages.map((p, idx) => {
          const active = currentPages.includes(idx);
          const thumbSrc = getThumbSrc(p);
          return (
            <button
              key={p.src + idx}
              type="button"
              className="thumb"
              aria-current={active ? 'true' : undefined}
              onClick={() => {
                onSelect(idx);
                onClose();
              }}
            >
              <div className="thumb__preview">
                <img
                  src={thumbSrc}
                  alt={`Page ${idx + 1}`}
                  decoding="async"
                  onError={(e) => {
                    if (e.currentTarget.dataset.fallback) return;
                    e.currentTarget.dataset.fallback = '1';
                    e.currentTarget.src = p.src;
                  }}
                />
              </div>
              <div className="thumb__label">
                <span>{String(idx + 1).padStart(2, '0')}</span>
                <span>{p.title || `Page ${idx + 1}`}</span>
              </div>
            </button>
          );
        })}
      </div>
    </Modal>
  );
}
