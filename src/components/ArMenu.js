'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ScanLine, X } from 'lucide-react';
import { arDishes } from '../data/menu';

// Dishes with real video use WebXR video placement (Android Chrome).
// Other dishes use the 3D model viewer (Scene Viewer / Quick Look).
// model-viewer and three.js touch the DOM, so both load only in the browser.
const NO_AR_HINT =
  'AR placement needs an Android phone with Chrome. Open this page on that phone to place the dish on your table.';

export default function ArMenu() {
  const [dishId, setDishId] = useState(arDishes[0].id);
  const [status, setStatus] = useState('loading');
  const [canAR, setCanAR] = useState(false);
  const [videoArOk, setVideoArOk] = useState(false);
  const [angle, setAngle] = useState('a');
  const [hint, setHint] = useState('');
  const [inAR, setInAR] = useState(false);
  const videoRef = useRef(null);
  const overlayRef = useRef(null);
  const viewerRef = useRef(null);

  const dish = arDishes.find((d) => d.id === dishId) ?? arDishes[0];
  const hasVideo = Boolean(dish.video);

  useEffect(() => {
    import('@google/model-viewer');
    import('../lib/videoAr').then((m) => m.isVideoArSupported().then(setVideoArOk));
    const requested = new URLSearchParams(window.location.search).get('dish');
    if (requested && arDishes.some((d) => d.id === requested)) setDishId(requested);
  }, []);

  // Attaches model-viewer listeners whenever a 3D viewer is mounted.
  const attachViewer = useCallback((el) => {
    if (!el) return undefined;
    viewerRef.current = el;
    const onLoad = () => {
      setStatus('ready');
      setCanAR(Boolean(el.canActivateAR));
    };
    const onError = () => setStatus('error');
    el.addEventListener('load', onLoad);
    el.addEventListener('error', onError);
    return () => {
      el.removeEventListener('load', onLoad);
      el.removeEventListener('error', onError);
      viewerRef.current = null;
    };
  }, []);

  const pick = (id) => {
    setStatus('loading');
    setHint('');
    setAngle('a');
    setDishId(id);
    window.history.replaceState(null, '', `/ar-menu?dish=${id}`);
  };

  const viewOnTable = async () => {
    if (hasVideo) {
      if (!videoArOk) {
        setHint(NO_AR_HINT);
        return;
      }
      const overlay = overlayRef.current;
      try {
        const { startVideoAr } = await import('../lib/videoAr');
        setInAR(true);
        if (overlay) overlay.style.display = 'flex';
        await startVideoAr({ video: videoRef.current, overlay });
      } catch {
        setHint('Could not start AR. Check camera permission and try again.');
      } finally {
        setInAR(false);
        if (overlay) overlay.style.display = 'none';
      }
      return;
    }

    const el = viewerRef.current;
    if (!el || !canAR) {
      setHint(NO_AR_HINT);
      return;
    }
    try {
      await el.activateAR();
    } catch {
      setHint('Could not start AR. Check camera permission and try again.');
    }
  };

  const endAR = async () => {
    const { endVideoAr } = await import('../lib/videoAr');
    endVideoAr();
  };

  const previewSrc = angle === 'b' && dish.spinVideo ? dish.spinVideo : dish.video;

  const info = hint
    ? hint
    : hasVideo
      ? videoArOk
        ? 'Slowly move your phone until the table is detected, then tap to place the dish. Tap again to move it.'
        : 'Real-video AR runs on Android Chrome. Here you can watch the real footage.'
      : canAR
        ? 'Move your phone slowly until the table is detected, then tap to place the dish.'
        : 'Drag to rotate the dish. Open on Android Chrome to place it on your table.';

  return (
    <div className="min-h-screen bg-smoke-950 pb-16 pt-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-smoke-300 transition-colors hover:text-ember-400">
            <ArrowLeft size={16} /> Back to menu
          </Link>
          <span className="eyebrow text-ember-400">China BBQ · AR menu</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <section className="flex flex-col gap-5 rounded-sm border border-smoke-800 bg-smoke-900/60 p-4 sm:p-6" aria-live="polite">
            <div className="relative h-[min(62vh,620px)] overflow-hidden rounded-sm bg-gradient-to-b from-smoke-800 to-smoke-950">
              {hasVideo ? (
                <video
                  key={previewSrc}
                  ref={videoRef}
                  className="h-full w-full object-cover"
                  src={previewSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  onLoadedData={() => setStatus('ready')}
                  onError={() => setStatus('error')}
                />
              ) : (
                <model-viewer
                  ref={attachViewer}
                  key={dish.id}
                  src={`/models/${dish.id}.glb`}
                  alt={`${dish.name} 3D model`}
                  ar=""
                  ar-modes="webxr scene-viewer quick-look"
                  ar-placement="floor"
                  ar-scale="auto"
                  camera-controls=""
                  auto-rotate=""
                  shadow-intensity="1.1"
                  shadow-softness="0.9"
                  environment-image="neutral"
                  exposure="1.05"
                  tone-mapping="aces"
                  interaction-prompt="none"
                  touch-action="pan-y"
                  style={{ width: '100%', height: '100%', background: 'transparent' }}
                />
              )}
              {status === 'loading' && (
                <div className="absolute inset-0 grid place-items-center text-sm text-smoke-400">
                  <span className="animate-pulse">Loading dish…</span>
                </div>
              )}
              {status === 'error' && (
                <div className="absolute inset-0 grid place-items-center text-sm text-smoke-400">
                  This dish is not available right now.
                </div>
              )}
              {hasVideo && (
                <span className="badge absolute left-4 top-4 bg-smoke-950/80 text-ember-400">Real footage</span>
              )}
            </div>

            {hasVideo && dish.spinVideo && (
              <div className="flex gap-2" role="group" aria-label="Camera angle">
                {[
                  ['a', 'Angle 1'],
                  ['b', 'Angle 2'],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setAngle(key)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest transition-colors ${
                      angle === key ? 'bg-ember-600 text-white' : 'border border-smoke-700 text-smoke-300 hover:border-ember-400'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-zh text-sm tracking-widest text-ember-400">{dish.zh}</span>
                <h1 className="font-display text-4xl tracking-wide sm:text-5xl">{dish.name}</h1>
              </div>
              <p className="font-display text-3xl tracking-wide text-ember-400">
                <span className="font-body text-xs tracking-normal text-smoke-400">Rs </span>
                {dish.price}
                {dish.unit && <span className="ml-1 font-body text-xs tracking-normal text-smoke-400">{dish.unit}</span>}
              </p>
            </div>

            {dish.gallery?.length > 0 && (
              <div className="flex gap-3 overflow-x-auto">
                {[`/menu/${dish.id}.jpg`, ...dish.gallery].map((src) => (
                  <img key={src} src={src} alt={`${dish.name} photo`} loading="lazy" className="h-16 w-20 shrink-0 rounded-sm object-cover" />
                ))}
              </div>
            )}

            <div className="flex flex-col gap-3">
              <button onClick={viewOnTable} disabled={inAR} className="btn-primary w-full sm:w-auto">
                <ScanLine size={18} /> {inAR ? 'Launching AR…' : 'View on my table'}
              </button>
              <p className="text-sm leading-[1.6] text-smoke-400">{info}</p>
            </div>
          </section>

          <aside className="rounded-sm border border-smoke-800 bg-smoke-900/60 p-5 lg:max-h-[80vh] lg:overflow-y-auto">
            <p className="eyebrow mb-4 text-ember-400">Choose a dish</p>
            <div className="grid gap-2">
              {arDishes.map((d) => (
                <button
                  key={d.id}
                  onClick={() => pick(d.id)}
                  className={`flex w-full items-center gap-3 rounded-sm p-2 text-left transition-all ${
                    d.id === dish.id ? 'bg-ember-600/15 ring-1 ring-ember-400' : 'hover:bg-white/5'
                  }`}
                >
                  <img src={`/menu/${d.id}.jpg`} alt="" loading="lazy" className="h-14 w-14 shrink-0 rounded-full border-2 border-ember-400/40 object-cover" />
                  <span className="flex min-w-0 flex-col">
                    <span className="flex items-center gap-2 truncate text-sm font-semibold">
                      {d.name}
                      {d.video && <span className="rounded-full bg-ember-600 px-1.5 text-[9px] tracking-widest">VIDEO</span>}
                    </span>
                    <span className="text-xs text-ember-400">Rs {d.price}</span>
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>

      {/* Shown only during a WebXR session: a DOM overlay keeps a Close button above the camera view. */}
      <div
        ref={overlayRef}
        className="pointer-events-none fixed inset-0 z-[100] flex-col items-center justify-between p-6"
        style={{ display: 'none' }}
      >
        <button
          onClick={endAR}
          className="pointer-events-auto inline-flex items-center gap-2 self-end rounded-full bg-smoke-950/80 px-4 py-2 text-sm font-semibold text-white"
        >
          <X size={16} /> Close
        </button>
        <p className="rounded-sm bg-smoke-950/80 px-4 py-2 text-sm text-white">
          Move your phone to find the table, then tap to place {dish.name}.
        </p>
      </div>
    </div>
  );
}
