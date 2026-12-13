'use client';

import React, { useEffect, useId, useRef, useState } from 'react';

/**
 * Exact 1:1 CSS-pixel SVG organic silhouettes, circular-arc rounded corners,
 * tangent-continuous circular bi-arc S-curves, and multi-layer purple blobs.
 *
 * Measuring each container via ResizeObserver lets every rounded corner and
 * stepped fillet render with true circular `A r r` arcs in 1:1 pixel units
 * (eliminating `preserveAspectRatio="none"` corner stretching/distortion on
 * every viewport size while keeping colors, gradients, and shapes identical).
 */

function useElementSize<T extends HTMLElement>(
  fallbackWidth: number,
  fallbackHeight: number
) {
  const ref = useRef<T | null>(null);
  const [size, setSize] = useState({
    width: fallbackWidth,
    height: fallbackHeight,
    measured: false,
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextW = Math.round(entry.contentRect.width);
      const nextH = Math.round(entry.contentRect.height);
      if (nextW > 0 && nextH > 0) {
        setSize((prev) =>
          prev.width === nextW && prev.height === nextH && prev.measured
            ? prev
            : { width: nextW, height: nextH, measured: true }
        );
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, ...size };
}

const f = (n: number) => Number(n.toFixed(2));

/**
 * Circular bi-arc S-curve helpers (constant-curvature, C1 horizontal tangents
 * at both endpoints and smooth inflection at midpoint — zero sharp kinks).
 */
function sCurveDownRight(x1: number, y1: number, x2: number, y2: number) {
  const a = (x2 - x1) / 2;
  const b = (y2 - y1) / 2;
  const R = (a * a + b * b) / (2 * b);
  const xm = x1 + a;
  const ym = y1 + b;
  return `A ${f(R)} ${f(R)} 0 0 1 ${f(xm)} ${f(ym)} A ${f(R)} ${f(R)} 0 0 0 ${f(x2)} ${f(y2)}`;
}

function sCurveUpRight(x1: number, y1: number, x2: number, y2: number) {
  const a = (x2 - x1) / 2;
  const b = (y1 - y2) / 2;
  const R = (a * a + b * b) / (2 * b);
  const xm = x1 + a;
  const ym = y1 - b;
  return `A ${f(R)} ${f(R)} 0 0 0 ${f(xm)} ${f(ym)} A ${f(R)} ${f(R)} 0 0 1 ${f(x2)} ${f(y2)}`;
}

function sCurveDownLeft(x1: number, y1: number, x2: number, y2: number) {
  const a = (x1 - x2) / 2;
  const b = (y2 - y1) / 2;
  const R = (a * a + b * b) / (2 * b);
  const xm = x1 - a;
  const ym = y1 + b;
  return `A ${f(R)} ${f(R)} 0 0 0 ${f(xm)} ${f(ym)} A ${f(R)} ${f(R)} 0 0 1 ${f(x2)} ${f(y2)}`;
}

function sCurveUpLeft(x1: number, y1: number, x2: number, y2: number) {
  const a = (x1 - x2) / 2;
  const b = (y1 - y2) / 2;
  const R = (a * a + b * b) / (2 * b);
  const xm = x1 - a;
  const ym = y1 - b;
  return `A ${f(R)} ${f(R)} 0 0 1 ${f(xm)} ${f(ym)} A ${f(R)} ${f(R)} 0 0 0 ${f(x2)} ${f(y2)}`;
}

/**
 * Pixel-exact Hero organic L-cutout clip frame.
 * Every outer corner and the top-left concave scoop use exact circular arcs.
 */
export function HeroOrganicClipFrame({
  className = '',
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const rawId = useId();
  const clipId = `hero-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const { ref, width: w, height: h, measured } = useElementSize<HTMLDivElement>(
    460,
    488
  );

  // Exact pixel radii keeping uniform circular curvature on every corner
  const R = Math.min(38, Math.round(Math.min(w, h) * 0.088));
  const cut = Math.round(Math.min(w, h) * 0.215);
  const rc = Math.min(26, Math.round(cut * 0.28));
  const ri = Math.min(34, Math.round(cut * 0.36));

  const pixelPath = [
    `M ${f(cut + rc)} 0`,
    `L ${f(w - R)} 0`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(w)} ${f(R)}`,
    `L ${f(w)} ${f(h - R)}`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(w - R)} ${f(h)}`,
    `L ${f(R)} ${f(h)}`,
    `A ${f(R)} ${f(R)} 0 0 1 0 ${f(h - R)}`,
    `L 0 ${f(cut + rc)}`,
    `A ${f(rc)} ${f(rc)} 0 0 1 ${f(rc)} ${f(cut)}`,
    `L ${f(cut - ri)} ${f(cut)}`,
    `A ${f(ri)} ${f(ri)} 0 0 0 ${f(cut)} ${f(cut - ri)}`,
    `L ${f(cut)} ${f(rc)}`,
    `A ${f(rc)} ${f(rc)} 0 0 1 ${f(cut + rc)} 0`,
    'Z',
  ].join(' ');

  return (
    <div ref={ref} className="relative w-full h-full">
      <svg
        width="0"
        height="0"
        className="absolute pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          {measured ? (
            <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
              <path d={pixelPath} />
            </clipPath>
          ) : (
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path d="M 0.275,0 L 0.915,0 C 0.962,0 1,0.038 1,0.085 L 1,0.915 C 1,0.962 0.962,1 0.915,1 L 0.085,1 C 0.038,1 0,0.962 0,0.915 L 0,0.275 C 0,0.242 0.028,0.215 0.06,0.215 L 0.14,0.215 C 0.185,0.215 0.215,0.185 0.215,0.14 L 0.215,0.06 C 0.215,0.028 0.242,0 0.275,0 Z" />
            </clipPath>
          )}
        </defs>
      </svg>

      <div
        className={className}
        style={{ clipPath: `url(#${clipId})` }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Multi-layered organic purple wave blobs overlaid subtly inside the Hero silhouette
 * to match the flowing luminous violet & lavender ribbons behind the subject.
 */
export function HeroOrganicBlobsOverlay() {
  const rawId = useId();
  const uid = `hero-blob-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <svg
      viewBox="0 0 460 490"
      preserveAspectRatio="xMidYMid slice"
      shapeRendering="geometricPrecision"
      className="pointer-events-none absolute inset-0 w-full h-full select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-a`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B884FF" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#7C2FF8" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id={`${uid}-b`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D6B2FF" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#8C42FF" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      {/* Top-right sweeping organic purple blob */}
      <path
        d="M 270,-30 C 370,-20 480,45 490,155 C 500,245 425,275 365,245 C 305,215 290,130 220,105 C 150,80 185,-38 270,-30 Z"
        fill={`url(#${uid}-a)`}
      />
      {/* Mid-left flowing organic lavender ribbon */}
      <path
        d="M -30,175 C 55,140 130,210 195,280 C 260,350 375,335 485,395 L 485,510 L -30,510 Z"
        fill={`url(#${uid}-b)`}
      />
      {/* Soft top luminous organic arc */}
      <path
        d="M 110,360 C 175,315 280,340 360,295 C 420,260 460,275 490,315 L 490,410 C 395,365 280,420 170,415 C 105,412 65,390 110,360 Z"
        fill="#FFFFFF"
        fillOpacity="0.09"
      />
    </svg>
  );
}

/**
 * Pixel-exact sculpted clip frame for the "Our Advantages" team photo card.
 * Guarantees perfectly uniform circular outer corners and a silky top-right
 * circular bi-arc S-curve step on every mobile, tablet, and desktop width.
 */
export function AdvantagesOrganicClipFrame({
  className = '',
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const rawId = useId();
  const clipId = `adv-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const { ref, width: w, height: h, measured } = useElementSize<HTMLDivElement>(
    1136,
    560
  );

  const isDesktop = w >= 720;
  const R = isDesktop ? 36 : 28;
  const stepH = isDesktop ? 68 : 42;
  const x1 = Math.max(R + 12, Math.round(w * (isDesktop ? 0.35 : 0.34)));
  const span = Math.min(isDesktop ? 104 : 68, Math.max(stepH, w - x1 - R - 16));
  const x2 = x1 + span;

  const pixelPath = [
    `M ${f(R)} 0`,
    `L ${f(x1)} 0`,
    sCurveDownRight(x1, 0, x2, stepH),
    `L ${f(w - R)} ${f(stepH)}`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(w)} ${f(stepH + R)}`,
    `L ${f(w)} ${f(h - R)}`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(w - R)} ${f(h)}`,
    `L ${f(R)} ${f(h)}`,
    `A ${f(R)} ${f(R)} 0 0 1 0 ${f(h - R)}`,
    `L 0 ${f(R)}`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(R)} 0`,
    'Z',
  ].join(' ');

  return (
    <div ref={ref} className="relative w-full">
      <svg
        width="0"
        height="0"
        className="absolute pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          {measured ? (
            <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
              <path d={pixelPath} />
            </clipPath>
          ) : (
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path d="M 0.032,0 L 0.35,0 C 0.388,0 0.402,0.025 0.418,0.065 C 0.432,0.105 0.448,0.125 0.486,0.125 L 0.968,0.125 C 0.986,0.125 1,0.15 1,0.185 L 1,0.935 C 1,0.972 0.982,1 0.962,1 L 0.038,1 C 0.018,1 0,0.972 0,0.935 L 0,0.065 C 0,0.028 0.016,0 0.032,0 Z" />
            </clipPath>
          )}
        </defs>
      </svg>

      <div
        className={className}
        style={{ clipPath: `url(#${clipId})` }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Custom inline SVG organic purple-to-peach backdrop for "Our Services"
 * Uses 1:1 CSS-pixel circular arcs so every outer corner and top-left concave
 * shoulder is mathematically smooth and distortion-free at all heights.
 */
export function ServicesOrganicBackdrop({
  variant = 'desktop',
}: {
  variant?: 'desktop' | 'mobile';
}) {
  const isMobile = variant === 'mobile';
  const rawId = useId();
  const uid = `srv-${isMobile ? 'm' : 'd'}-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const baseW = isMobile ? 420 : 1200;
  const baseH = isMobile ? 760 : 580;
  const { ref, width: w, height: h } = useElementSize<HTMLDivElement>(
    baseW,
    baseH
  );

  const R = isMobile ? 30 : 40;
  const stepH = isMobile ? 52 : 58;
  const x1 = isMobile
    ? Math.max(R + 16, Math.min(168, Math.round(w * 0.42)))
    : Math.max(R + 24, Math.min(320, Math.round(w * 0.27)));
  const span = Math.min(isMobile ? 72 : 96, Math.max(stepH, w - x1 - R - 16));
  const x2 = x1 + span;

  const outlinePath = [
    `M ${f(R)} ${f(stepH)}`,
    `L ${f(x1)} ${f(stepH)}`,
    sCurveUpRight(x1, stepH, x2, 0),
    `L ${f(w - R)} 0`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(w)} ${f(R)}`,
    `L ${f(w)} ${f(h - R)}`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(w - R)} ${f(h)}`,
    `L ${f(R)} ${f(h)}`,
    `A ${f(R)} ${f(R)} 0 0 1 0 ${f(h - R)}`,
    `L 0 ${f(stepH + R)}`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(R)} ${f(stepH)}`,
    'Z',
  ].join(' ');

  return (
    <div
      ref={ref}
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
        shapeRendering="geometricPrecision"
        className="block w-full h-full"
      >
        <defs>
          <linearGradient id={`${uid}-grad`} x1="0%" y1="10%" x2="98%" y2="96%">
            <stop offset="0%" stopColor="#8135FF" />
            <stop offset="35%" stopColor="#9B56FF" />
            <stop offset="72%" stopColor="#CFA7F0" />
            <stop offset="100%" stopColor="#F5DFC9" />
          </linearGradient>
          <linearGradient id={`${uid}-wave1`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BF8BFF" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id={`${uid}-wave2`} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7226F5" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#F6DEC8" stopOpacity="0.16" />
          </linearGradient>
          <clipPath id={`${uid}-clip`}>
            <path d={outlinePath} />
          </clipPath>
        </defs>

        <g clipPath={`url(#${uid}-clip)`}>
          <rect width={w} height={h} fill={`url(#${uid}-grad)`} />
          <g transform={`scale(${w / baseW}, ${h / baseH})`}>
            {isMobile ? (
              <>
                <path
                  d="M -30,220 C 90,145 190,295 310,205 C 370,160 410,175 450,145 L 450,385 C 340,455 210,300 95,380 C 30,425 -10,410 -30,445 Z"
                  fill={`url(#${uid}-wave1)`}
                />
                <path
                  d="M -30,520 C 110,445 245,590 450,480 L 450,780 L -30,780 Z"
                  fill={`url(#${uid}-wave2)`}
                />
              </>
            ) : (
              <>
                <path
                  d="M -60,255 C 145,125 350,340 595,205 C 835,75 1015,235 1265,105 L 1265,365 C 1020,465 785,265 545,390 C 305,515 140,365 -60,465 Z"
                  fill={`url(#${uid}-wave1)`}
                />
                <path
                  d="M 520,-40 C 720,40 870,185 1240,75 L 1240,-40 Z"
                  fill="#FFFFFF"
                  fillOpacity="0.14"
                />
                <path
                  d="M -40,470 C 210,390 430,540 730,440 C 950,365 1110,460 1240,405 L 1240,600 L -40,600 Z"
                  fill={`url(#${uid}-wave2)`}
                />
              </>
            )}
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * Custom inline SVG organic purple-to-peach backdrop for "Our Work"
 * Uses 1:1 CSS-pixel circular arcs for perfectly uniform rounded corners
 * and a silky bottom-right upward S-curve cutout.
 */
export function PortfolioOrganicBackdrop({
  variant = 'desktop',
}: {
  variant?: 'desktop' | 'mobile';
}) {
  const isMobile = variant === 'mobile';
  const rawId = useId();
  const uid = `port-${isMobile ? 'm' : 'd'}-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const baseW = isMobile ? 420 : 1200;
  const baseH = isMobile ? 640 : 520;
  const { ref, width: w, height: h } = useElementSize<HTMLDivElement>(
    baseW,
    baseH
  );

  const R = isMobile ? 30 : 40;
  const stepH = isMobile ? 48 : 58;
  const rightFlatW = isMobile
    ? Math.max(R + 16, Math.round(w * 0.34))
    : Math.max(R + 24, Math.round(w * 0.23));
  const xRight = w - rightFlatW;
  const span = Math.min(isMobile ? 68 : 96, Math.max(stepH, xRight - R - 16));
  const xLeft = xRight - span;

  const outlinePath = [
    `M ${f(R)} 0`,
    `L ${f(w - R)} 0`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(w)} ${f(R)}`,
    `L ${f(w)} ${f(h - stepH - R)}`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(w - R)} ${f(h - stepH)}`,
    `L ${f(xRight)} ${f(h - stepH)}`,
    sCurveDownLeft(xRight, h - stepH, xLeft, h),
    `L ${f(R)} ${f(h)}`,
    `A ${f(R)} ${f(R)} 0 0 1 0 ${f(h - R)}`,
    `L 0 ${f(R)}`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(R)} 0`,
    'Z',
  ].join(' ');

  return (
    <div
      ref={ref}
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
        shapeRendering="geometricPrecision"
        className="block w-full h-full"
      >
        <defs>
          <linearGradient id={`${uid}-grad`} x1="0%" y1="14%" x2="100%" y2="92%">
            <stop offset="0%" stopColor="#8237FF" />
            <stop offset="38%" stopColor="#9E5BFF" />
            <stop offset="74%" stopColor="#D3ACEF" />
            <stop offset="100%" stopColor="#F4DEC8" />
          </linearGradient>
          <linearGradient id={`${uid}-ribbon`} x1="0%" y1="0%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#C494FF" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#FFF5EB" stopOpacity="0.15" />
          </linearGradient>
          <clipPath id={`${uid}-clip`}>
            <path d={outlinePath} />
          </clipPath>
        </defs>

        <g clipPath={`url(#${uid}-clip)`}>
          <rect width={w} height={h} fill={`url(#${uid}-grad)`} />
          <g transform={`scale(${w / baseW}, ${h / baseH})`}>
            {isMobile ? (
              <path
                d="M -20,145 C 110,75 215,215 335,135 C 385,102 415,118 445,95 L 445,315 C 315,375 190,235 65,305 C 20,330 -5,320 -20,340 Z"
                fill={`url(#${uid}-ribbon)`}
              />
            ) : (
              <>
                <path
                  d="M -40,120 C 210,18 430,210 700,115 C 940,30 1090,150 1250,70 L 1250,285 C 1020,345 820,210 560,295 C 310,370 130,260 -40,325 Z"
                  fill={`url(#${uid}-ribbon)`}
                />
                <ellipse
                  cx="1040"
                  cy="410"
                  rx="260"
                  ry="130"
                  fill="#FFFFFF"
                  fillOpacity="0.16"
                />
              </>
            )}
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * Custom inline SVG top curved shoulder divider for the off-white Latest Work band.
 * Uses true 1:1 CSS-pixel circular arcs so the rounded shoulders never pinch on phones.
 */
export function LightBandTopWave() {
  const { ref, width: w, height: h } = useElementSize<HTMLDivElement>(1440, 64);
  const R = Math.min(h, Math.round(w >= 768 ? 48 : 30));

  const path = [
    `M 0 ${f(h)}`,
    `L 0 ${f(R)}`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(R)} 0`,
    `L ${f(w - R)} 0`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(w)} ${f(R)}`,
    `L ${f(w)} ${f(h)}`,
    'Z',
  ].join(' ');

  return (
    <div
      ref={ref}
      className="w-full h-10 sm:h-14 md:h-16 pointer-events-none select-none"
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
        shapeRendering="geometricPrecision"
        className="block w-full h-full"
      >
        <path d={path} fill="#F3F3F5" />
      </svg>
    </div>
  );
}

/**
 * Custom inline SVG bottom sweeping S-curve divider for the off-white Latest Work band:
 * Left ~50% steps UP cleanly, right ~50% curves DOWN smoothly with exact circular arcs.
 */
export function LightBandBottomWave() {
  const { ref, width: w, height: h } = useElementSize<HTMLDivElement>(1440, 96);

  const isDesktop = w >= 768;
  const R = Math.min(isDesktop ? 44 : 28, Math.round(h * 0.55));
  const leftY = Math.round(h * 0.22);
  const stepH = h - leftY;
  const xRight = Math.round(w * 0.54);
  const span = Math.min(isDesktop ? 136 : 76, Math.max(stepH, xRight - R - 16));
  const xLeft = xRight - span;
  const rLeft = Math.min(R, leftY);

  const path = [
    'M 0 0',
    `L ${f(w)} 0`,
    `L ${f(w)} ${f(h - R)}`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(w - R)} ${f(h)}`,
    `L ${f(xRight)} ${f(h)}`,
    sCurveUpLeft(xRight, h, xLeft, leftY),
    `L ${f(rLeft)} ${f(leftY)}`,
    `A ${f(rLeft)} ${f(rLeft)} 0 0 1 0 ${f(leftY - rLeft)}`,
    'Z',
  ].join(' ');

  return (
    <div
      ref={ref}
      className="w-full h-12 sm:h-18 md:h-24 pointer-events-none select-none"
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
        shapeRendering="geometricPrecision"
        className="block w-full h-full"
      >
        <path d={path} fill="#F3F3F5" />
      </svg>
    </div>
  );
}

/**
 * Custom inline SVG organic purple-to-peach backdrop for "Why Collaborate With Innotec?"
 * Uses 1:1 CSS-pixel circular arcs (`R = 30px` mobile / `40px` desktop) and an exact
 * circular bi-arc top-right S-curve step (`stepH = 52px` mobile / `76px` desktop).
 */
export function CollaborateOrganicBackdrop({
  variant = 'desktop',
}: {
  variant?: 'desktop' | 'mobile';
}) {
  const isMobile = variant === 'mobile';
  const rawId = useId();
  const uid = `col-${isMobile ? 'm' : 'd'}-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const baseW = isMobile ? 420 : 1200;
  const baseH = isMobile ? 820 : 520;
  const { ref, width: w, height: h } = useElementSize<HTMLDivElement>(
    baseW,
    baseH
  );

  const R = isMobile ? 30 : 40;
  const stepH = isMobile ? 52 : 76;
  const x1 = Math.max(R + 16, Math.round(w * 0.56));
  const span = Math.min(isMobile ? 70 : 112, Math.max(stepH, w - x1 - R - 16));
  const x2 = x1 + span;

  const outlinePath = [
    `M ${f(R)} 0`,
    `L ${f(x1)} 0`,
    sCurveDownRight(x1, 0, x2, stepH),
    `L ${f(w - R)} ${f(stepH)}`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(w)} ${f(stepH + R)}`,
    `L ${f(w)} ${f(h - R)}`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(w - R)} ${f(h)}`,
    `L ${f(R)} ${f(h)}`,
    `A ${f(R)} ${f(R)} 0 0 1 0 ${f(h - R)}`,
    `L 0 ${f(R)}`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(R)} 0`,
    'Z',
  ].join(' ');

  return (
    <div
      ref={ref}
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
        shapeRendering="geometricPrecision"
        className="block w-full h-full"
      >
        <defs>
          <linearGradient id={`${uid}-grad`} x1="0%" y1="14%" x2="100%" y2="95%">
            <stop offset="0%" stopColor="#8237FF" />
            <stop offset="38%" stopColor="#9D59FF" />
            <stop offset="72%" stopColor="#CCA4EF" />
            <stop offset="100%" stopColor="#F2DAC8" />
          </linearGradient>
          <linearGradient id={`${uid}-wave`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C190FF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.12" />
          </linearGradient>
          <clipPath id={`${uid}-clip`}>
            <path d={outlinePath} />
          </clipPath>
        </defs>

        <g clipPath={`url(#${uid}-clip)`}>
          <rect width={w} height={h} fill={`url(#${uid}-grad)`} />
          <g transform={`scale(${w / baseW}, ${h / baseH})`}>
            {isMobile ? (
              <path
                d="M -25,280 C 95,205 210,360 340,255 C 385,220 415,235 445,215 L 445,495 C 305,545 185,395 55,465 C 15,485 -10,480 -25,500 Z"
                fill={`url(#${uid}-wave)`}
              />
            ) : (
              <path
                d="M -60,290 C 160,170 360,350 620,230 C 840,130 1030,240 1260,140 L 1260,425 C 980,495 770,320 510,435 C 260,535 110,390 -60,475 Z"
                fill={`url(#${uid}-wave)`}
              />
            )}
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * Custom inline SVG organic purple-to-lavender backdrop for the Footer.
 * Uses 1:1 CSS-pixel circular arcs (`R = 30px` mobile / `40px` desktop) and an exact
 * circular bi-arc top-right S-curve step (`stepH = 52px` mobile / `76px` desktop).
 */
export function FooterOrganicBackdrop({
  variant = 'desktop',
}: {
  variant?: 'desktop' | 'mobile';
}) {
  const isMobile = variant === 'mobile';
  const rawId = useId();
  const uid = `ftr-${isMobile ? 'm' : 'd'}-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const baseW = isMobile ? 420 : 1200;
  const baseH = isMobile ? 560 : 350;
  const { ref, width: w, height: h } = useElementSize<HTMLDivElement>(
    baseW,
    baseH
  );

  const R = isMobile ? 30 : 40;
  const stepH = isMobile ? 52 : 76;
  const x1 = Math.max(R + 16, Math.round(w * (isMobile ? 0.55 : 0.59)));
  const span = Math.min(isMobile ? 70 : 112, Math.max(stepH, w - x1 - R - 16));
  const x2 = x1 + span;

  const outlinePath = [
    `M ${f(R)} 0`,
    `L ${f(x1)} 0`,
    sCurveDownRight(x1, 0, x2, stepH),
    `L ${f(w - R)} ${f(stepH)}`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(w)} ${f(stepH + R)}`,
    `L ${f(w)} ${f(h - R)}`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(w - R)} ${f(h)}`,
    `L ${f(R)} ${f(h)}`,
    `A ${f(R)} ${f(R)} 0 0 1 0 ${f(h - R)}`,
    `L 0 ${f(R)}`,
    `A ${f(R)} ${f(R)} 0 0 1 ${f(R)} 0`,
    'Z',
  ].join(' ');

  return (
    <div
      ref={ref}
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
        shapeRendering="geometricPrecision"
        className="block w-full h-full"
      >
        <defs>
          <linearGradient id={`${uid}-grad`} x1="0%" y1="15%" x2="100%" y2="95%">
            <stop offset="0%" stopColor="#8237FF" />
            <stop offset="44%" stopColor="#9E5BFF" />
            <stop offset="78%" stopColor="#BE8AFF" />
            <stop offset="100%" stopColor="#E7C9E6" />
          </linearGradient>
          <linearGradient id={`${uid}-wave`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BC88FF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.14" />
          </linearGradient>
          <clipPath id={`${uid}-clip`}>
            <path d={outlinePath} />
          </clipPath>
        </defs>

        <g clipPath={`url(#${uid}-clip)`}>
          <rect width={w} height={h} fill={`url(#${uid}-grad)`} />
          <g transform={`scale(${w / baseW}, ${h / baseH})`}>
            {isMobile ? (
              <path
                d="M -25,215 C 95,145 215,275 345,190 C 390,160 415,175 445,155 L 445,570 L -25,570 Z"
                fill={`url(#${uid}-wave)`}
              />
            ) : (
              <path
                d="M -40,210 C 190,110 400,275 680,175 C 910,95 1060,200 1250,125 L 1250,350 L -40,350 Z"
                fill={`url(#${uid}-wave)`}
              />
            )}
          </g>
        </g>
      </svg>
    </div>
  );
}
