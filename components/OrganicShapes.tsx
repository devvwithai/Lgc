import React from 'react';

/**
 * Exact inline SVG organic silhouettes, multi-layer purple blobs,
 * and curved section dividers matching the Innotec design across
 * both mobile and desktop viewports (zero basic CSS box fallbacks).
 * Note: Used strictly for architectural shapes & dividers; all UI icons remain Lucide React.
 */

export function HeroOrganicClipDef({ id = 'hero-organic-clip' }: { id?: string }) {
  return (
    <svg
      width="0"
      height="0"
      className="absolute pointer-events-none"
      aria-hidden="true"
    >
      <defs>
        {/* Exact deep organic top-left concave L-cutout + subtle bottom-left contour matching screenshot */}
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <path d="M 0.285,0.00 L 0.915,0.00 C 0.966,0.00 1.00,0.034 1.00,0.085 L 1.00,0.915 C 1.00,0.966 0.966,1.00 0.915,1.00 L 0.085,1.00 C 0.034,1.00 0.00,0.966 0.00,0.915 L 0.00,0.305 C 0.00,0.255 0.036,0.222 0.092,0.222 L 0.145,0.222 C 0.205,0.222 0.222,0.195 0.222,0.135 L 0.222,0.082 C 0.222,0.028 0.244,0.00 0.285,0.00 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

/**
 * Multi-layered organic purple wave blobs overlaid subtly inside the Hero silhouette
 * to match the flowing luminous violet & lavender ribbons behind the subject.
 */
export function HeroOrganicBlobsOverlay() {
  return (
    <svg
      viewBox="0 0 460 490"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 w-full h-full select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hero-blob-a" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B884FF" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#7C2FF8" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="hero-blob-b" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D6B2FF" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#8C42FF" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      {/* Top-right sweeping organic purple blob */}
      <path
        d="M 270,-30 C 370,-20 480,45 490,155 C 500,245 425,275 365,245 C 305,215 290,130 220,105 C 150,80 185,-38 270,-30 Z"
        fill="url(#hero-blob-a)"
      />
      {/* Mid-left flowing organic lavender ribbon */}
      <path
        d="M -30,175 C 55,140 130,210 195,280 C 260,350 375,335 485,395 L 485,510 L -30,510 Z"
        fill="url(#hero-blob-b)"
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

export function AdvantagesOrganicClipDefs() {
  return (
    <svg
      width="0"
      height="0"
      className="absolute pointer-events-none"
      aria-hidden="true"
    >
      <defs>
        {/* Desktop wide sweeping top-right S-curve step */}
        <clipPath id="advantages-clip-desktop" clipPathUnits="objectBoundingBox">
          <path d="M 0.032,0.00 L 0.34,0.00 C 0.378,0.00 0.392,0.022 0.408,0.066 C 0.422,0.106 0.438,0.13 0.476,0.13 L 0.968,0.13 C 0.986,0.13 1.00,0.152 1.00,0.184 L 1.00,0.942 C 1.00,0.976 0.984,1.00 0.962,1.00 L 0.038,1.00 C 0.016,1.00 0.00,0.976 0.00,0.942 L 0.00,0.058 C 0.00,0.024 0.015,0.00 0.032,0.00 Z" />
        </clipPath>
        {/* Mobile sculpted top-right S-curve step proportioned for phones */}
        <clipPath id="advantages-clip-mobile" clipPathUnits="objectBoundingBox">
          <path d="M 0.06,0.00 L 0.32,0.00 C 0.38,0.00 0.40,0.016 0.425,0.044 C 0.45,0.072 0.475,0.088 0.54,0.088 L 0.94,0.088 C 0.976,0.088 1.00,0.108 1.00,0.138 L 1.00,0.955 C 1.00,0.982 0.972,1.00 0.935,1.00 L 0.065,1.00 C 0.028,1.00 0.00,0.982 0.00,0.955 L 0.00,0.045 C 0.00,0.018 0.026,0.00 0.06,0.00 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

/**
 * Custom inline SVG organic purple-to-peach backdrop for "Our Services"
 * Includes both desktop & mobile-tuned organic stepped shoulders and layered wave blobs.
 */
export function ServicesOrganicBackdrop({
  variant = 'desktop',
}: {
  variant?: 'desktop' | 'mobile';
}) {
  const isMobile = variant === 'mobile';
  const uid = isMobile ? 'srv-mob' : 'srv-desk';

  return (
    <svg
      viewBox={isMobile ? '0 0 420 760' : '0 0 1200 580'}
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      aria-hidden="true"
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
          {isMobile ? (
            /* Mobile sculpted top-left concave shoulder right below "Our Services" pill */
            <path d="M 28,46 L 166,46 C 194,46 206,32 218,16 C 230,4 244,0 272,0 L 392,0 C 408,0 420,14 420,30 L 420,728 C 420,746 406,760 388,760 L 32,760 C 14,760 0,746 0,728 L 0,76 C 0,58 12,46 28,46 Z" />
          ) : (
            /* Desktop sculpted top-left concave shoulder matching screenshot exactly */
            <path d="M 38,56 L 306,56 C 344,56 360,40 376,20 C 392,4 410,0 444,0 L 1160,0 C 1184,0 1200,18 1200,42 L 1200,536 C 1200,560 1182,580 1158,580 L 42,580 C 18,580 0,560 0,536 L 0,96 C 0,72 16,56 38,56 Z" />
          )}
        </clipPath>
      </defs>

      <g clipPath={`url(#${uid}-clip)`}>
        <rect
          width={isMobile ? 420 : 1200}
          height={isMobile ? 760 : 580}
          fill={`url(#${uid}-grad)`}
        />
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
    </svg>
  );
}

/**
 * Custom inline SVG organic purple-to-peach backdrop for "Our Work"
 * Features the exact bottom-right concave upward cutout on BOTH mobile and desktop.
 */
export function PortfolioOrganicBackdrop({
  variant = 'desktop',
}: {
  variant?: 'desktop' | 'mobile';
}) {
  const isMobile = variant === 'mobile';
  const uid = isMobile ? 'port-mob' : 'port-desk';

  return (
    <svg
      viewBox={isMobile ? '0 0 420 640' : '0 0 1200 520'}
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      aria-hidden="true"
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
          {isMobile ? (
            /* Mobile bottom-right sculpted upward notch */
            <path d="M 28,0 L 392,0 C 408,0 420,14 420,30 L 420,564 C 420,582 406,594 388,594 L 278,594 C 250,594 238,608 226,624 C 214,636 200,640 174,640 L 28,640 C 12,640 0,626 0,610 L 0,30 C 0,14 12,0 28,0 Z" />
          ) : (
            /* Desktop bottom-right sculpted upward notch */
            <path d="M 40,0 L 1160,0 C 1184,0 1200,18 1200,42 L 1200,420 C 1200,444 1182,462 1158,462 L 930,462 C 894,462 878,476 862,498 C 846,514 830,520 796,520 L 40,520 C 18,520 0,502 0,478 L 0,42 C 0,18 18,0 40,0 Z" />
          )}
        </clipPath>
      </defs>

      <g clipPath={`url(#${uid}-clip)`}>
        <rect
          width={isMobile ? 420 : 1200}
          height={isMobile ? 640 : 520}
          fill={`url(#${uid}-grad)`}
        />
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
    </svg>
  );
}

/**
 * Custom inline SVG top curved shoulder divider for the off-white Latest Work band
 * (replaces CSS border-radius with a smooth sculpted organic arch).
 */
export function LightBandTopWave() {
  return (
    <svg
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
      className="block w-full h-10 sm:h-14 md:h-16 pointer-events-none select-none"
      aria-hidden="true"
    >
      <path
        d="M 0,64 L 0,44 C 0,18 22,0 56,0 L 1384,0 C 1418,0 1440,18 1440,44 L 1440,64 Z"
        fill="#F3F3F5"
      />
    </svg>
  );
}

/**
 * Custom inline SVG bottom sweeping S-curve divider for the off-white Latest Work band:
 * Left ~54% steps UP cleanly, right ~46% curves DOWN smoothly to frame the +25% metric.
 */
export function LightBandBottomWave() {
  return (
    <svg
      viewBox="0 0 1440 96"
      preserveAspectRatio="none"
      className="block w-full h-12 sm:h-18 md:h-24 pointer-events-none select-none"
      aria-hidden="true"
    >
      <path
        d="M 0,0 L 1440,0 L 1440,54 C 1440,80 1418,96 1386,96 L 788,96 C 748,96 730,78 712,54 C 694,32 674,20 634,20 L 52,20 C 20,20 0,10 0,0 Z"
        fill="#F3F3F5"
      />
    </svg>
  );
}

/**
 * Custom inline SVG organic purple-to-peach backdrop for "Why Collaborate With Innotec?"
 * Features exact stepped top-right S-curve shoulder on BOTH mobile and desktop.
 */
export function CollaborateOrganicBackdrop({
  variant = 'desktop',
}: {
  variant?: 'desktop' | 'mobile';
}) {
  const isMobile = variant === 'mobile';
  const uid = isMobile ? 'col-mob' : 'col-desk';

  return (
    <svg
      viewBox={isMobile ? '0 0 420 820' : '0 0 1200 520'}
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      aria-hidden="true"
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
          {isMobile ? (
            /* Mobile sculpted top-right S-curve step */
            <path d="M 28,0 L 242,0 C 268,0 280,14 292,32 C 304,48 318,56 346,56 L 392,56 C 408,56 420,68 420,86 L 420,790 C 420,806 406,820 388,820 L 30,820 C 14,820 0,806 0,790 L 0,30 C 0,14 12,0 28,0 Z" />
          ) : (
            /* Desktop sculpted top-right S-curve step */
            <path d="M 40,0 L 684,0 C 722,0 740,16 756,42 C 772,64 790,76 826,76 L 1158,76 C 1182,76 1200,94 1200,118 L 1200,478 C 1200,502 1182,520 1158,520 L 40,520 C 18,520 0,502 0,478 L 0,42 C 0,18 18,0 40,0 Z" />
          )}
        </clipPath>
      </defs>

      <g clipPath={`url(#${uid}-clip)`}>
        <rect
          width={isMobile ? 420 : 1200}
          height={isMobile ? 820 : 520}
          fill={`url(#${uid}-grad)`}
        />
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
    </svg>
  );
}

/**
 * Custom inline SVG organic purple-to-lavender backdrop for the Footer
 * Features the exact stepped top-right S-curve shoulder on BOTH mobile and desktop.
 */
export function FooterOrganicBackdrop({
  variant = 'desktop',
}: {
  variant?: 'desktop' | 'mobile';
}) {
  const isMobile = variant === 'mobile';
  const uid = isMobile ? 'ftr-mob' : 'ftr-desk';

  return (
    <svg
      viewBox={isMobile ? '0 0 420 560' : '0 0 1200 350'}
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      aria-hidden="true"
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
          {isMobile ? (
            /* Mobile sculpted top-right S-curve step */
            <path d="M 28,0 L 236,0 C 262,0 274,14 286,32 C 298,48 312,56 340,56 L 392,56 C 408,56 420,70 420,86 L 420,530 C 420,546 406,560 388,560 L 30,560 C 14,560 0,546 0,530 L 0,30 C 0,14 12,0 28,0 Z" />
          ) : (
            /* Desktop sculpted top-right S-curve step */
            <path d="M 38,0 L 714,0 C 750,0 768,16 784,42 C 798,66 816,78 852,78 L 1160,78 C 1184,78 1200,96 1200,120 L 1200,312 C 1200,334 1182,350 1160,350 L 38,350 C 16,350 0,334 0,312 L 0,38 C 0,16 16,0 38,0 Z" />
          )}
        </clipPath>
      </defs>

      <g clipPath={`url(#${uid}-clip)`}>
        <rect
          width={isMobile ? 420 : 1200}
          height={isMobile ? 560 : 350}
          fill={`url(#${uid}-grad)`}
        />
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
    </svg>
  );
}
