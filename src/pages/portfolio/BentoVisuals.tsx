import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Play, X } from 'lucide-react';
import { config } from '../../config';
import {
  portfolioConfig,
  type PortfolioServicePreview,
} from '../../config/portfolio';
import { buildModalPlayEmbedSrc, parseVideoEmbed } from '../../lib/videoEmbed';

interface ExperienceCardProps {
  onScrollToHash: (hash: string) => void;
}

export function ExperienceCard({ onScrollToHash }: ExperienceCardProps) {
  const items = portfolioConfig.experience;
  const set1Ref = useRef<HTMLDivElement>(null);
  const dupRef = useRef<HTMLDivElement>(null);
  const [durationSec, setDurationSec] = useState(18);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || items.length < 2) return;
    const el = set1Ref.current;
    if (!el) return;

    const update = () => {
      const h = el.offsetHeight;
      if (h > 0) {
        // ~14px/s slow steady upward loop
        setDurationSec(Math.max(10, Number((h / 14).toFixed(2))));
      }
    };

    update();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion, items.length]);

  useEffect(() => {
    const el = dupRef.current;
    if (el) el.setAttribute('inert', '');
  }, [reducedMotion, items.length]);

  const shouldScroll = !reducedMotion && items.length >= 2;

  return (
    <article
      style={{ '--zp-enter-idx': 0 } as React.CSSProperties}
      className="zp-bento-card zp-spotlight-card zp-enter-now flex flex-col justify-between md:h-[300px] overflow-hidden"
    >
      <span className="zp-card-pill">Experience</span>

      <div className="zp-timeline-viewport zp-scroll-area mt-8 flex-1 min-h-[168px]">
        <div
          className={shouldScroll ? 'zp-timeline-track' : 'flex flex-col'}
          style={
            shouldScroll
              ? ({ '--zp-exp-duration': `${durationSec}s` } as React.CSSProperties)
              : undefined
          }
        >
          <div ref={set1Ref} className="relative pl-4 flex flex-col gap-3.5 pb-3.5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[3.5px] top-1.5 bottom-0 w-[1.5px] bg-[#0B1B22]/15"
            />
            {items.map((item) => (
              <div key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-4 top-[5px] w-2 h-2 rounded-full bg-[#0B1B22]"
                />
                <p className="text-[14px] font-semibold leading-[1.3] text-[#0B1B22]">
                  {item.role}
                </p>
                <p className="text-[12px] leading-[1.35] text-[#475754] mt-0.5">
                  {item.meta}
                </p>
              </div>
            ))}
          </div>

          {shouldScroll && (
            <div
              ref={dupRef}
              aria-hidden="true"
              className="relative pl-4 flex flex-col gap-3.5 pb-3.5"
            >
              <span className="pointer-events-none absolute left-[3.5px] top-1.5 bottom-0 w-[1.5px] bg-[#0B1B22]/15" />
              {items.map((item) => (
                <div key={`${item.id}-dup`} className="relative">
                  <span className="absolute -left-4 top-[5px] w-2 h-2 rounded-full bg-[#0B1B22]" />
                  <p className="text-[14px] font-semibold leading-[1.3] text-[#0B1B22]">
                    {item.role}
                  </p>
                  <p className="text-[12px] leading-[1.35] text-[#475754] mt-0.5">
                    {item.meta}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="pt-2.5 flex items-center justify-between border-t border-[rgba(11,27,34,0.05)] bg-white relative z-10">
        <a
          href="#story"
          onClick={(e) => {
            e.preventDefault();
            onScrollToHash('#story');
          }}
          className="group inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#14624F] hover:text-[#0A3A30] rounded-xs"
        >
          <span className="zp-link-sweep">Read my story</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function ServiceMiniIllustration({ service }: { service: PortfolioServicePreview }) {
  const palette: Record<
    PortfolioServicePreview['tint'],
    { bg: string; fg: string; accent: string; sub: string }
  > = {
    emerald: {
      bg: 'linear-gradient(150deg, #0F4A3E 0%, #14624F 58%, #187D58 100%)',
      fg: '#FFFFFF',
      accent: '#A8EBD3',
      sub: 'rgba(255,255,255,0.16)',
    },
    teal: {
      bg: 'linear-gradient(150deg, #DDF4EA 0%, #B8E7D4 100%)',
      fg: '#0B1B22',
      accent: '#14624F',
      sub: 'rgba(11,27,34,0.08)',
    },
    ink: {
      bg: 'linear-gradient(150deg, #0B1B22 0%, #15313D 100%)',
      fg: '#FFFFFF',
      accent: '#6FD6B0',
      sub: 'rgba(255,255,255,0.14)',
    },
    mint: {
      bg: 'linear-gradient(150deg, #0F4A3E 0%, #187D58 100%)',
      fg: '#FFFFFF',
      accent: '#DDF4EA',
      sub: 'rgba(255,255,255,0.18)',
    },
    sand: {
      bg: 'linear-gradient(150deg, #FAF6F1 0%, #F1E4D5 100%)',
      fg: '#0B1B22',
      accent: '#14624F',
      sub: 'rgba(11,27,34,0.08)',
    },
    sage: {
      bg: 'linear-gradient(150deg, #E8EFEA 0%, #D4E5DA 100%)',
      fg: '#0B1B22',
      accent: '#0F4A3E',
      sub: 'rgba(11,27,34,0.09)',
    },
  };

  const c = palette[service.tint];

  return (
    <div
      className="w-full h-full rounded-[20px] p-2.5 flex flex-col justify-between select-none border border-[rgba(11,27,34,0.08)] shadow-[0_10px_24px_-8px_rgba(11,27,34,0.22)]"
      style={{ background: c.bg, color: c.fg }}
    >
      <div className="flex items-center justify-between">
        <span
          className="w-6 h-6 rounded-[12px] flex items-center justify-center"
          style={{ backgroundColor: c.sub }}
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className="w-3.5 h-3.5"
            aria-hidden="true"
          >
            {service.id === 'web-design' && (
              <>
                <rect x="2.5" y="3.5" width="15" height="13" rx="2.5" stroke={c.accent} strokeWidth="1.6" />
                <line x1="2.5" y1="7.5" x2="17.5" y2="7.5" stroke={c.accent} strokeWidth="1.4" />
                <rect x="5" y="10" width="6" height="3" rx="1" fill={c.accent} />
              </>
            )}
            {service.id === 'local-seo' && (
              <>
                <path
                  d="M10 17s5-4.3 5-8a5 5 0 1 0-10 0c0 3.7 5 8 5 8Z"
                  stroke={c.accent}
                  strokeWidth="1.6"
                />
                <circle cx="10" cy="9" r="1.8" fill={c.accent} />
              </>
            )}
            {service.id === 'aeo-geo' && (
              <>
                <circle cx="10" cy="10" r="6.5" stroke={c.accent} strokeWidth="1.5" />
                <path d="M10 5.5v9M5.5 10h9" stroke={c.accent} strokeWidth="1.5" strokeLinecap="round" />
              </>
            )}
            {service.id === 'ai-automation' && (
              <>
                <rect x="4" y="4" width="4.5" height="4.5" rx="1.2" fill={c.accent} />
                <rect x="11.5" y="11.5" width="4.5" height="4.5" rx="1.2" fill={c.accent} />
                <path d="M8.5 6.2H12a2 2 0 0 1 2 2v3.3" stroke={c.accent} strokeWidth="1.5" strokeLinecap="round" />
              </>
            )}
            {service.id === 'lead-capture' && (
              <>
                <path
                  d="M4 5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v6A1.5 1.5 0 0 1 14.5 13H8l-4 3v-10.5Z"
                  stroke={c.accent}
                  strokeWidth="1.6"
                />
              </>
            )}
            {service.id === 'care-speed' && (
              <path
                d="M11 2.5 5 11h4.5l-.5 6.5L15 9h-4.5l.5-6.5Z"
                stroke={c.accent}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            )}
          </svg>
        </span>
        <span
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: c.accent }}
        />
      </div>

      <div className="space-y-1">
        <div
          className="h-1.5 w-8 rounded-full opacity-55"
          style={{ backgroundColor: c.accent }}
        />
        <p className="font-heading text-[12px] font-bold leading-[1.18] tracking-[-0.015em]">
          {service.shortLabel}
        </p>
      </div>
    </div>
  );
}

interface ServicesFanCardProps {
  onScrollToHash: (hash: string) => void;
}

export function ServicesFanCard({ onScrollToHash }: ServicesFanCardProps) {
  const services = portfolioConfig.servicesPreview;
  const [frontIndex, setFrontIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || hovered || services.length <= 1) return;
    const timer = window.setInterval(() => {
      setFrontIndex((prev) => (prev + 1) % services.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [reducedMotion, hovered, services.length]);

  const total = services.length;

  return (
    <article
      style={{ '--zp-enter-idx': 1 } as React.CSSProperties}
      className="zp-bento-card zp-spotlight-card zp-enter-now flex flex-col justify-between md:h-[300px] overflow-hidden"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <span className="zp-card-pill">My services</span>

      <div className="relative mt-9 flex-1 min-h-[148px] flex items-center justify-center scale-[0.9] min-[400px]:scale-100 md:scale-[0.86] lg:scale-100">
        {services.map((service, idx) => {
          const offset = (idx - frontIndex + total) % total;
          const isFront = offset === 0;
          const isRight = offset === 1;
          const isLeft = offset === total - 1;

          let transform = 'translate3d(-50%, -44%, 0) scale(0.84)';
          let opacity = 0;
          let zIndex = 0;

          if (isFront) {
            transform = 'translate3d(-50%, -50%, 0) scale(1)';
            opacity = 1;
            zIndex = 3;
          } else if (isLeft) {
            transform = 'translate3d(calc(-50% - 56px), calc(-50% + 6px), 0) rotate(-8deg) scale(0.9)';
            opacity = 0.96;
            zIndex = 2;
          } else if (isRight) {
            transform = 'translate3d(calc(-50% + 56px), calc(-50% + 6px), 0) rotate(8deg) scale(0.9)';
            opacity = 0.96;
            zIndex = 1;
          }

          return (
            <div
              key={service.id}
              aria-hidden={!isFront}
              className="zp-fan-card"
              style={{
                transform,
                opacity,
                zIndex,
                pointerEvents: isFront ? 'auto' : 'none',
              }}
            >
              <ServiceMiniIllustration service={service} />
            </div>
          );
        })}
      </div>

      <div className="pt-2 text-center relative z-10">
        <p className="text-[14px] font-bold text-[#0B1B22] leading-[1.25]">
          Services I offer
        </p>
        <a
          href="#services"
          onClick={(e) => {
            e.preventDefault();
            onScrollToHash('#services');
          }}
          className="group mt-0.5 inline-flex items-center justify-center gap-1 text-[12.5px] font-medium text-[#475754] hover:text-[#14624F] transition-colors duration-150 rounded-xs"
        >
          <span className="zp-link-sweep">See all services</span>
          <ArrowRight
            className="w-3.5 h-3.5 text-[#14624F]"
            strokeWidth={1.85}
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}

interface PortfolioVideoModalProps {
  reviewerName: string;
  embedSrc: string | null;
  onClose: () => void;
}

function PortfolioVideoModal({
  reviewerName,
  embedSrc,
  onClose,
}: PortfolioVideoModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), iframe, a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[140] flex items-center justify-center p-3 sm:p-6 bg-[#0B1B22]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Video testimonial from ${reviewerName}`}
        className="relative w-[min(1000px,94vw)] rounded-[20px] overflow-hidden bg-[#050E0D] border border-white/15 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 bg-[#081915] border-b border-white/10 text-white">
          <span className="font-heading text-[14px] sm:text-[15px] font-semibold truncate">
            {reviewerName} — Client video review
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close video dialog"
            className="zp-pressable w-9 h-9 rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.9} />
          </button>
        </div>

        <div className="relative w-full aspect-video bg-black">
          {embedSrc ? (
            <iframe
              title={`Client video testimonial from ${reviewerName}`}
              src={embedSrc}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white/80 text-sm px-6 text-center">
              Video preview unavailable.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface VideoTestimonialCardProps {
  onGoToReviews: () => void;
}

export function VideoTestimonialCard({ onGoToReviews }: VideoTestimonialCardProps) {
  const review = portfolioConfig.videoReview;
  const [posterSrc, setPosterSrc] = useState(review.posterUrl);
  const [modalOpen, setModalOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const parsedEmbed = useMemo(
    () => parseVideoEmbed(undefined, review.embedUrl),
    [review.embedUrl]
  );

  if (!review.enabled || !parsedEmbed.allowed || !parsedEmbed.embedSrc) {
    return null;
  }

  const modalEmbedSrc = modalOpen
    ? buildModalPlayEmbedSrc(parsedEmbed.embedSrc, parsedEmbed.hostKind, {
        muted: false,
        nocontrols: false,
      })
    : null;

  const handleClose = () => {
    setModalOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  return (
    <>
      <article
        data-zp-tilt="true"
        style={{ '--zp-enter-idx': 2 } as React.CSSProperties}
        className="zp-bento-card zp-spotlight-card zp-tilt-card zp-enter-now flex flex-col justify-between md:h-[300px] overflow-hidden"
      >
        <span className="zp-card-pill">What clients say</span>

        <div className="relative z-1 mt-8">
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setModalOpen(true)}
            aria-label={`Play video review from ${review.reviewerName}`}
            className="zp-pressable group relative w-full aspect-[16/10] rounded-[20px] overflow-hidden bg-[#0B1B22] border border-[rgba(11,27,34,0.08)] block cursor-pointer"
          >
            <img
              src={posterSrc}
              alt={`${review.reviewerName} video review thumbnail`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => {
                if (posterSrc !== review.fallbackPosterUrl) {
                  setPosterSrc(review.fallbackPosterUrl);
                }
              }}
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06251F]/55 via-black/15 to-transparent"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 m-auto w-12 h-12 rounded-full text-white flex items-center justify-center transition-transform duration-150 group-hover:scale-108 shadow-[0_8px_22px_rgba(6,37,31,0.45)]"
              style={{
                background:
                  'linear-gradient(135deg, #0F4A3E 0%, #14735A 65%, #1E9E6A 100%)',
              }}
            >
              <Play className="w-5 h-5 fill-white text-white ml-0.5" strokeWidth={1.5} />
            </span>
          </button>

          <div className="mt-2.5 flex items-baseline justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[14px] font-bold text-[#0B1B22] leading-[1.25] truncate">
                {review.reviewerName}
              </p>
              <p className="text-[12px] text-[#475754] leading-[1.3] truncate">
                {review.reviewerRole}
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-1 pt-2 flex items-center justify-between border-t border-[rgba(11,27,34,0.05)]">
          <a
            href="/#reviews"
            onClick={(e) => {
              e.preventDefault();
              onGoToReviews();
            }}
            className="group inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#475754] hover:text-[#14624F] transition-colors duration-150 rounded-xs"
          >
            <span className="zp-link-sweep">See all reviews</span>
            <ArrowRight
              className="w-3.5 h-3.5 text-[#14624F]"
              strokeWidth={1.85}
              aria-hidden="true"
            />
          </a>
        </div>
      </article>

      {modalOpen && (
        <PortfolioVideoModal
          reviewerName={review.reviewerName}
          embedSrc={modalEmbedSrc}
          onClose={handleClose}
        />
      )}
    </>
  );
}

export function LocationCard() {
  return (
    <article
      style={{ '--zp-enter-idx': 3 } as React.CSSProperties}
      className="zp-bento-card zp-spotlight-card zp-enter-now p-0 overflow-hidden md:h-[260px] flex flex-col justify-end min-h-[240px]"
    >
      <span className="zp-card-pill">{portfolioConfig.location.pillLabel}</span>

      {/* Abstract light-grey SVG street & river map (no real city, no pin) */}
      <svg
        viewBox="0 0 320 260"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
      >
        <rect width="320" height="260" fill="#F4F5F3" />
        {/* Parks / subtle green-grey blocks */}
        <path d="M18 32L74 18L92 66L36 82Z" fill="#EAEDE9" />
        <path d="M214 24L296 14L306 72L228 84Z" fill="#EAEDE9" />
        <path d="M196 122L284 108L298 156L208 172Z" fill="#ECEDE9" />

        {/* Secondary fine street grid */}
        <g stroke="#E1E4E0" strokeWidth="1">
          <path d="M-10 42L145 14" />
          <path d="M-10 68L155 34" />
          <path d="M-10 98L165 60" />
          <path d="M-10 128L135 92" />
          <path d="M-10 156L120 124" />
          <path d="M30 8L68 188" />
          <path d="M62 4L104 180" />
          <path d="M96 0L138 174" />
          <path d="M172 8L212 184" />
          <path d="M208 4L246 182" />
          <path d="M244 0L282 178" />
          <path d="M150 48L330 22" />
          <path d="M154 78L330 52" />
          <path d="M148 110L330 84" />
          <path d="M136 142L330 116" />
          <path d="M124 174L330 148" />
        </g>

        {/* Stylised river winding diagonally */}
        <path
          d="M-20 198C36 176 74 148 116 116C156 84 190 48 258 24C292 12 316 4 340 -4"
          stroke="#DCE3E0"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M-20 198C36 176 74 148 116 116C156 84 190 48 258 24C292 12 316 4 340 -4"
          stroke="#E5EBE8"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* Arterial roads */}
        <g stroke="#CFD5D1" strokeWidth="2.2" strokeLinecap="round">
          <path d="M-10 82L186 40L330 96" />
          <path d="M84 -10L142 195" />
          <path d="M192 -10L164 190" />
          <path d="M-8 144L174 102L330 62" />
        </g>
      </svg>

      {/* Bottom white fade mask over map */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[126px]"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.92) 48%, #FFFFFF 82%)',
        }}
      />

      <div className="relative z-10 px-5 pb-5 pt-10 text-center">
        <p className="text-[12px] font-semibold tracking-[0.3em] text-[#0B1B22] uppercase">
          {portfolioConfig.location.countryLabel}
        </p>
        <p className="text-[11px] leading-[1.35] text-[#475754] mt-1.5 max-w-[220px] mx-auto">
          {portfolioConfig.location.workingHoursLine}
        </p>
      </div>
    </article>
  );
}

export function HowIWorkCard() {
  const steps = config.process || [];
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  if (steps.length === 0) return null;

  const safeIdx = Math.min(activeIndex, steps.length - 1);
  const currentStep = steps[safeIdx];
  const stepNumber = String(safeIdx + 1).padStart(2, '0');

  const handleTabKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
      if (steps.length <= 1) return;
      let nextIdx: number | null = null;
      if (e.key === 'ArrowRight') {
        nextIdx = (idx + 1) % steps.length;
      } else if (e.key === 'ArrowLeft') {
        nextIdx = (idx - 1 + steps.length) % steps.length;
      } else if (e.key === 'Home') {
        nextIdx = 0;
      } else if (e.key === 'End') {
        nextIdx = steps.length - 1;
      }

      if (nextIdx !== null) {
        e.preventDefault();
        setActiveIndex(nextIdx);
        tabRefs.current[nextIdx]?.focus();
      }
    },
    [steps.length]
  );

  return (
    <article
      style={{ '--zp-enter-idx': 4 } as React.CSSProperties}
      className="zp-bento-card zp-spotlight-card zp-enter-now flex flex-col justify-between md:col-span-2 md:h-[260px]"
    >
      <span className="zp-card-pill">How I work</span>

      <div
        key={currentStep.id}
        id={`zp-step-panel-${currentStep.id}`}
        role="tabpanel"
        aria-labelledby={`zp-step-tab-${currentStep.id}`}
        className="zp-step-fade relative z-1 mt-10 sm:mt-11"
      >
        <h3 className="zp-tabular font-heading text-[18px] font-bold leading-[1.25] text-[#0B1B22]">
          {stepNumber} {currentStep.title}
        </h3>
        <p className="mt-2 text-[13.5px] leading-[1.52] text-[#475754] max-w-[500px] line-clamp-3">
          {currentStep.description}
        </p>
      </div>

      <div className="relative z-1 pt-4">
        <div
          role="tablist"
          aria-label="Process steps"
          className="zp-scroll-area w-full rounded-full bg-[#F7F7F6] border border-[rgba(11,27,34,0.06)] shadow-[0_2px_10px_rgba(11,27,34,0.04)] p-1 flex items-center gap-1 overflow-x-auto no-scrollbar"
        >
          {steps.map((step, idx) => {
            const isSelected = idx === safeIdx;
            const numLabel = `Step ${String(idx + 1).padStart(2, '0')}`;
            return (
              <button
                key={step.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`zp-step-tab-${step.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`zp-step-panel-${step.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`zp-pressable zp-tabular flex-1 min-w-[70px] h-[34px] px-3 rounded-full text-[12.5px] font-semibold leading-none inline-flex items-center justify-center whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#0B1B22] text-white shadow-xs'
                    : 'text-[#475754] hover:text-[#0B1B22]'
                }`}
              >
                {numLabel}
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}
