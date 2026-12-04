import React, { useEffect, useState } from 'react';
import Modal from './Modal';
import {
  BrandWhatsApp,
  BrandLinkedIn,
  BrandFacebook,
  IconCopy,
  IconCheck,
} from './icons';

/**
 * Share dialog: copyable link + social share links (WhatsApp, LinkedIn, Facebook).
 */
export default function ShareModal({ open, onClose, url, title, description, toast }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  const pageUrl = url || (typeof window !== 'undefined' ? window.location.href : '');
  const text = `${title} — ${description}`;
  const enc = encodeURIComponent;

  const links = [
    {
      key: 'wa',
      label: 'WhatsApp',
      cls: 'social--wa',
      Icon: BrandWhatsApp,
      href: `https://wa.me/?text=${enc(`${text} ${pageUrl}`)}`,
    },
    {
      key: 'li',
      label: 'LinkedIn',
      cls: 'social--li',
      Icon: BrandLinkedIn,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(pageUrl)}`,
    },
    {
      key: 'fb',
      label: 'Facebook',
      cls: 'social--fb',
      Icon: BrandFacebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${enc(pageUrl)}&quote=${enc(text)}`,
    },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
    } catch {
      const el = document.createElement('textarea');
      el.value = pageUrl;
      el.setAttribute('readonly', '');
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      el.remove();
    }
    setCopied(true);
    toast?.('Link copied to clipboard');
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Share this catalogue"
      subtitle="Anyone with the link gets the full flipbook"
      labelId="share-title"
      className="modal--share"
    >
      <div className="share-link">
        <input
          readOnly
          value={pageUrl}
          aria-label="Catalogue link"
          onFocus={(e) => e.target.select()}
        />
        <button className="btn-primary" onClick={copy}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            {copied ? <IconCheck width={15} height={15} /> : <IconCopy width={15} height={15} />}
            {copied ? 'Copied' : 'Copy link'}
          </span>
        </button>
      </div>

      <div className="share-sub">Share to</div>
      <div className="socials">
        {links.map(({ key, label, cls, Icon, href }) => (
          <a
            key={key}
            className={`social ${cls}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => toast?.(`Opening ${label}…`)}
          >
            <Icon />
            {label}
          </a>
        ))}
      </div>
    </Modal>
  );
}
