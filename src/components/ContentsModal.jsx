import React from 'react';
import Modal from './Modal';
import { IconArrowRight } from './icons';

export default function ContentsModal({ open, onClose, entries, currentPages, onSelect }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Contents"
      labelId="toc-title"
      overlayClassName="overlay--toc"
      className="modal--toc"
    >
      <nav className="toc toc--compact" aria-label="Catalogue sections">
        {entries.map((entry) => {
          const active = currentPages.includes(entry.page);
          return (
            <button
              key={`${entry.page}-${entry.label}`}
              className="toc__item"
              aria-current={active ? 'true' : undefined}
              onClick={() => {
                onSelect(entry);
                onClose();
              }}
            >
              <span className="toc__num">{String(entry.page + 1).padStart(2, '0')}</span>
              <span className="toc__info">
                <span className="toc__name">{entry.label}</span>
              </span>
              <span className="toc__chevron" aria-hidden="true">
                <IconArrowRight width={14} height={14} />
              </span>
            </button>
          );
        })}
      </nav>
    </Modal>
  );
}
