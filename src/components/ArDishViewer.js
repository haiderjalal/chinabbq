'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ScanLine } from 'lucide-react';

const NO_AR_HINT =
  'AR placement needs an Android phone with Chrome (or iPhone with a USDZ file). Open this page on your phone to place the dish on your table.';
const AR_FAILED_HINT = 'Could not start AR. Check camera permission and try again.';
const TURN_HINT = 'Drag to spin and pinch to zoom. Open this page on your phone to place the dish on your table.';
const AR_READY_HINT = 'Move your phone slowly until the table is detected, then tap to place the dish at true size.';
const LOADING_HINT = 'Loading the 3D model…';

/**
 * Life-size 3D model of one dish with a "View on my table" AR action.
 * model-viewer touches the DOM, so the library loads only in the browser.
 * Callers should key this component by dish id so its state resets per dish.
 */
export default function ArDishViewer({ dish }) {
  const [status, setStatus] = useState('loading');
  const [progress, setProgress] = useState(0);
  const [canAR, setCanAR] = useState(null);
  const [hint, setHint] = useState('');
  const viewerRef = useRef(null);

  useEffect(() => {
    import('@google/model-viewer').catch(() => setStatus('error'));
  }, []);

  // Listeners attach when the viewer mounts; the returned cleanup removes them.
  const attachViewer = useCallback((el) => {
    if (!el) return undefined;
    viewerRef.current = el;
    const onProgress = (event) => setProgress(event.detail.totalProgress);
    // canActivateAR is only meaningful once the model has loaded.
    const onLoad = () => {
      setStatus('ready');
      setCanAR(Boolean(el.canActivateAR));
    };
    const onError = () => setStatus('error');
    el.addEventListener('progress', onProgress);
    el.addEventListener('load', onLoad);
    el.addEventListener('error', onError);
    return () => {
      el.removeEventListener('progress', onProgress);
      el.removeEventListener('load', onLoad);
      el.removeEventListener('error', onError);
      viewerRef.current = null;
    };
  }, []);

  const viewOnTable = async () => {
    const el = viewerRef.current;
    if (!el || !canAR) {
      setHint(NO_AR_HINT);
      return;
    }
    try {
      await el.activateAR();
    } catch {
      setHint(AR_FAILED_HINT);
    }
  };

  let info = LOADING_HINT;
  if (hint) info = hint;
  else if (status === 'ready' && canAR === false) info = TURN_HINT;
  else if (canAR) info = AR_READY_HINT;

  return (
    <div className="flex flex-col gap-5">
      <div className="relative overflow-hidden rounded-3xl border border-smoke-800 bg-[radial-gradient(ellipse_at_50%_35%,#3a2a22_0%,#1a1311_75%)]">
        <model-viewer
          key={dish.id}
          ref={attachViewer}
          src={`/models/${dish.id}.glb`}
          poster={`/menu/${dish.id}.jpg`}
          alt={`${dish.name}, 3D model`}
          camera-controls=""
          touch-action="pan-y"
          camera-orbit="20deg 58deg 0.5m"
          camera-target="0m 0.015m 0m"
          field-of-view="30deg"
          min-camera-orbit="auto 0deg 0.35m"
          max-camera-orbit="auto 95deg 1.6m"
          auto-rotate=""
          auto-rotate-delay="1200"
          rotation-per-second="18deg"
          interaction-prompt="none"
          shadow-intensity="1.1"
          shadow-softness="0.8"
          exposure="1.05"
          environment-image="neutral"
          tone-mapping="aces"
          ar=""
          ar-modes="webxr scene-viewer quick-look"
          ar-placement="floor"
          ar-scale="fixed"
          loading="eager"
          style={{ width: '100%', height: 'min(62vh, 620px)', background: 'transparent' }}
        >
          <button
            slot="ar-button"
            type="button"
            onClick={viewOnTable}
            className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-sm bg-ember-600 px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-white shadow-lg transition-all hover:bg-ember-700 active:scale-95"
          >
            <ScanLine size={16} /> View on my table
          </button>
        </model-viewer>

        {status === 'loading' && (
          <div className="pointer-events-none absolute inset-x-8 top-5" role="status">
            <div className="h-0.5 overflow-hidden rounded-full bg-white/15">
              <div className="h-full bg-ember-500 transition-[width] duration-200" style={{ width: `${Math.round(progress * 100)}%` }} />
            </div>
            <p className="mt-2 text-center text-[10px] uppercase tracking-[0.2em] text-smoke-300">Loading 3D model</p>
          </div>
        )}
        {status === 'error' && (
          <p role="alert" className="absolute inset-x-6 bottom-6 rounded-sm bg-smoke-950/90 p-4 text-center text-sm text-smoke-200">
            The 3D model couldn&apos;t load. Check your connection and reload.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <button onClick={viewOnTable} className="btn-primary w-full sm:w-auto">
          <ScanLine size={18} /> View on my table
        </button>
        <p className="text-sm leading-[1.6] text-smoke-400">{info}</p>
      </div>
    </div>
  );
}
