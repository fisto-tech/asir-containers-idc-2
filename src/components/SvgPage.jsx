import React, { useCallback, useEffect, useRef, useState } from 'react';
import { loadSvg } from '../lib/svgLoader';
import { getViewer360Url } from '../lib/glbModels';

const INTERACTIVE_SELECTOR =
  '[data-contact-href], [data-model-id], [data-popup], [data-go-to-page]';

/**
 * Renders one catalogue page as an inline, live SVG (never rasterised).
 * When `reveal` is true (on active spread pages), triggers separate staggered
 * reveal animations for <g> groups, standalone <text>, and buttons/accents.
 */
export default function SvgPage({
  src,
  label,
  className = '',
  onReady,
  onNavigatePage,
  onOpenPopup,
  style,
  reveal = false,
  pendingReveal = false,
  revealTrigger = 0,
}) {
  const hostRef = useRef(null);
  const revealDurationRef = useRef(1350);
  const touchTapRef = useRef(null);
  const lastActivatedAtRef = useRef(0);
  const [svgReady, setSvgReady] = useState(false);
  const [revealing, setRevealing] = useState(false);
  const [preReveal, setPreReveal] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const host = hostRef.current;
    if (!host) return;

    setSvgReady(false);
    host.innerHTML = '';
    loadSvg(src)
      .then((svg) => {
        if (cancelled || !hostRef.current) return;
        revealDurationRef.current =
          parseInt(svg.dataset.revealDuration, 10) || 1350;
        hostRef.current.innerHTML = '';
        hostRef.current.appendChild(svg);
        setSvgReady(true);
        onReady?.();
      })
      .catch((err) => {
        if (cancelled || !hostRef.current) return;
        const box = document.createElement('div');
        box.className = 'svg-error';
        const strong = document.createElement('strong');
        strong.textContent = 'Page unavailable';
        const span = document.createElement('span');
        span.textContent = err.message;
        box.append(strong, span);
        hostRef.current.replaceChildren(box);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  useEffect(() => {
    if (!reveal) {
      setPreReveal(false);
      setRevealing(false);
      return;
    }
    setPreReveal(true);
    setRevealing(false);
    if (!svgReady) return;

    const raf = requestAnimationFrame(() => {
      setPreReveal(false);
      setRevealing(true);
    });
    const timer = setTimeout(() => {
      setRevealing(false);
    }, revealDurationRef.current);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [src, reveal, revealTrigger, svgReady]);

  const activateElement = useCallback(
    (rawTarget) => {
      if (!rawTarget || typeof rawTarget.closest !== 'function') return false;

      const contactTarget = rawTarget.closest('[data-contact-href]');
      if (contactTarget) {
        const href = contactTarget.dataset.contactHref;
        if (!href) return false;
        if (/^https?:\/\//i.test(href)) {
          window.open(href, '_blank', 'noopener,noreferrer');
        } else {
          const a = document.createElement('a');
          a.href = href;
          a.style.display = 'none';
          document.body.appendChild(a);
          a.click();
          a.remove();
        }
        return true;
      }

      const modelTarget = rawTarget.closest('[data-model-id]');
      if (modelTarget) {
        const url = getViewer360Url(modelTarget.dataset.modelId);
        window.open(url, '_blank', 'noopener,noreferrer');
        return true;
      }

      const popupTarget = rawTarget.closest('[data-popup]');
      if (popupTarget) {
        onOpenPopup?.(popupTarget.dataset.popup);
        return true;
      }

      const pageTarget = rawTarget.closest('[data-go-to-page]');
      if (!pageTarget) return false;
      const pageIndex = parseInt(pageTarget.dataset.goToPage, 10);
      if (Number.isNaN(pageIndex)) return false;
      onNavigatePage?.(pageIndex);
      return true;
    },
    [onNavigatePage, onOpenPopup]
  );

  // Stop turn.js corner drag from swallowing mobile taps on interactive SVG hotspots
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const onTouchStart = (e) => {
      const hit = e.target?.closest?.(INTERACTIVE_SELECTOR);
      if (!hit || e.touches.length !== 1) {
        touchTapRef.current = null;
        return;
      }
      e.stopPropagation();
      const t = e.touches[0];
      touchTapRef.current = { x: t.clientX, y: t.clientY, target: hit };
    };

    const onTouchEnd = (e) => {
      const start = touchTapRef.current;
      touchTapRef.current = null;
      if (!start || !e.changedTouches.length) return;
      const t = e.changedTouches[0];
      if (Math.hypot(t.clientX - start.x, t.clientY - start.y) > 12) return;
      e.stopPropagation();
      e.preventDefault();
      lastActivatedAtRef.current = Date.now();
      activateElement(start.target);
    };

    const onTouchCancel = () => {
      touchTapRef.current = null;
    };

    host.addEventListener('touchstart', onTouchStart, { passive: true });
    host.addEventListener('touchend', onTouchEnd, { passive: false });
    host.addEventListener('touchcancel', onTouchCancel, { passive: true });
    return () => {
      host.removeEventListener('touchstart', onTouchStart);
      host.removeEventListener('touchend', onTouchEnd);
      host.removeEventListener('touchcancel', onTouchCancel);
    };
  }, [activateElement]);

  const handleClick = (e) => {
    if (Date.now() - lastActivatedAtRef.current < 450) {
      e.stopPropagation();
      return;
    }
    const hit = e.target?.closest?.(INTERACTIVE_SELECTOR);
    if (!hit) return;
    e.stopPropagation();
    activateElement(hit);
  };

  return (
    <div
      ref={hostRef}
      className={`page-svg ${pendingReveal || preReveal ? 'page-svg--pending' : ''} ${
        revealing ? 'page-svg--reveal' : ''
      } ${className}`}
      style={style}
      onClick={handleClick}
      role="img"
      aria-label={label || 'Catalogue page'}
    />
  );
}
