import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { PartyPopper, X } from 'lucide-react';
import { NEW_YEAR, msToNewYear } from '../data/newYear';
import { startShow } from './fireworks';

const BULBS = ['#ffc83d', '#008cf0', '#10b981', '#ff5a5f'];
const SEEN_KEY = 'aspire_newyear_seen';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Party hat and golden ring over every logo; the logo file itself is untouched
function LogoParty() {
  return (
    <>
      <span className="ny-ring absolute -inset-[3px] rounded-full" />
      <svg className="ny-hat absolute w-[52%] left-[-9%] top-[-29%] sm:w-[44%] sm:left-[-4%] sm:top-[-16%]" viewBox="0 0 48 52" fill="none">
        <path d="M24 7 L43 44 Q24 52 5 44 Z" fill="#008cf0" />
        <path d="M18.4 18 L31 20.8 L34.2 27 L14.6 25.4 Z" fill="#ffc83d" />
        <path d="M10.8 32.7 L38.2 34.8 L41.6 41.3 L7.4 39.4 Z" fill="#10b981" />
        <path d="M5 44 Q24 52 43 44" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        <circle cx="24" cy="7" r="6" fill="#ff5a5f" />
      </svg>
    </>
  );
}

function Countdown({ ms }) {
  const s = Math.ceil(ms / 1000);
  const parts = [
    ['days', Math.floor(s / 86400)],
    ['hrs', Math.floor(s / 3600) % 24],
    ['min', Math.floor(s / 60) % 60],
    ['sec', s % 60]
  ];
  return (
    <div className="mt-3 flex gap-2" aria-hidden="true">
      {parts.map(([label, value]) => (
        <div key={label} className="flex-1 rounded-lg bg-slate-800 py-1.5 text-center">
          <div className="text-lg font-bold leading-none tabular-nums text-[#ffc83d]">{String(value).padStart(2, '0')}</div>
          <div className="mt-1 text-xs text-slate-300">{label}</div>
        </div>
      ))}
    </div>
  );
}

export default function NewYear() {
  const canvasRef = useRef(null);
  const stopRef = useRef(null);
  const [showCard, setShowCard] = useState(false);
  const [left, setLeft] = useState(msToNewYear);
  const [logos, setLogos] = useState([]);
  const { pathname } = useLocation();

  // Each page has its own logos, so look again after every page change
  useEffect(() => setLogos([...document.querySelectorAll('.logo-festive')]), [pathname]);

  const celebrate = useCallback((night) => {
    if (reducedMotion() || !canvasRef.current) return;
    stopRef.current?.();
    stopRef.current = startShow(canvasRef.current, { year: NEW_YEAR, night });
  }, []);

  // Once per visit; the lights stay, the show does not repeat on every page
  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) return undefined;
    const timer = setTimeout(() => {
      sessionStorage.setItem(SEEN_KEY, 'true');
      setShowCard(true);
      celebrate(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [celebrate]);

  // Countdown; anyone on the site at midnight gets the full show
  const waiting = left > 0;
  useEffect(() => {
    if (!waiting) return undefined;
    const timer = setInterval(() => {
      const ms = msToNewYear();
      setLeft(ms);
      if (ms === 0) {
        setShowCard(true);
        celebrate(true);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [waiting, celebrate]);

  // The card folds into a small button so it never sits on top of the page for long
  useEffect(() => {
    if (!showCard) return undefined;
    const timer = setTimeout(() => setShowCard(false), 14000);
    return () => clearTimeout(timer);
  }, [showCard, waiting]);

  useEffect(() => () => stopRef.current?.(), []);

  const replay = () => {
    setShowCard(true);
    celebrate(true);
  };

  return (
    <>
      {logos.map((logo, i) => createPortal(<LogoParty />, logo, `logo-${pathname}-${i}`))}

      {/* String of lights hanging from the header */}
      <div className="ny-lights fixed inset-x-0 top-24 sm:top-28 z-40 h-8 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="flex">
          {Array.from({ length: 28 }, (_, i) => (
            <svg key={i} className="shrink-0" width="96" height="32" viewBox="0 0 96 32" fill="none">
              <path d="M0 0 Q48 22 96 0" stroke="#334155" strokeWidth="1.5" />
              {[[16, 6], [48, 11], [80, 6]].map(([x, y], b) => (
                <g key={x}>
                  <rect x={x - 2} y={y - 1} width="4" height="4" fill="#334155" />
                  <ellipse
                    className="ny-bulb"
                    cx={x} cy={y + 8} rx="4" ry="5.5"
                    fill={BULBS[(i * 3 + b) % BULBS.length]}
                    style={{ animationDelay: `${((i * 3 + b) % 4) * 0.45}s` }}
                  />
                </g>
              ))}
            </svg>
          ))}
        </div>
      </div>

      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full z-[45] pointer-events-none" aria-hidden="true" />

      {showCard ? (
        <div
          role="status"
          className="fixed left-4 bottom-4 sm:left-6 sm:bottom-6 z-[46] w-[calc(100vw-7rem)] max-w-xs rounded-2xl bg-slate-900 text-white shadow-xl p-4 pr-11 animate-fadeInUp"
        >
          <p className="text-lg font-bold leading-snug">
            {waiting ? `${NEW_YEAR} is almost here!` : `Happy New Year ${NEW_YEAR}!`}
          </p>
          <p className="mt-1 text-sm text-slate-300">
            Warm wishes from the Aspire MediaTech team, Lucknow.
          </p>
          {waiting && <Countdown ms={left} />}
          <button
            type="button"
            onClick={() => setShowCard(false)}
            className="absolute top-2 right-2 p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
            aria-label="Close New Year message"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={replay}
          className="fixed left-4 bottom-6 sm:left-6 z-[46] w-12 h-12 rounded-full bg-slate-900 text-[#ffc83d] flex items-center justify-center shadow-xl hover:bg-slate-800 transition-colors"
          aria-label="Play New Year fireworks"
          title="Play New Year fireworks"
        >
          <PartyPopper className="w-5 h-5" />
        </button>
      )}
    </>
  );
}
