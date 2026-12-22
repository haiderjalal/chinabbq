'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
<<<<<<< HEAD
import { ArrowLeft, ScanLine } from 'lucide-react';
import { arDishes } from '../data/menu';

// Each dish is a life-size 3D model (metres). ar-scale="fixed" keeps it at real size on the table.
// model-viewer touches the DOM, so it loads only in the browser.
const NO_AR_HINT =
  'AR placement needs an Android phone with Chrome (or iPhone with a USDZ file). Open this page on your phone to place the dish on your table.';
=======
import { ArrowLeft, ScanLine, X } from 'lucide-react';
import { arDishes } from '../data/menu';

// Dishes with real video use WebXR video placement (Android Chrome).
// Other dishes use the 3D model viewer (Scene Viewer / Quick Look).
// model-viewer and three.js touch the DOM, so both load only in the browser.
const NO_AR_HINT =
  'AR placement needs an Android phone with Chrome. Open this page on that phone to place the dish on your table.';
>>>>>>> origin/main

export default function ArMenu() {
  const [dishId, setDishId] = useState(arDishes[0].id);
  const [status, setStatus] = useState('loading');
<<<<<<< HEAD
  const [progress, setProgress] = useState(0);
  const [canAR, setCanAR] = useState(null);
  const [hint, setHint] = useState('');
  const viewerRef = useRef(null);

  const dish = arDishes.find((d) => d.id === dishId) ?? arDishes[0];

  useEffect(() => {
    import('@google/model-viewer').catch(() => setStatus('error'));
=======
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
>>>>>>> origin/main
    const requested = new URLSearchParams(window.location.search).get('dish');
    if (requested && arDishes.some((d) => d.id === requested)) setDishId(requested);
  }, []);

<<<<<<< HEAD
  // Listeners attach whenever the viewer mounts (it re-mounts per dish).
  const attachViewer = useCallback((el) => {
    if (!el) return undefined;
    viewerRef.current = el;
    const onProgress = (e) => setProgress(e.detail.totalProgress);
=======
  // Attaches model-viewer listeners whenever a 3D viewer is mounted.
  const attachViewer = useCallback((el) => {
    if (!el) return undefined;
    viewerRef.current = el;
>>>>>>> origin/main
    const onLoad = () => {
      setStatus('ready');
      setCanAR(Boolean(el.canActivateAR));
    };
    const onError = () => setStatus('error');
<<<<<<< HEAD
    el.addEventListener('progress', onProgress);
    el.addEventListener('load', onLoad);
    el.addEventListener('error', onError);
    return () => {
      el.removeEventListener('progress', onProgress);
=======
    el.addEventListener('load', onLoad);
    el.addEventListener('error', onError);
    return () => {
>>>>>>> origin/main
      el.removeEventListener('load', onLoad);
      el.removeEventListener('error', onError);
      viewerRef.current = null;
    };
  }, []);

  const pick = (id) => {
    setStatus('loading');
<<<<<<< HEAD
    setProgress(0);
    setCanAR(null);
    setHint('');
=======
    setHint('');
    setAngle('a');
>>>>>>> origin/main
    setDishId(id);
    window.history.replaceState(null, '', `/ar-menu?dish=${id}`);
  };

  const viewOnTable = async () => {
<<<<<<< HEAD
=======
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

>>>>>>> origin/main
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

<<<<<<< HEAD
  const info = hint
    ? hint
    : status === 'ready' && canAR === false
      ? 'Drag to spin and pinch to zoom. Open this page on your phone to place the dish on your table.'
      : canAR
        ? 'Move your phone slowly until the table is detected, then tap to place the dish at true size.'
        : 'Loading the 3D model…';
=======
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
>>>>>>> origin/main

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
<<<<<<< HEAD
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

=======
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

>>>>>>> origin/main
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
<<<<<<< HEAD
                {dish.gallery.map((src) => (
=======
                {[`/menu/${dish.id}.jpg`, ...dish.gallery].map((src) => (
>>>>>>> origin/main
                  <img key={src} src={src} alt={`${dish.name} photo`} loading="lazy" className="h-16 w-20 shrink-0 rounded-sm object-cover" />
                ))}
              </div>
            )}

            <div className="flex flex-col gap-3">
<<<<<<< HEAD
              <button onClick={viewOnTable} className="btn-primary w-full sm:w-auto">
                <ScanLine size={18} /> View on my table
=======
              <button onClick={viewOnTable} disabled={inAR} className="btn-primary w-full sm:w-auto">
                <ScanLine size={18} /> {inAR ? 'Launching AR…' : 'View on my table'}
>>>>>>> origin/main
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
<<<<<<< HEAD
                    <span className="truncate text-sm font-semibold">{d.name}</span>
=======
                    <span className="flex items-center gap-2 truncate text-sm font-semibold">
                      {d.name}
                      {d.video && <span className="rounded-full bg-ember-600 px-1.5 text-[9px] tracking-widest">VIDEO</span>}
                    </span>
>>>>>>> origin/main
                    <span className="text-xs text-ember-400">Rs {d.price}</span>
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
<<<<<<< HEAD
=======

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
>>>>>>> origin/main
    </div>
  );
}
