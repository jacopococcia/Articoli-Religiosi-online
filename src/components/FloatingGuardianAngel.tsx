import { useEffect, useRef, useState } from 'react';
import { Link } from '../lib/router';
import {
  ANGEL_TARGET_PATH,
  createRandomFlightPass,
  evaluateFlightPosition,
} from '../lib/floatingAngel';

/**
 * Delicate classical-style guardian angel that gently glides left-to-right
 * across the visible viewport on the homepage only, entering and exiting
 * at randomized heights and cadences. Clicking navigates to the
 * Medaglietta dell'Angelo Custode product page.
 */
export function FloatingGuardianAngel() {
  const angelRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const [isHovered, setIsHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotionPref = () => setReducedMotion(motionQuery.matches);
    syncMotionPref();
    motionQuery.addEventListener?.('change', syncMotionPref);

    if (motionQuery.matches) {
      return () => motionQuery.removeEventListener?.('change', syncMotionPref);
    }

    let rafId = 0;
    let pass = createRandomFlightPass();
    let elapsedInPhaseMs = 0;
    // Brief initial grace pause so the angel glides smoothly into view shortly after load
    let phase: 'pause' | 'flight' = 'pause';
    let currentPauseMs = 700;
    let lastTimestamp = performance.now();

    const applyPosition = (progress: number) => {
      const el = angelRef.current;
      if (!el) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const angelWidth = vw < 640 ? 52 : 64;
      const pos = evaluateFlightPosition(pass, progress, vw, vh, angelWidth);

      el.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) rotate(${pos.tiltDeg.toFixed(2)}deg)`;
      el.style.opacity = pausedRef.current ? '1' : pos.opacity.toFixed(3);
    };

    // Position off-screen left immediately before first frame
    applyPosition(0);

    const tick = (now: number) => {
      const deltaMs = Math.min(64, Math.max(0, now - lastTimestamp));
      lastTimestamp = now;

      if (!pausedRef.current) {
        elapsedInPhaseMs += deltaMs;

        if (phase === 'pause') {
          if (elapsedInPhaseMs >= currentPauseMs) {
            phase = 'flight';
            elapsedInPhaseMs = 0;
          }
        } else {
          const progress = elapsedInPhaseMs / pass.durationMs;
          if (progress >= 1) {
            applyPosition(1);
            pass = createRandomFlightPass();
            phase = 'pause';
            currentPauseMs = pass.pauseBeforeNextMs;
            elapsedInPhaseMs = 0;
            applyPosition(0);
          } else {
            applyPosition(progress);
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      motionQuery.removeEventListener?.('change', syncMotionPref);
    };
  }, []);

  const handlePauseStart = () => {
    pausedRef.current = true;
    setIsHovered(true);
    if (angelRef.current) {
      angelRef.current.style.opacity = '1';
    }
  };

  const handlePauseEnd = () => {
    pausedRef.current = false;
    setIsHovered(false);
  };

  return (
    <div
      aria-label="Elemento decorativo interattivo"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <div
        ref={angelRef}
        style={
          reducedMotion
            ? { transform: 'translate3d(20px, 148px, 0)', opacity: 0.9 }
            : { transform: 'translate3d(-90px, 180px, 0)', opacity: 0 }
        }
        className="pointer-events-auto absolute left-0 top-0 will-change-transform"
      >
        <Link
          to={ANGEL_TARGET_PATH}
          aria-label="Scopri la Medaglietta dell’Angelo Custode per battesimo"
          onMouseEnter={handlePauseStart}
          onMouseLeave={handlePauseEnd}
          onFocus={handlePauseStart}
          onBlur={handlePauseEnd}
          className="group inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full focus:outline-none"
        >
          <span
            className={`relative block transition-transform duration-300 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
          >
            <ClassicalAngelSvg className="h-[44px] w-[54px] drop-shadow-[0_3px_8px_rgba(122,94,33,0.22)] sm:h-[50px] sm:w-[62px]" />
          </span>
        </Link>
      </div>
    </div>
  );
}

function ClassicalAngelSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 76 62"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Subtle antique-gold trailing dust specks */}
      <circle cx="7" cy="40" r="1.1" fill="#b08d3c" fillOpacity="0.45" />
      <circle cx="12.5" cy="46.5" r="0.85" fill="#b08d3c" fillOpacity="0.35" />
      <circle cx="15" cy="35" r="0.75" fill="#b08d3c" fillOpacity="0.3" />

      {/* Back feathered wing (classical engraving style) */}
      <g className="angel-wing-back" style={{ transformOrigin: '36px 28px' }}>
        <path
          d="M36.5 28C32.5 19.5 25.5 13 17.5 10.5C19.2 14.2 21.8 17.8 25.2 20.6C22.4 20.1 19.8 19.8 17.6 19.8C20.2 22.8 23.8 25.2 28.4 26.8C26.2 27.2 24.4 27.6 22.8 28.1C26.5 29.8 31.2 30.2 36.5 28Z"
          fill="#f1ede4"
          stroke="#b08d3c"
          strokeWidth="1.05"
          strokeLinejoin="round"
        />
      </g>

      {/* Flowing classical tunic & sash trailing softly behind */}
      <path
        d="M42.5 28.5C36.8 30.2 29.2 33.4 21.2 36.8C17.8 38.2 14.5 40.5 12.6 43.2C16.2 44.4 21.2 44.2 25.8 43C29.8 41.9 34.4 40.8 39.2 39.8C43.2 39 46.8 37.4 48.8 34.4C49.6 33.1 49.4 31.4 48.2 30.2C46.8 28.8 44.6 27.9 42.5 28.5Z"
        fill="#fdfbf7"
        stroke="#7a5e21"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      {/* Delicate classical drapery folds */}
      <path
        d="M39.5 32.8C33.2 35.1 26.4 37.8 18.8 40.5M42.8 35.4C36.6 37.4 30.5 39.2 23.4 41.1"
        stroke="#b08d3c"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      {/* Soft trailing ribbon sash */}
      <path
        d="M34.5 34.8C29.5 38.8 24.5 44.2 18.5 47.6C16.5 48.7 14.5 48.8 13.2 48"
        stroke="#b08d3c"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Tiny classical foot peeking from tunic hem */}
      <path
        d="M19.8 43.6C18.4 44.6 17.5 45.6 17.8 46.4C18.2 47.1 19.6 46.8 21.2 45.7"
        fill="#fdfbf7"
        stroke="#7a5e21"
        strokeWidth="0.95"
        strokeLinecap="round"
      />

      {/* Graceful outstretched arm & clasped hands in peaceful gesture */}
      <path
        d="M46.4 31.2C49.5 32.2 52.8 32.4 55.6 31.5C56.8 31.1 57.5 30.2 57.2 29.4C56.9 28.6 55.8 28.5 54.4 28.9C52.2 29.5 49.8 29.2 47.5 28.6"
        fill="#fdfbf7"
        stroke="#7a5e21"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tiny delicate antique-gold star of guidance near hands */}
      <path
        d="M61.5 27.4L62.2 29.3L64.1 30L62.2 30.7L61.5 32.6L60.8 30.7L58.9 30L60.8 29.3L61.5 27.4Z"
        fill="#b08d3c"
        fillOpacity="0.85"
      />

      {/* Classical cherub head & serene profile */}
      <circle
        cx="48.8"
        cy="23.4"
        r="5.2"
        fill="#fdfbf7"
        stroke="#7a5e21"
        strokeWidth="1.15"
      />
      {/* Classical curled locks in warm antique gold */}
      <path
        d="M43.9 22.8C43.5 19.6 46.1 17.5 49.3 17.8C51.6 18 53.3 19.5 53.8 21.4C52.1 20.6 50.2 20.8 48.6 21.9C47.4 22.8 46.2 23.6 44.4 24.4"
        fill="#f1ede4"
        stroke="#7a5e21"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Peaceful closed eye */}
      <path
        d="M50.5 23.6C51.1 24.1 51.9 24.1 52.4 23.6"
        stroke="#7a5e21"
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {/* Slender elliptical antique-gold halo */}
      <ellipse
        cx="47.4"
        cy="14.2"
        rx="6.2"
        ry="1.85"
        transform="rotate(-8 47.4 14.2)"
        stroke="#b08d3c"
        strokeWidth="1.25"
      />

      {/* Front primary classical arched wing */}
      <g className="angel-wing-front" style={{ transformOrigin: '39px 30px' }}>
        <path
          d="M39.5 30.2C36.8 21.8 30.8 14.2 21.4 9.5C22.4 13.6 24.5 17.5 27.8 20.8C24.4 19.8 21.2 19.3 18.2 19.4C20.4 22.8 24.1 25.8 29.2 27.6C26.4 27.7 23.8 28.2 21.6 29.1C25.2 31.2 29.6 32.2 34.4 31.8C36.4 31.6 38.2 31 39.5 30.2Z"
          fill="#fffdf8"
          stroke="#7a5e21"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        {/* Fine classical feather barbs */}
        <path
          d="M36.5 27.5C32.2 22.8 27.6 18.2 23.4 13.6M35.2 29C30.4 26.2 26.2 23.6 22.2 21.4M34.2 30.4C30.4 29.8 27.4 29.4 24.8 29.2"
          stroke="#b08d3c"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
