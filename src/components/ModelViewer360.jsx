import React, { useCallback, useEffect, useRef, useState } from 'react';
import '@google/model-viewer';
import logoUrl from '../logo.svg';
import { getGlbModel } from '../lib/glbModels';
import { useMediaQuery } from '../lib/useMediaQuery';
import {
  IconFullscreen,
  IconExitFullscreen,
  IconArrowLeft,
  Icon360,
} from './icons';

const DEFAULT_ORBIT = '0deg 72deg auto';
const DEFAULT_BG_COLOR = '#2f4360';

function isLightHex(hex) {
  const clean = (hex || '').replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.56;
}

export default function ModelViewer360({ initialModelId }) {
  const activeModel = getGlbModel(initialModelId);
  const [bgColor, setBgColor] = useState(DEFAULT_BG_COLOR);
  const [autoRotate, setAutoRotate] = useState(true);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [orbitBounds, setOrbitBounds] = useState({
    min: 'auto 12deg 130%',
    max: 'auto 168deg 185%',
  });

  const stageRef = useRef(null);
  const viewerRef = useRef(null);
  const isCompact = useMediaQuery('(max-width: 640px)');
  const lightBg = isLightHex(bgColor);

  useEffect(() => {
    document.title = `${activeModel.title} — 360° 3D View · Asir Containers`;
  }, [activeModel.title]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const el = viewerRef.current;
    if (!el) return;

    setLoaded(false);
    setLoadError(false);
    setProgress(0);

    const onProgress = (event) => {
      const pct = Math.round((event.detail?.totalProgress ?? 0) * 100);
      setProgress(pct);
    };
    const onLoad = () => {
      setProgress(100);
      setLoaded(true);
      setLoadError(false);

      // Clamp zoom relative to this viewport's ideal auto-framed distance
      requestAnimationFrame(() => {
        if (!el) return;
        const orbit = el.getCameraOrbit?.();
        const baseR = orbit?.radius;
        if (Number.isFinite(baseR) && baseR > 0) {
          setOrbitBounds({
            min: `auto 12deg ${(baseR * 0.8).toFixed(3)}m`,
            max: `auto 168deg ${(baseR * 1.35).toFixed(3)}m`,
          });
        }
      });
    };
    const onError = () => {
      setLoadError(true);
      setLoaded(false);
    };

    el.addEventListener('progress', onProgress);
    el.addEventListener('load', onLoad);
    el.addEventListener('error', onError);
    return () => {
      el.removeEventListener('progress', onProgress);
      el.removeEventListener('load', onLoad);
      el.removeEventListener('error', onError);
    };
  }, [activeModel.glbPath]);

  useEffect(() => {
    const el = viewerRef.current;
    if (!el) return;
    el.autoRotate = autoRotate;
  }, [autoRotate, activeModel.glbPath]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      stageRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const handleResetView = useCallback(() => {
    const el = viewerRef.current;
    if (!el) return;
    el.cameraOrbit = DEFAULT_ORBIT;
    el.cameraTarget = 'auto auto auto';
    el.fieldOfView = 'auto';
    el.resetTurntableRotation?.();
  }, []);

  const handleBackToCatalogue = useCallback(() => {
    if (window.opener && !window.opener.closed) {
      window.close();
      return;
    }
    const base = new URL(window.location.href);
    base.search = '';
    base.hash = '';
    window.location.href = base.toString();
  }, []);

  return (
    <div
      ref={stageRef}
      className={`app viewer360 ${lightBg ? 'viewer360--light' : ''}`}
      style={{ backgroundColor: bgColor }}
    >
      <header className="topbar viewer360__topbar">
        <div className="brand">
          <img src={logoUrl} alt="Asir Containers" className="brand__logo viewer360__logo" />
        </div>

        <div className="viewer360__info">
          <h1 className="viewer360__title">
            {activeModel.title} · {activeModel.code} ({activeModel.glbPath.split('/').pop()})
          </h1>
          <span className="viewer360__badge-360" aria-hidden="true">
            <Icon360 />
          </span>
        </div>

        <nav className="viewer360__actions" aria-label="360 viewer controls">
          <button
            type="button"
            className="viewer360__icon-btn"
            onClick={handleResetView}
            aria-label="Reset camera position"
            title="Reset position"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>

          <button
            type="button"
            className="viewer360__icon-btn"
            onClick={toggleFullscreen}
            aria-pressed={isFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {isFullscreen ? <IconExitFullscreen width={18} height={18} /> : <IconFullscreen width={18} height={18} />}
          </button>

          <button
            type="button"
            className="viewer360__back-btn"
            onClick={handleBackToCatalogue}
            aria-label="Back to catalogue"
            title="Back to catalogue"
          >
            <IconArrowLeft width={16} height={16} />
            <span>Catalogue</span>
          </button>
        </nav>
      </header>

      <main className="viewer360__stage">
        <div className="viewer360__canvas-card">
          {!loaded && !loadError && (
            <div className="viewer360__loader" role="status" aria-live="polite">
              <div className="viewer360__spinner" aria-hidden="true" />
              <div className="viewer360__loader-text">
                Loading 360° Model · {progress}%
              </div>
              <div className="viewer360__progress-bar" aria-hidden="true">
                <div
                  className="viewer360__progress-fill"
                  style={{ width: `${Math.max(6, progress)}%` }}
                />
              </div>
            </div>
          )}

          {loadError && (
            <div className="viewer360__error" role="alert">
              <strong>3D Model could not be loaded</strong>
              <p>Could not load {activeModel.glbPath}</p>
            </div>
          )}

          <model-viewer
            ref={viewerRef}
            class="viewer360__model"
            src={activeModel.glbPath}
            alt={`${activeModel.title} interactive 360-degree 3D model`}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              display: 'block',
            }}
            camera-controls
            disable-tap
            auto-rotate={autoRotate || undefined}
            auto-rotate-delay="0"
            rotation-per-second="24deg"
            interaction-prompt="auto"
            shadow-intensity="1.15"
            shadow-softness="0.85"
            environment-image="legacy"
            exposure="1.05"
            camera-orbit={DEFAULT_ORBIT}
            min-camera-orbit={orbitBounds.min}
            max-camera-orbit={orbitBounds.max}
            field-of-view="auto"
            min-field-of-view={isCompact ? '40deg' : '34deg'}
            max-field-of-view={isCompact ? '54deg' : '48deg'}
            touch-action="pan-y"
            loading="eager"
          />

          <button
            type="button"
            className={`viewer360__autoplay-btn ${
              autoRotate ? 'viewer360__autoplay-btn--on' : ''
            }`}
            onClick={() => setAutoRotate((v) => !v)}
            aria-pressed={autoRotate}
            aria-label={autoRotate ? 'Turn off autoplay rotation' : 'Turn on autoplay rotation'}
            title={autoRotate ? 'Autoplay: On' : 'Autoplay: Off'}
          >
            <span className="viewer360__switch" aria-hidden="true">
              <span className="viewer360__switch-thumb" />
            </span>
            <span className="viewer360__autoplay-label">Autoplay</span>
          </button>

          <div className="viewer360__hint" aria-hidden="true">
            Drag to rotate 360° · Scroll or pinch to zoom
          </div>

          <label
            className="viewer360__corner-picker"
            title="Change background color"
          >
            <input
              type="color"
              className="viewer360__color-input"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              aria-label="Change background color"
            />
          </label>
        </div>
      </main>
    </div>
  );
}
