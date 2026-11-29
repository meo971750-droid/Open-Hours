import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { config } from '../../config';
import { portfolioConfig, type PortfolioMenuItem } from '../../config/portfolio';
import { LogoMark } from '../../components/Logo';
import FloatingQuestionPill from '../../components/FloatingQuestionPill';
import BackToTop from '../../components/BackToTop';
import {
  ExperienceCard,
  HowIWorkCard,
  LocationCard,
  ServicesFanCard,
  VideoTestimonialCard,
} from './BentoVisuals';
import { ServiceIllustrationPanel } from './ServiceIllustrations';
import { MobileSocialMarquee, SideSocialTracks } from './SideSocialTracks';
import { BusinessCardsSection } from './components/BusinessCards';
import { PortfolioFooter } from './components/PortfolioFooter';
import { applyPortfolioSeo, cleanupPortfolioSeo } from './PortfolioSeo';
import {
  attachGridSpotlightAndTilt,
  attachMagneticButton,
  attachScrollProgress,
  observeBelowFoldReveals,
} from './portfolioMotion';
import './portfolio.css';

function renderMaskedWords(
  text: string,
  baseDelayMs: number,
  stepMs = 40,
  maxDelayMs = 360
) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  return words.map((word, idx) => {
    const delay = Math.min(maxDelayMs, baseDelayMs + idx * stepMs);
    return (
      <React.Fragment key={`${word}-${idx}`}>
        {idx > 0 && ' '}
        <span className="zp-word-clip">
          <span
            className="zp-word"
            style={{ '--zp-word-delay': `${delay}ms` } as React.CSSProperties}
          >
            {word}
          </span>
        </span>
      </React.Fragment>
    );
  });
}

export default function PortfolioPage() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  // Set portfolio <head> and JSON-LD synchronously before first paint
  applyPortfolioSeo();

  const mainRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const primaryBtnRef = useRef<HTMLAnchorElement>(null);
  const secondaryBtnRef = useRef<HTMLAnchorElement>(null);
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuItemRef = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    applyPortfolioSeo();
    const cleanupReveals = observeBelowFoldReveals(mainRef.current);
    return () => {
      cleanupReveals();
      cleanupPortfolioSeo();
    };
  }, []);

  useEffect(() => {
    const cleanScroll = attachScrollProgress(progressBarRef.current);
    const cleanGrid = attachGridSpotlightAndTilt(mainRef.current);
    const cleanPrimary = attachMagneticButton(primaryBtnRef.current, 5);
    const cleanSecondary = attachMagneticButton(secondaryBtnRef.current, 5);

    if (window.location.hash) {
      const hashTarget = document.getElementById(window.location.hash.replace(/^#/, ''));
      if (hashTarget) {
        const hiddenNodes = hashTarget.querySelectorAll<HTMLElement>('[data-zp-hidden]');
        hiddenNodes.forEach((n) => {
          n.removeAttribute('data-zp-hidden');
          n.setAttribute('data-zp-entered', 'true');
        });
      }
    }

    return () => {
      cleanScroll();
      cleanGrid();
      cleanPrimary();
      cleanSecondary();
    };
  }, []);

  const scrollToHash = useCallback((hash: string) => {
    const id = hash.replace(/^#/, '');
    const el = document.getElementById(id);
    if (!el) return;

    if (el.hasAttribute('data-zp-reveal')) {
      el.removeAttribute('data-zp-hidden');
      el.setAttribute('data-zp-entered', 'true');
    }
    el.querySelectorAll<HTMLElement>('[data-zp-hidden]').forEach((node) => {
      node.removeAttribute('data-zp-hidden');
      node.setAttribute('data-zp-entered', 'true');
    });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, []);

  const navigateHome = useCallback(
    (hash?: string) => {
      navigate('/');
      if (!hash) {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
      const id = hash.replace(/^#/, '');
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }, 240);
    },
    [navigate]
  );

  const handleMenuNavigation = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, item: PortfolioMenuItem) => {
      e.preventDefault();
      setMenuOpen(false);

      if (item.kind === 'route') {
        navigateHome();
        return;
      }

      if (item.kind === 'home-hash') {
        navigateHome('#reviews');
        return;
      }

      scrollToHash(item.href);
    },
    [navigateHome, scrollToHash]
  );

  useEffect(() => {
    if (!menuOpen) return;

    const focusTimer = window.setTimeout(() => {
      firstMenuItemRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        window.requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [menuOpen]);

  const email = (config.email || '').trim();
  const bookingUrl = (config.bookingUrl || '').trim();
  const { identity, hero, person, ctas, menuLinks, services, story } = portfolioConfig;
  const founderPhoto = (identity.photo || config.founderPhoto || '').trim();
  const showAvatar = Boolean(founderPhoto && !avatarFailed);
  const availabilityText = (hero.availability || person.availability || '').trim();
  const hasAvailability = Boolean(availabilityText);

  const mailtoConnectHref = email
    ? `mailto:${email}?subject=${encodeURIComponent('Hello from your portfolio page')}`
    : '';

  return (
    <div className="zp-page">
      {/* Top 2px green scroll progress indicator */}
      <div aria-hidden="true" className="zp-scroll-progress">
        <div ref={progressBarRef} className="zp-scroll-progress-bar" />
      </div>

      {/* Decorative static 3% page grain + 6% hero radial mint tint */}
      <div aria-hidden="true" className="zp-page-grain" />
      <div aria-hidden="true" className="zp-hero-tint" />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[#0F4A3E] focus:text-white focus:text-[13px] focus:font-semibold focus:shadow-lg"
      >
        Skip to content
      </a>

      {/* Fixed desktop curved side social icon tracks (1280px and up) */}
      <SideSocialTracks />

      <div className="zp-shell">
        {/* Header: Left Open Hours LogoMark + 8px + email; Right 44px Menu button + Popover */}
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-[8px] min-w-0">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateHome();
              }}
              aria-label="Open Hours home"
              className="zp-pressable inline-flex items-center shrink-0 rounded-[12px]"
            >
              <LogoMark size={34} />
            </a>

            {email && (
              <a
                href={`mailto:${email}`}
                className="zp-link-sweep text-[14px] font-medium text-[#0B1B22] truncate rounded-xs"
              >
                {email}
              </a>
            )}
          </div>

          <div ref={menuContainerRef} className="relative shrink-0">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="zp-nav-popover"
              aria-haspopup="menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="zp-pill-elevated zp-pressable w-[44px] h-[44px] rounded-full bg-white border border-[rgba(11,27,34,0.1)] hover:border-[rgba(11,27,34,0.18)] flex items-center justify-center cursor-pointer"
            >
              <span className="flex flex-col items-end justify-center gap-[5px] w-4" aria-hidden="true">
                <span className="block w-4 h-[1.75px] rounded-full bg-[#0B1B22]" />
                <span className="block w-3 h-[1.75px] rounded-full bg-[#0B1B22]" />
              </span>
            </button>

            {menuOpen && (
              <nav
                id="zp-nav-popover"
                role="menu"
                aria-label="Portfolio navigation"
                className="absolute right-0 mt-2.5 w-[210px] rounded-[20px] bg-white border border-[rgba(11,27,34,0.08)] shadow-[0_18px_40px_-12px_rgba(11,27,34,0.18),inset_0_1px_0_rgba(255,255,255,0.95)] p-2 z-50"
              >
                {menuLinks.map((item, idx) => (
                  <a
                    key={item.label}
                    ref={idx === 0 ? firstMenuItemRef : undefined}
                    role="menuitem"
                    href={item.href}
                    onClick={(e) => handleMenuNavigation(e, item)}
                    className="zp-pressable block px-3.5 py-2.5 rounded-[12px] text-[14px] font-medium text-[#0B1B22] hover:bg-[#F3F5F3] hover:text-[#14624F]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            )}
          </div>
        </header>

        <main ref={mainRef} id="main" tabIndex={-1} className="outline-none">
          {/* Hero */}
          <section aria-label="Introduction" className="mt-12 sm:mt-16">
            <h1 className="font-heading text-[clamp(28px,3.8vw,42px)] font-semibold leading-[1.18] tracking-[-0.03em] text-[#0B1B22]">
              <span className="block">
                {renderMaskedWords(hero.greeting, 0)}
                <span className="zp-word-clip py-1 -my-1">
                  <span
                    className="zp-word"
                    style={{ '--zp-word-delay': '80ms' } as React.CSSProperties}
                  >
                    <span className="zp-avatar-chip">
                      {showAvatar ? (
                        <img
                          src={founderPhoto}
                          alt={identity.photoAlt}
                          width={identity.photoWidth}
                          height={identity.photoHeight}
                          decoding="async"
                          onError={() => setAvatarFailed(true)}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <span className="text-[0.46em] font-bold text-white leading-none select-none">
                          {person.initials}
                        </span>
                      )}
                    </span>
                  </span>
                </span>
                {renderMaskedWords(`${identity.fullName}!`, 120)}
              </span>

              <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-[12px]">
                <span>
                  <span className="text-[#0B1B22]/30">
                    {renderMaskedWords(hero.rolePrefix, 120)}
                  </span>{' '}
                  <span className="text-[#14624F]">
                    {renderMaskedWords(identity.headline, 200)}
                  </span>
                </span>
                {hasAvailability && (
                  <span className="zp-pill-elevated inline-flex items-center gap-2 rounded-full bg-white border border-[rgba(11,27,34,0.1)] px-3.5 py-1.5 text-[13px] font-medium leading-none text-[#0B1B22] tracking-normal shrink-0">
                    <span className="zp-status-dot" aria-hidden="true" />
                    <span>{availabilityText}</span>
                  </span>
                )}
              </span>
            </h1>

            <p className="mt-6 text-[17px] sm:text-[18px] leading-[1.58] text-[#475754] max-w-[680px]">
              {identity.shortBio}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                ref={primaryBtnRef}
                data-zp-magnetic="true"
                href={ctas.primaryHref}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash(ctas.primaryHref);
                }}
                className="zp-magnetic-btn zp-pressable h-[52px] px-7 rounded-full bg-[#0B1B22] hover:bg-[#143340] text-white text-[15px] font-semibold inline-flex items-center justify-center shadow-[0_1px_2px_rgba(11,27,34,0.2),0_12px_26px_-8px_rgba(11,27,34,0.34),inset_0_1px_0_rgba(255,255,255,0.18)]"
              >
                {ctas.primaryLabel}
              </a>

              <a
                ref={secondaryBtnRef}
                data-zp-magnetic="true"
                href={ctas.secondaryHref}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash(ctas.secondaryHref);
                }}
                className="zp-magnetic-btn zp-pill-elevated zp-pressable h-[52px] px-7 rounded-full bg-white hover:bg-[#FAFBF9] text-[#0B1B22] border border-[rgba(11,27,34,0.14)] text-[15px] font-semibold inline-flex items-center justify-center"
              >
                {ctas.secondaryLabel}
              </a>
            </div>
          </section>

          {/* Two Business Cards */}
          <BusinessCardsSection onNavigateHome={() => navigateHome()} />

          {/* First Bento Grid */}
          <section
            aria-labelledby="zp-overview-heading"
            className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <h2 id="zp-overview-heading" className="sr-only">
              Founder overview
            </h2>
            <ExperienceCard onScrollToHash={scrollToHash} />
            <ServicesFanCard onScrollToHash={scrollToHash} />
            <VideoTestimonialCard onGoToReviews={() => navigateHome('#reviews')} />
            <LocationCard />
            <HowIWorkCard />
          </section>

          {/* 1. SERVICES SECTION (id="services") */}
          <section
            id="services"
            aria-labelledby="zp-services-heading"
            className="mt-24 sm:mt-28 scroll-mt-10"
          >
            <div>
              <h2
                id="zp-services-heading"
                className="zp-h2 font-heading font-bold text-[#0B1B22]"
              >
                <span className="text-[#0B1B22]/40">What </span>I do
              </h2>
              <p className="mt-3 text-[17px] sm:text-[18px] leading-[1.55] text-[#475754] max-w-[660px]">
                Six ways I help a business get found, get contacted and get organised.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map((service, idx) => (
                <article
                  key={service.id}
                  data-zp-reveal="true"
                  style={{ '--zp-enter-idx': idx } as React.CSSProperties}
                  className="zp-service-card zp-spotlight-card zp-inner-top-highlight overflow-hidden flex flex-col"
                >
                  <ServiceIllustrationPanel id={service.id} />

                  <div className="relative z-1 p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <h3 className="font-heading text-[22px] font-bold leading-[1.2] text-[#0B1B22]">
                          {service.title}
                        </h3>
                        {service.expansion && (
                          <span className="text-[14px] font-medium text-[#475754] leading-snug">
                            {service.expansion}
                          </span>
                        )}
                      </div>

                      <p className="mt-2.5 text-[16px] leading-[1.55] text-[#475754]">
                        {service.description}
                      </p>
                    </div>

                    {service.note && (
                      <p className="mt-3 pt-2.5 border-t border-[rgba(11,27,34,0.06)] text-[12px] text-[#475754] leading-snug">
                        {service.note}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 2. MY STORY SECTION (id="story") */}
          <section
            id="story"
            aria-labelledby="zp-story-heading"
            className="mt-24 sm:mt-28 scroll-mt-10"
          >
            <h2
              id="zp-story-heading"
              className="zp-h2 font-heading font-bold text-[#0B1B22]"
            >
              My story
            </h2>

            <div
              data-zp-reveal="true"
              style={{ '--zp-enter-idx': 0 } as React.CSSProperties}
              className="zp-surface-card zp-spotlight-card mt-8 p-6 sm:p-10"
            >
              <p className="relative z-1 text-[17px] sm:text-[18px] leading-[1.58] text-[#0B1B22] font-medium max-w-[680px]">
                {story.intro}
              </p>

              <div className="relative z-1 mt-9 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                {/* Left Column: Vertical Timeline */}
                <div className="relative pl-6 space-y-7">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[4.5px] top-2 bottom-2 w-[1.5px] bg-[#0B1B22]/15"
                  />

                  {story.timeline.map((item) => (
                    <div key={item.year} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-6 top-1.5 w-2.5 h-2.5 rounded-full bg-[#0B1B22]"
                      />
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span className="zp-tabular font-heading text-[20px] font-bold text-[#0B1B22] leading-none">
                          {item.year}
                        </span>
                        <span className="text-[13px] font-semibold text-[#14624F] tracking-tight">
                          {item.title}
                        </span>
                      </div>
                      <p className="mt-2 text-[15.5px] leading-[1.6] text-[#475754]">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Right Column: What I got wrong, What I learned, Today, Closing & Links */}
                <div className="space-y-7">
                  <div>
                    <h3 className="font-heading text-[18px] font-bold text-[#0B1B22]">
                      What I got wrong
                    </h3>
                    <div className="mt-2.5 space-y-2.5 text-[15.5px] leading-[1.6] text-[#475754]">
                      {story.whatIGotWrong.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-heading text-[18px] font-bold text-[#0B1B22]">
                      What I learned
                    </h3>
                    <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#475754]">
                      {story.whatILearned}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-heading text-[18px] font-bold text-[#0B1B22]">
                      Today
                    </h3>
                    <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#475754]">
                      {story.today}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[rgba(11,27,34,0.08)]">
                    <p className="text-[15.5px] font-medium leading-[1.58] text-[#0B1B22]">
                      {story.closing}
                    </p>

                    {(story.links.openHoursUrl || story.links.appsianUrl) && (
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        {story.links.openHoursUrl && (
                          <a
                            href={story.links.openHoursUrl}
                            onClick={(e) => {
                              e.preventDefault();
                              navigateHome();
                            }}
                            className="zp-pressable inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#0B1B22] hover:bg-[#14624F] text-white text-[13.5px] font-semibold shadow-[0_1px_2px_rgba(11,27,34,0.16),inset_0_1px_0_rgba(255,255,255,0.16)]"
                          >
                            <span>Open Hours</span>
                          </a>
                        )}

                        {story.links.appsianUrl && (
                          <a
                            href={story.links.appsianUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="zp-pill-elevated zp-pressable inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#F5F6F4] hover:bg-[#E7ECE8] border border-[rgba(11,27,34,0.1)] text-[#0B1B22] text-[13.5px] font-semibold"
                          >
                            <span>{story.links.appsianLabel}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#14624F]" strokeWidth={1.9} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. CONNECT SECTION (id="connect") */}
          <section
            id="connect"
            aria-labelledby="zp-connect-heading"
            className="mt-24 sm:mt-28 scroll-mt-10"
          >
            <div
              data-zp-reveal="true"
              style={{ '--zp-enter-idx': 0 } as React.CSSProperties}
              className="zp-surface-card zp-spotlight-card p-6 sm:p-10"
            >
              <div className="relative z-1">
                <h2
                  id="zp-connect-heading"
                  className="zp-h2 font-heading font-bold text-[#0B1B22]"
                >
                  Let&rsquo;s connect
                </h2>
                <p className="mt-3 text-[17px] sm:text-[18px] leading-[1.55] text-[#475754] max-w-[560px]">
                  Tell me about your business and I will reply in writing.
                </p>

                {(bookingUrl || mailtoConnectHref) && (
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {bookingUrl && (
                      <a
                        href={bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="zp-pressable h-[52px] px-7 rounded-full bg-[#14624F] hover:bg-[#0F4A3E] text-white text-[15px] font-semibold inline-flex items-center justify-center shadow-[0_1px_2px_rgba(11,27,34,0.16),0_10px_24px_-8px_rgba(20,98,79,0.4),inset_0_1px_0_rgba(255,255,255,0.2)] hover:-translate-y-0.5"
                      >
                        Book a call
                      </a>
                    )}

                    {mailtoConnectHref && (
                      <a
                        href={mailtoConnectHref}
                        className="zp-pressable h-[52px] px-7 rounded-full bg-[#0B1B22] hover:bg-[#143340] text-white text-[15px] font-semibold inline-flex items-center justify-center shadow-[0_1px_2px_rgba(11,27,34,0.2),0_10px_24px_-8px_rgba(11,27,34,0.34),inset_0_1px_0_rgba(255,255,255,0.18)] hover:-translate-y-0.5"
                      >
                        Email me
                      </a>
                    )}
                  </div>
                )}

                {/* Below 1280px: horizontal social marquee above the footer */}
                <MobileSocialMarquee />
              </div>
            </div>
          </section>
        </main>
      </div>

      <PortfolioFooter
        onScrollToHash={scrollToHash}
        onNavigateHome={navigateHome}
      />
      <FloatingQuestionPill />
      <BackToTop />
    </div>
  );
}
