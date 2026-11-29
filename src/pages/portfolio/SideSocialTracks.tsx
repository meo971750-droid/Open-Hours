import React, { useEffect, useMemo, useState } from 'react';
import { portfolioConfig, type PortfolioSocialItem } from '../../config/portfolio';

const MONOGRAM_TILES: Record<string, string> = {
  devto: 'DEV',
  hashnode: 'HN',
  producthunt: 'PH',
  quora: 'Q',
  slideshare: 'Ss',
  crunchbase: 'Cb',
  wellfound: 'Wf',
  'about-me': 'Am',
  gravatar: 'Gv',
};

export function SocialGlyph({
  id,
  variant = 'side',
}: {
  id: string;
  variant?: 'side' | 'inline' | 'footer';
}) {
  const monogram = MONOGRAM_TILES[id];
  if (monogram) {
    const tileClass =
      variant === 'side'
        ? 'w-9 h-9 rounded-[12px] border-[1.4px] text-[12px]'
        : variant === 'inline'
          ? 'w-8 h-8 rounded-[12px] border-[1.3px] text-[11px]'
          : 'w-5 h-5 rounded-[6px] border text-[8.5px]';

    return (
      <span
        aria-hidden="true"
        className={`${tileClass} border-current/30 flex items-center justify-center font-heading font-bold tracking-tight leading-none`}
      >
        {monogram}
      </span>
    );
  }

  const iconClass =
    variant === 'side'
      ? 'w-[28px] h-[28px]'
      : variant === 'inline'
        ? 'w-[24px] h-[24px]'
        : 'w-4 h-4';

  const compactIconClass =
    variant === 'side'
      ? 'w-[24px] h-[24px]'
      : variant === 'inline'
        ? 'w-[21px] h-[21px]'
        : 'w-3.5 h-3.5';

  switch (id) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
          <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18.34H5.67V9.76h2.67v8.58ZM7 8.59a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1Zm11.34 9.75h-2.66v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21v4.25h-2.66V9.76h2.56v1.17h.03c.36-.67 1.23-1.38 2.53-1.38 2.7 0 3.2 1.78 3.2 4.09v4.7Z" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.96c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
        </svg>
      );
    case 'behance':
      return (
        <span
          aria-hidden="true"
          className={`font-heading font-bold tracking-tight ${
            variant === 'side' ? 'text-[17px]' : variant === 'inline' ? 'text-[15px]' : 'text-[11px]'
          }`}
        >
          Bē
        </span>
      );
    case 'dribbble':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.95" className={iconClass} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 3.8C11.8 8 14.3 13 15.8 20.1" />
          <path d="M3.2 10.5c5.5.1 10.7-.9 15.7-3.4" />
          <path d="M5.5 18.2c3.5-4.1 8.5-5.7 15.3-5" />
        </svg>
      );
    case 'codepen':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.95" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
          <line x1="12" y1="22" x2="12" y2="15.5" />
          <polyline points="22 8.5 12 15.5 2 8.5" />
          <polyline points="2 15.5 12 8.5 22 15.5" />
          <line x1="12" y1="2" x2="12" y2="8.5" />
        </svg>
      );
    case 'medium':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
          <ellipse cx="7.2" cy="12" rx="4.7" ry="5" />
          <ellipse cx="15.5" cy="12" rx="2.4" ry="4.6" />
          <ellipse cx="20.4" cy="12" rx="1.1" ry="4" />
        </svg>
      );
    case 'substack':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={compactIconClass} aria-hidden="true">
          <rect x="4" y="4" width="16" height="2.4" rx="0.6" />
          <rect x="4" y="8" width="16" height="2.4" rx="0.6" />
          <path d="M4 12h16v8.5l-8-4.2-8 4.2V12Z" />
        </svg>
      );
    case 'reddit':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.95" strokeLinecap="round" className={iconClass} aria-hidden="true">
          <ellipse cx="12" cy="14" rx="7.5" ry="5.2" />
          <circle cx="9.2" cy="13.5" r="0.95" fill="currentColor" />
          <circle cx="14.8" cy="13.5" r="0.95" fill="currentColor" />
          <path d="M9.5 16.3c1.5.9 3.5.9 5 0" />
          <path d="M12 8.8l1.6-4.1 3.3.7" />
          <circle cx="18" cy="5.6" r="1.15" fill="currentColor" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.19 28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.0" className={iconClass} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="3.8" />
          <circle cx="17" cy="7" r="0.95" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
          <path d="M13.5 21v-7.8h2.6l.4-3h-3V8.3c0-.9.2-1.5 1.5-1.5h1.6V4.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.6V21h3.3Z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={compactIconClass} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'pinterest':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.0" strokeLinecap="round" className={iconClass} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M9.6 19l1.8-7.4M10.4 13.8c-.4-1.8.4-4.1 2.4-4.1 1.7 0 2.6 1.2 2.4 2.8-.2 1.7-1.4 3-2.9 2.7-.7-.1-1.2-.6-1.4-1.2" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.0" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
          <path d="M14 4v10.2a3.6 3.6 0 1 1-2.8-3.5" />
          <path d="M14 4c.8 2.2 2.5 3.6 4.8 3.9" />
        </svg>
      );
    default:
      return (
        <span
          aria-hidden="true"
          className={`font-heading font-bold ${
            variant === 'side' ? 'text-[14px]' : variant === 'inline' ? 'text-[13px]' : 'text-[10px]'
          }`}
        >
          {id.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}

function SocialPillButton({
  item,
  side,
  isDuplicate = false,
  onFocusItem,
  onBlurItem,
}: {
  item: PortfolioSocialItem;
  side: 'left' | 'right' | 'inline';
  isDuplicate?: boolean;
  onFocusItem?: () => void;
  onBlurItem?: () => void;
}) {
  const hasUrl = Boolean(item.url && item.url.trim());
  const sizeClass = side === 'inline' ? 'w-14 h-14' : 'w-16 h-16';
  const sharedClass = `zp-social-node relative inline-flex items-center justify-center ${sizeClass} rounded-full bg-white text-[#0B1B22] border border-[rgba(11,27,34,0.1)]`;

  const tooltipClass =
    side === 'left'
      ? 'zp-social-tooltip left-[80px] top-1/2 -translate-y-1/2'
      : side === 'right'
        ? 'zp-social-tooltip right-[80px] top-1/2 -translate-y-1/2'
        : 'zp-social-tooltip left-1/2 -translate-x-1/2 -top-10';

  const glyphVariant = side === 'inline' ? 'inline' : 'side';

  const content = (
    <>
      <SocialGlyph id={item.id} variant={glyphVariant} />
      {!isDuplicate && (
        <span role="tooltip" className={tooltipClass}>
          {item.label}
        </span>
      )}
    </>
  );

  if (hasUrl) {
    return (
      <a
        href={item.url.trim()}
        target="_blank"
        rel="me noopener noreferrer"
        tabIndex={isDuplicate ? -1 : undefined}
        aria-label={isDuplicate ? undefined : `${item.label} (opens in a new tab)`}
        onFocus={onFocusItem}
        onBlur={onBlurItem}
        className={`${sharedClass} cursor-pointer`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-disabled="true"
      tabIndex={isDuplicate ? -1 : undefined}
      aria-label={isDuplicate ? undefined : item.label}
      title={isDuplicate ? undefined : item.label}
      onFocus={onFocusItem}
      onBlur={onBlurItem}
      className={`${sharedClass} cursor-default`}
    >
      {content}
    </button>
  );
}

export function useVisibleSocials() {
  return useMemo(() => {
    const sorted = [...portfolioConfig.socials].sort((a, b) => a.order - b.order);
    if (portfolioConfig.showSocialsWithoutLinks) return sorted;
    return sorted.filter((item) => Boolean(item.url && item.url.trim()));
  }, []);
}

export function SideSocialTracks() {
  const visibleSocials = useVisibleSocials();
  const [viewportHeight, setViewportHeight] = useState(() =>
    typeof window !== 'undefined' ? window.innerHeight : 900
  );
  const [reducedMotion, setReducedMotion] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  const [leftPaused, setLeftPaused] = useState(false);
  const [rightPaused, setRightPaused] = useState(false);
  const [leftHovered, setLeftHovered] = useState(false);
  const [rightHovered, setRightHovered] = useState(false);
  const [leftFocused, setLeftFocused] = useState(false);
  const [rightFocused, setRightFocused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMq);

    const onResize = () => setViewportHeight(window.innerHeight);
    window.addEventListener('resize', onResize, { passive: true });

    let observer: IntersectionObserver | null = null;
    const footerEl = document.getElementById('footer');
    if (footerEl && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          setFooterVisible(Boolean(entries[0]?.isIntersecting));
        },
        { threshold: 0.01, rootMargin: '84px 0px 0px 0px' }
      );
      observer.observe(footerEl);
    }

    return () => {
      mq.removeEventListener('change', onMq);
      window.removeEventListener('resize', onResize);
      observer?.disconnect();
    };
  }, []);

  if (visibleSocials.length === 0) return null;

  const mid = Math.ceil(visibleSocials.length / 2);
  const leftAll = visibleSocials.slice(0, mid);
  const rightAll = visibleSocials.slice(mid);

  const leftItems = reducedMotion ? leftAll.slice(0, 7) : leftAll;
  const rightItems = reducedMotion ? rightAll.slice(0, 7) : rightAll;

  const H = Math.max(480, viewportHeight);
  // Arc bows 48px toward center at mid viewport height.
  // Track width is 120px with outer offset 16px (left-4 / right-4).
  // Outer circle center x0 = 36px (leaving 4px hover margin inside container, total 16px from edge on 72px hover),
  // peak x = 36 + 48 = 84px -> Bezier Q control cx = 36 + 96 = 132.
  const targetSpacing = 104;
  const leftSpan = Math.max(H + 140, leftItems.length * targetSpacing);
  const rightSpan = Math.max(H + 140, rightItems.length * targetSpacing);
  const leftPad = Math.round((leftSpan - H) / 2);
  const rightPad = Math.round((rightSpan - H) / 2);

  // Constant slow speed: ~40s for one icon to cross viewport height H
  const leftDurationSec = Number(((40 * leftSpan) / H).toFixed(2));
  const rightDurationSec = Number(((40 * rightSpan) / H).toFixed(2));

  const leftPath = `path('M 36 ${-leftPad} Q 132 ${Math.round(H / 2)} 36 ${H + leftPad}')`;
  const rightPath = `path('M 84 ${H + rightPad} Q -12 ${Math.round(H / 2)} 84 ${-rightPad}')`;

  return (
    <div
      className={`hidden min-[1280px]:block transition-opacity duration-150 ${
        footerVisible ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* LEFT TRACK (top -> bottom) */}
      <nav
        aria-label="Social profiles (left)"
        onPointerEnter={() => setLeftHovered(true)}
        onPointerLeave={() => setLeftHovered(false)}
        className="zp-side-track fixed top-0 bottom-0 left-4 w-[120px] pointer-events-none z-25"
        style={
          {
            '--zp-left-path': leftPath,
            '--zp-orbit-duration': `${leftDurationSec}s`,
          } as React.CSSProperties
        }
      >
        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setLeftPaused((p) => !p)}
            aria-pressed={leftPaused}
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:pointer-events-auto focus:px-3.5 focus:py-2 focus:rounded-full focus:bg-[#0B1B22] focus:text-white focus:text-[12px] focus:font-semibold focus:shadow-lg cursor-pointer"
          >
            {leftPaused ? 'Play left social icons' : 'Pause left social icons'}
          </button>
        )}

        <ul className="relative w-full h-full list-none m-0 p-0">
          {leftItems.map((item, idx) => {
            if (reducedMotion) {
              const t = (idx + 1) / (leftItems.length + 1);
              const arcX = Math.sin(t * Math.PI) * 48 + 4;
              const yPx = t * H;
              return (
                <li
                  key={item.id}
                  className="pointer-events-auto absolute left-0 -translate-y-1/2"
                  style={{ top: `${yPx}px`, transform: `translate3d(${arcX}px, -50%, 0)` }}
                >
                  <SocialPillButton
                    item={item}
                    side="left"
                    onFocusItem={() => setLeftFocused(true)}
                    onBlurItem={() => setLeftFocused(false)}
                  />
                </li>
              );
            }

            const delay = -((idx / Math.max(1, leftItems.length)) * leftDurationSec);
            return (
              <li
                key={item.id}
                className="zp-orbit-item zp-orbit-left pointer-events-auto"
                style={{
                  animationDelay: `${delay.toFixed(2)}s`,
                  animationPlayState:
                    leftPaused || leftHovered || leftFocused ? 'paused' : 'running',
                }}
              >
                <SocialPillButton
                  item={item}
                  side="left"
                  onFocusItem={() => setLeftFocused(true)}
                  onBlurItem={() => setLeftFocused(false)}
                />
              </li>
            );
          })}
        </ul>
      </nav>

      {/* RIGHT TRACK (bottom -> top) */}
      <nav
        aria-label="Social profiles (right)"
        onPointerEnter={() => setRightHovered(true)}
        onPointerLeave={() => setRightHovered(false)}
        className="zp-side-track fixed top-0 bottom-0 right-4 w-[120px] pointer-events-none z-25"
        style={
          {
            '--zp-right-path': rightPath,
            '--zp-orbit-duration': `${rightDurationSec}s`,
          } as React.CSSProperties
        }
      >
        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setRightPaused((p) => !p)}
            aria-pressed={rightPaused}
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-50 focus:pointer-events-auto focus:px-3.5 focus:py-2 focus:rounded-full focus:bg-[#0B1B22] focus:text-white focus:text-[12px] focus:font-semibold focus:shadow-lg cursor-pointer"
          >
            {rightPaused ? 'Play right social icons' : 'Pause right social icons'}
          </button>
        )}

        <ul className="relative w-full h-full list-none m-0 p-0">
          {rightItems.map((item, idx) => {
            if (reducedMotion) {
              const t = (idx + 1) / (rightItems.length + 1);
              const arcX = Math.sin(t * Math.PI) * 48 + 4;
              const yPx = t * H;
              return (
                <li
                  key={item.id}
                  className="pointer-events-auto absolute right-0 -translate-y-1/2"
                  style={{ top: `${yPx}px`, transform: `translate3d(${-arcX}px, -50%, 0)` }}
                >
                  <SocialPillButton
                    item={item}
                    side="right"
                    onFocusItem={() => setRightFocused(true)}
                    onBlurItem={() => setRightFocused(false)}
                  />
                </li>
              );
            }

            const delay = -((idx / Math.max(1, rightItems.length)) * rightDurationSec);
            return (
              <li
                key={item.id}
                className="zp-orbit-item zp-orbit-right pointer-events-auto"
                style={{
                  animationDelay: `${delay.toFixed(2)}s`,
                  animationPlayState:
                    rightPaused || rightHovered || rightFocused ? 'paused' : 'running',
                }}
              >
                <SocialPillButton
                  item={item}
                  side="right"
                  onFocusItem={() => setRightFocused(true)}
                  onBlurItem={() => setRightFocused(false)}
                />
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

export function MobileSocialMarquee() {
  const visibleSocials = useVisibleSocials();
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMq);
    return () => mq.removeEventListener('change', onMq);
  }, []);

  if (visibleSocials.length === 0) return null;

  return (
    <div className="min-[1280px]:hidden mt-10 pt-8 border-t border-[rgba(11,27,34,0.08)]">
      <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#475754] mb-4">
        Find me online
      </p>

      {reducedMotion ? (
        <nav aria-label="Social profiles" className="zp-scroll-area overflow-x-auto pb-2 no-scrollbar">
          <ul className="flex items-center gap-3.5 list-none p-0 m-0 w-max">
            {visibleSocials.map((item) => (
              <li key={item.id} className="shrink-0">
                <SocialPillButton item={item} side="inline" />
              </li>
            ))}
          </ul>
        </nav>
      ) : (
        <div
          className="zp-h-marquee-wrap overflow-hidden py-2"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0px, #000 28px, #000 calc(100% - 28px), transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0px, #000 28px, #000 calc(100% - 28px), transparent 100%)',
          }}
        >
          <div className="zp-h-marquee-track flex items-center w-max">
            <ul className="flex items-center gap-3.5 pr-3.5 list-none m-0 p-0 shrink-0">
              {visibleSocials.map((item) => (
                <li key={item.id} className="shrink-0">
                  <SocialPillButton item={item} side="inline" />
                </li>
              ))}
            </ul>
            <ul
              aria-hidden="true"
              className="flex items-center gap-3.5 pr-3.5 list-none m-0 p-0 shrink-0"
            >
              {visibleSocials.map((item) => (
                <li key={`${item.id}-dup`} className="shrink-0">
                  <SocialPillButton item={item} side="inline" isDuplicate />
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
