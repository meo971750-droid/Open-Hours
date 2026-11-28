import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { config } from '../../config';
import { portfolioConfig, type PortfolioMenuItem } from '../../config/portfolio';
import { LogoMark } from '../../components/Logo';
import Footer from '../../sections/Footer';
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
import { applyPortfolioSeo, cleanupPortfolioSeo } from './PortfolioSeo';
import './portfolio.css';

export default function PortfolioPage() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  // Set portfolio <head> and JSON-LD synchronously before first paint
  applyPortfolioSeo();

  useLayoutEffect(() => {
    applyPortfolioSeo();
    return () => {
      cleanupPortfolioSeo();
    };
  }, []);

  const menuContainerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuItemRef = useRef<HTMLAnchorElement>(null);

  const scrollToHash = useCallback((hash: string) => {
    const id = hash.replace(/^#/, '');
    const el = document.getElementById(id);
    if (!el) return;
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
  const { identity, person, ctas, menuLinks, services, story } = portfolioConfig;
  const founderPhoto = (identity.photo || config.founderPhoto || '').trim();
  const showAvatar = Boolean(founderPhoto && !avatarFailed);
  const hasAvailability = Boolean(person.availability.trim());

  const mailtoConnectHref = email
    ? `mailto:${email}?subject=${encodeURIComponent('Hello from your portfolio page')}`
    : '';

  return (
    <div className="zp-page">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[#0F4A3E] focus:text-white focus:text-[13px] focus:font-semibold focus:shadow-lg"
      >
        Skip to content
      </a>

      {/* Fixed desktop curved side social icon tracks (1200px and up) */}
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
              className="inline-flex items-center shrink-0 rounded-[8px] focus-visible:outline-2 focus-visible:outline-[#14624F] focus-visible:outline-offset-4"
            >
              <LogoMark size={34} />
            </a>

            {email && (
              <a
                href={`mailto:${email}`}
                className="text-[14px] font-medium text-[#0B1B22] hover:underline underline-offset-4 truncate rounded-xs focus-visible:outline-2 focus-visible:outline-[#14624F] focus-visible:outline-offset-4"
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
              className="w-[44px] h-[44px] rounded-full bg-white border border-[rgba(11,27,34,0.1)] shadow-[0_2px_10px_rgba(11,27,34,0.06)] hover:shadow-[0_6px_16px_rgba(11,27,34,0.1)] flex items-center justify-center transition-shadow cursor-pointer focus-visible:outline-2 focus-visible:outline-[#14624F] focus-visible:outline-offset-2"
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
                className="absolute right-0 mt-2.5 w-[210px] rounded-[20px] bg-white border border-[rgba(11,27,34,0.08)] shadow-[0_18px_40px_-12px_rgba(11,27,34,0.18)] p-2 z-50"
              >
                {menuLinks.map((item, idx) => (
                  <a
                    key={item.label}
                    ref={idx === 0 ? firstMenuItemRef : undefined}
                    role="menuitem"
                    href={item.href}
                    onClick={(e) => handleMenuNavigation(e, item)}
                    className="block px-3.5 py-2.5 rounded-[12px] text-[14px] font-medium text-[#0B1B22] hover:bg-[#F3F5F3] hover:text-[#14624F] transition-colors focus-visible:outline-2 focus-visible:outline-[#14624F] focus-visible:outline-offset-[-2px]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            )}
          </div>
        </header>

        <main id="main" tabIndex={-1} className="outline-none">
          {/* Hero */}
          <section aria-label="Introduction" className="mt-12 sm:mt-16">
            <h1 className="font-heading text-[clamp(28px,3.8vw,42px)] font-semibold leading-[1.18] tracking-[-0.03em] text-[#0B1B22]">
              <span className="block">
                <span>Hi, I&rsquo;m</span>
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
                <span>{identity.fullName}!</span>
              </span>

              <span className="block">
                <span className="text-[#0B1B22]/30">{person.rolePrefix}</span>{' '}
                <span>{identity.headline}</span>
              </span>

              <span className="block">
                <span className="text-[#14624F]">{person.affiliation}</span>
                {hasAvailability && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[rgba(11,27,34,0.1)] px-3.5 py-1.5 text-[13px] font-medium leading-none text-[#0B1B22] shadow-[0_2px_10px_rgba(11,27,34,0.06)] align-middle ml-3 sm:ml-4 translate-y-[-2px] tracking-normal">
                    <span className="zp-status-dot" aria-hidden="true" />
                    <span>{person.availability}</span>
                  </span>
                )}
              </span>
            </h1>

            <p className="mt-6 text-[17px] sm:text-[18px] leading-[1.58] text-[#475754] max-w-[680px]">
              {identity.shortBio}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={ctas.primaryHref}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash(ctas.primaryHref);
                }}
                className="h-[52px] px-7 rounded-full bg-[#0B1B22] hover:bg-[#143340] text-white text-[15px] font-semibold inline-flex items-center justify-center shadow-[0_10px_24px_-8px_rgba(11,27,34,0.34)] transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#14624F] focus-visible:outline-offset-2"
              >
                {ctas.primaryLabel}
              </a>

              <a
                href={ctas.secondaryHref}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash(ctas.secondaryHref);
                }}
                className="h-[52px] px-7 rounded-full bg-white hover:bg-[#FAFBF9] text-[#0B1B22] border border-[rgba(11,27,34,0.14)] text-[15px] font-semibold inline-flex items-center justify-center shadow-[0_2px_8px_rgba(11,27,34,0.05)] transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#14624F] focus-visible:outline-offset-2"
              >
                {ctas.secondaryLabel}
              </a>
            </div>
          </section>

          {/* First Bento Grid */}
          <section
            aria-label="Founder overview"
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <ExperienceCard onScrollToHash={scrollToHash} />
            <ServicesFanCard onScrollToHash={scrollToHash} />
            <VideoTestimonialCard onGoToReviews={() => navigateHome('#reviews')} />
            <LocationCard />
            <HowIWorkCard />
          </section>

          {/* 1. SERVICES SECTION (id="services") */}
          <section id="services" aria-labelledby="zp-services-heading" className="mt-24 sm:mt-28 scroll-mt-12">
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
              {services.map((service) => (
                <article
                  key={service.id}
                  className="zp-service-card overflow-hidden flex flex-col"
                >
                  <ServiceIllustrationPanel id={service.id} />

                  <div className="p-6 flex-1 flex flex-col justify-between">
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
                      <p className="mt-3 pt-2.5 border-t border-[rgba(11,27,34,0.06)] text-[12px] text-[#475754]/90 leading-snug">
                        {service.note}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 2. MY STORY SECTION (id="story") */}
          <section id="story" aria-labelledby="zp-story-heading" className="mt-24 sm:mt-28 scroll-mt-12">
            <h2
              id="zp-story-heading"
              className="zp-h2 font-heading font-bold text-[#0B1B22]"
            >
              My story
            </h2>

            <div className="mt-8 rounded-[32px] bg-white border border-[rgba(11,27,34,0.08)] shadow-[0_8px_28px_-14px_rgba(11,27,34,0.1)] p-6 sm:p-10">
              <p className="text-[17px] sm:text-[18px] leading-[1.58] text-[#0B1B22] font-medium max-w-[680px]">
                {story.intro}
              </p>

              <div className="mt-9 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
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
                        <span className="font-heading text-[20px] font-bold text-[#0B1B22] tabular-nums leading-none">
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
                            className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#0B1B22] hover:bg-[#14624F] text-white text-[13.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#14624F] focus-visible:outline-offset-2"
                          >
                            <span>Open Hours</span>
                          </a>
                        )}

                        {story.links.appsianUrl && (
                          <a
                            href={story.links.appsianUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#F5F6F4] hover:bg-[#E7ECE8] border border-[rgba(11,27,34,0.1)] text-[#0B1B22] text-[13.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#14624F] focus-visible:outline-offset-2"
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
          <section id="connect" aria-labelledby="zp-connect-heading" className="mt-24 sm:mt-28 scroll-mt-12">
            <div className="rounded-[32px] bg-white border border-[rgba(11,27,34,0.08)] shadow-[0_8px_28px_-14px_rgba(11,27,34,0.1)] p-6 sm:p-10">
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
                      className="h-[52px] px-7 rounded-full bg-[#14624F] hover:bg-[#0F4A3E] text-white text-[15px] font-semibold inline-flex items-center justify-center shadow-[0_10px_24px_-8px_rgba(20,98,79,0.4)] transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#14624F] focus-visible:outline-offset-2"
                    >
                      Book a call
                    </a>
                  )}

                  {mailtoConnectHref && (
                    <a
                      href={mailtoConnectHref}
                      className="h-[52px] px-7 rounded-full bg-[#0B1B22] hover:bg-[#143340] text-white text-[15px] font-semibold inline-flex items-center justify-center shadow-[0_10px_24px_-8px_rgba(11,27,34,0.34)] transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#14624F] focus-visible:outline-offset-2"
                    >
                      Email me
                    </a>
                  )}
                </div>
              )}

              {/* Below 1200px: horizontal social marquee above the footer */}
              <MobileSocialMarquee />
            </div>
          </section>
        </main>
      </div>

      <Footer />
      <FloatingQuestionPill />
      <BackToTop />
    </div>
  );
}
