'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { arDishes } from '../data/menu';

// model-viewer touches `HTMLElement` when it loads, so it is imported only in the browser.
export default function ArMenu() {
  const viewerRef = useRef(null);
  const [dishId, setDishId] = useState(arDishes[0].id);
  const [status, setStatus] = useState('loading');
  const [canAR, setCanAR] = useState(false);
  const [hint, setHint] = useState('');

  useEffect(() => {
    import('@google/model-viewer');
    const requested = new URLSearchParams(window.location.search).get('dish');
    if (requested && arDishes.some((d) => d.id === requested)) setDishId(requested);

    const el = viewerRef.current;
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
    };
  }, []);

  const dish = arDishes.find((d) => d.id === dishId) ?? arDishes[0];

  const pick = (id) => {
    setStatus('loading');
    setHint('');
    setDishId(id);
    window.history.replaceState(null, '', `/ar-menu?dish=${id}`);
  };

  const viewOnTable = async () => {
    const el = viewerRef.current;
    if (!el || !canAR) {
      setHint('AR placement needs an Android phone with Chrome. Open this page on that phone to place the dish on your table.');
      return;
    }
    try {
      await el.activateAR();
    } catch {
      setHint('Could not start AR. Check camera permission and try again.');
    }
  };

  return (
    <div className="ar-page">
      <div className="ar-page__glow" aria-hidden="true" />
      <header className="ar-head container">
        <Link href="/" className="back">
          ← Back to menu
        </Link>
        <span className="kicker">China BBQ · AR menu</span>
      </header>

      <main className="ar-layout container">
        <section className="ar-stage" aria-live="polite">
          <div className="ar-stage__view">
            <model-viewer
              ref={viewerRef}
              key="viewer"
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
              style={{ width: '100%', height: '100%', background: 'transparent', '--poster-color': 'transparent' }}
            />
            {status === 'loading' && <div className="ar-loading">Loading dish…</div>}
            {status === 'error' && <div className="ar-loading">This dish is not available right now.</div>}
          </div>

          <div className="ar-stage__info">
            <div>
              <span className="zh">{dish.zh}</span>
              <h1>{dish.name}</h1>
            </div>
            <p className="price">
              <small>Rs</small> {dish.price}
              {dish.unit ? <small className="unit"> {dish.unit}</small> : null}
            </p>
          </div>

          <button className="btn btn--solid btn--big ar-btn" onClick={viewOnTable}>
            <span className="ar-dot" /> View on my table
          </button>
          <p className="fine ar-fine">
            {hint ||
              (canAR
                ? 'Move your phone slowly until the table is detected, then tap to place the dish.'
                : 'Drag to rotate the dish. Open on Android Chrome to place it on your table.')}
          </p>
        </section>

        <aside className="ar-list" aria-label="Dishes">
          <p className="ar-list__title">Choose a dish</p>
          <div className="ar-list__grid">
            {arDishes.map((d) => (
              <button
                key={d.id}
                className={`ar-item ${d.id === dish.id ? 'is-active' : ''}`}
                onClick={() => pick(d.id)}
              >
                <img src={`/menu/${d.id}.jpg`} alt="" loading="lazy" />
                <span>
                  <b>{d.name}</b>
                  <small>Rs {d.price}</small>
                </span>
              </button>
            ))}
          </div>
        </aside>
      </main>
    </div>
  );
}
