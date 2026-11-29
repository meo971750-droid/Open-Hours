import React, { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { config } from '../../../config';
import { portfolioConfig } from '../../../config/portfolio';
import { setConsent } from '../../../lib/consent';
import { SocialGlyph } from '../SideSocialTracks';

interface PortfolioFooterProps {
  onScrollToHash: (hash: string) => void;
  onNavigateHome: (hash?: string) => void;
}

export function PortfolioFooter({
  onScrollToHash,
  onNavigateHome,
}: PortfolioFooterProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  const { identity, person, businesses, services, story, socials } = portfolioConfig;
  const founderPhoto = (identity.photo || config.founderPhoto || '').trim();
  const showAvatar = Boolean(founderPhoto && !avatarFailed);
  const cleanEmail = (config.email || '').trim();
  const cleanBookingUrl = (config.bookingUrl || '').trim();
  const workingLine = (config.workingModelLine || '').trim();

  const appsianUrl =
    businesses.find((b) => b.id === 'appsian')?.url ||
    story.links.appsianUrl ||
    'https://www.appsianai.digital/';

  const activeFooterSocials = useMemo(
    () =>
      [...socials]
        .sort((a, b) => a.order - b.order)
        .filter((item) => Boolean(item.url && item.url.trim())),
    [socials]
  );

  const legalItems = [
    config.legalLinks?.terms?.trim()
      ? {
          label: 'Terms',
          type: 'terms' as const,
          href: config.legalLinks.terms.trim().startsWith('#')
            ? `/${config.legalLinks.terms.trim()}`
            : config.legalLinks.terms.trim(),
        }
      : null,
    config.legalLinks?.privacy?.trim()
      ? {
          label: 'Privacy Policy',
          type: 'privacy' as const,
          href: config.legalLinks.privacy.trim().startsWith('#')
            ? `/${config.legalLinks.privacy.trim()}`
            : config.legalLinks.privacy.trim(),
        }
      : null,
    config.legalLinks?.cookies?.trim()
      ? {
          label: 'Cookie settings',
          type: 'cookies' as const,
          href: config.legalLinks.cookies.trim().startsWith('#')
            ? `/${config.legalLinks.cookies.trim()}`
            : config.legalLinks.cookies.trim(),
        }
      : null,
  ].filter(Boolean) as Array<{
    label: string;
    type: 'terms' | 'privacy' | 'cookies';
    href: string;
  }>;

  const businessItems = [
    {
      id: 'open-hours',
      label: 'Open Hours',
      note: 'Websites for trade businesses',
      href: '/',
      external: false,
    },
    {
      id: 'appsian',
      label: 'Appsian',
      note: 'AI voice agents for local businesses',
      href: appsianUrl,
      external: true,
    },
  ].filter((item) => Boolean(item.label && item.href));

  const handleLegalClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    type: 'terms' | 'privacy' | 'cookies'
  ) => {
    e.preventDefault();
    if (type === 'cookies') {
      setConsent({ decided: false });
    }
    onNavigateHome();
  };

  return (
    <footer
      id="footer"
      className="zp-footer-dark relative z-[2] w-full bg-[#CDEBDD] px-3 sm:px-6 md:px-[40px] pb-20 sm:pb-8 md:pb-[40px] pt-[54px] sm:pt-[62px] md:pt-[76px] text-white overflow-x-clip"
    >
      {/* Faint Peach Lower-Corner Ambient Glows on Soft Mint Outer Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 46% 52% at 0% 100%, rgba(244, 217, 198, 0.92) 0%, rgba(244, 217, 198, 0.35) 48%, transparent 78%), radial-gradient(ellipse 46% 52% at 100% 100%, rgba(244, 217, 198, 0.92) 0%, rgba(244, 217, 198, 0.35) 48%, transparent 78%)',
        }}
      />

      {/* Footer Card Wrapper */}
      <div className="relative z-10 w-full">
        {/* Top Overlapping White Pill Bar */}
        <div className="zp-pill-elevated absolute left-1/2 -translate-x-1/2 -top-[31px] sm:-top-[38px] z-30 w-[calc(100%-12px)] sm:w-[calc(100%-64px)] max-w-[1100px] h-[62px] sm:h-[76px] rounded-full bg-white px-3 sm:px-8 flex items-center justify-between gap-2 sm:gap-3 border border-white/80">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <span className="w-[26px] h-[26px] sm:w-[28px] sm:h-[28px] rounded-[8px] border border-[rgba(11,27,34,0.1)] bg-[#0F4A3E] overflow-hidden inline-flex items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(11,27,34,0.14)]">
              {showAvatar ? (
                <img
                  src={founderPhoto}
                  alt={identity.photoAlt}
                  width={28}
                  height={28}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <span className="text-[10px] font-bold text-white leading-none select-none">
                  {person.initials}
                </span>
              )}
            </span>
            <span className="font-heading text-[13px] min-[400px]:text-[15px] sm:text-[17px] font-bold tracking-[-0.02em] text-[#0B1B22] whitespace-nowrap truncate">
              {identity.fullName}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="zp-pressable inline-flex items-center justify-center gap-1.5 h-[36px] sm:h-[44px] px-2.5 min-[400px]:px-3.5 sm:px-5 rounded-full text-white text-[12px] min-[400px]:text-[13px] sm:text-[14px] font-semibold hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              style={{
                background: 'linear-gradient(135deg, #0F4A3E 0%, #14735A 65%, #1E9E6A 100%)',
                boxShadow: '0 8px 20px -6px rgba(15, 74, 62, 0.44)',
              }}
            >
              <span>Open Hours</span>
              <ArrowRight className="hidden min-[400px]:inline-block w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            </a>

            <a
              href={appsianUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Appsian (opens in a new tab)"
              className="zp-footer-appsian-btn zp-pressable inline-flex items-center justify-center gap-1.5 h-[36px] sm:h-[44px] px-2.5 min-[400px]:px-3.5 sm:px-5 rounded-full border border-[#0B1B22]/18 bg-white hover:bg-[#F3F5F3] text-[#0B1B22] text-[12px] min-[400px]:text-[13px] sm:text-[14px] font-semibold whitespace-nowrap shrink-0"
            >
              <span
                className="zp-footer-appsian-dot w-2 h-2 rounded-full shrink-0"
                aria-hidden="true"
              />
              <span>Appsian</span>
              <ExternalLink
                className="hidden min-[400px]:inline-block w-3.5 h-3.5 text-[#0B1B22]/75 shrink-0"
                strokeWidth={1.9}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Main Rounded Green Gradient Card */}
        <div
          className="relative w-full rounded-[36px] md:rounded-[56px] overflow-hidden shadow-[0_26px_64px_-22px_rgba(6,37,31,0.34)]"
          style={{
            background:
              'linear-gradient(180deg, #6FC9A8 0px, #2B8D6F 52px, #14735A 106px, #0D4B3B 54%, #06251F 100%)',
          }}
        >
          {/* 3% Fine Noise Grain Overlay */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.03]"
          >
            <filter id="zp-footer-grain">
              <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#zp-footer-grain)" />
          </svg>

          {/* Navigation Link Columns */}
          <div className="relative z-10 max-w-[1120px] mx-auto px-6 sm:px-10 pt-[122px] sm:pt-[128px]">
            <nav aria-label="Footer">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-7 gap-y-9">
                {/* Column 1: My businesses */}
                <div className="min-w-0">
                  <h2 className="font-heading text-[20px] font-bold text-white leading-tight mb-4">
                    My businesses
                  </h2>
                  <ul className="flex flex-col gap-y-3.5 list-none p-0 m-0">
                    {businessItems.map((biz) => (
                      <li key={biz.id}>
                        {biz.external ? (
                          <a
                            href={biz.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${biz.label} (opens in a new tab)`}
                            className="zp-footer-link text-[16px] leading-[21px] text-white/92 hover:text-white transition-colors duration-150 rounded-xs"
                          >
                            {biz.label}
                          </a>
                        ) : (
                          <a
                            href={biz.href}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigateHome();
                            }}
                            className="zp-footer-link text-[16px] leading-[21px] text-white/92 hover:text-white transition-colors duration-150 rounded-xs"
                          >
                            {biz.label}
                          </a>
                        )}
                        <span className="block text-[13px] leading-[1.4] text-white/88 mt-1">
                          {biz.note}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: What I do */}
                <div className="min-w-0">
                  <h2 className="font-heading text-[20px] font-bold text-white leading-tight mb-4">
                    What I do
                  </h2>
                  <ul className="flex flex-col gap-y-[7px] list-none p-0 m-0">
                    {services
                      .filter((service) => Boolean(service.title?.trim()))
                      .map((service) => (
                        <li key={service.id}>
                          <a
                            href="#services"
                            onClick={(e) => {
                              e.preventDefault();
                              onScrollToHash('#services');
                            }}
                            className="zp-footer-link text-[16px] leading-[21px] text-white/92 hover:text-white transition-colors duration-150 rounded-xs"
                          >
                            {service.title}
                          </a>
                        </li>
                      ))}
                  </ul>
                </div>

                {/* Column 3: Explore */}
                <div className="min-w-0">
                  <h2 className="font-heading text-[20px] font-bold text-white leading-tight mb-4">
                    Explore
                  </h2>
                  <ul className="flex flex-col gap-y-[7px] list-none p-0 m-0">
                    <li>
                      <a
                        href="#story"
                        onClick={(e) => {
                          e.preventDefault();
                          onScrollToHash('#story');
                        }}
                        className="zp-footer-link text-[16px] leading-[21px] text-white/92 hover:text-white transition-colors duration-150 rounded-xs"
                      >
                        My story
                      </a>
                    </li>
                    <li>
                      <a
                        href="/#reviews"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigateHome('#reviews');
                        }}
                        className="zp-footer-link text-[16px] leading-[21px] text-white/92 hover:text-white transition-colors duration-150 rounded-xs"
                      >
                        Client feedback
                      </a>
                    </li>
                    <li>
                      <a
                        href="#connect"
                        onClick={(e) => {
                          e.preventDefault();
                          onScrollToHash('#connect');
                        }}
                        className="zp-footer-link text-[16px] leading-[21px] text-white/92 hover:text-white transition-colors duration-150 rounded-xs"
                      >
                        Let&rsquo;s connect
                      </a>
                    </li>
                    <li>
                      <a
                        href="/"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigateHome();
                        }}
                        className="zp-footer-link text-[16px] leading-[21px] text-white/92 hover:text-white transition-colors duration-150 rounded-xs"
                      >
                        Home
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Column 4: Contact */}
                <div className="min-w-0">
                  <h2 className="font-heading text-[20px] font-bold text-white leading-tight mb-4">
                    Contact
                  </h2>
                  <ul className="flex flex-col gap-y-[9px] list-none p-0 m-0">
                    {cleanEmail && (
                      <li>
                        <a
                          href={`mailto:${cleanEmail}`}
                          className="zp-footer-link text-[16px] leading-[21px] text-white/92 hover:text-white transition-colors duration-150 break-all rounded-xs"
                        >
                          {cleanEmail}
                        </a>
                      </li>
                    )}

                    {cleanBookingUrl && (
                      <li>
                        <a
                          href={cleanBookingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="zp-footer-link text-[16px] leading-[21px] text-white/92 hover:text-white transition-colors duration-150 rounded-xs"
                        >
                          Book a call
                        </a>
                      </li>
                    )}

                    {workingLine && (
                      <li className="text-[14px] leading-[1.55] text-white/88 pt-1">
                        {workingLine}
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </nav>

            {/* Divider + Bottom Row */}
            <div className="mt-10 sm:mt-12 pt-0">
              <div className="h-px w-full bg-white/20" aria-hidden="true" />

              <div className="min-h-[60px] py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                {/* Left: Active Social Buttons Only (never disabled) + Legal Links */}
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-5">
                  {activeFooterSocials.length > 0 && (
                    <div className="flex items-center flex-wrap gap-2.5">
                      {activeFooterSocials.map((soc) => (
                        <a
                          key={soc.id}
                          href={soc.url.trim()}
                          target="_blank"
                          rel="me noopener noreferrer"
                          aria-label={`${soc.label} (opens in a new tab)`}
                          className="zp-pressable w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
                        >
                          <SocialGlyph id={soc.id} variant="footer" />
                        </a>
                      ))}
                    </div>
                  )}

                  {legalItems.length > 0 && (
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-white/90">
                      {legalItems.map((item) => (
                        <a
                          key={item.type}
                          href={item.href}
                          onClick={(e) => handleLegalClick(e, item.type)}
                          className="zp-footer-link hover:text-white transition-colors duration-150 rounded-xs"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: Email Pill + Copyright */}
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 lg:gap-6">
                  {cleanEmail && (
                    <a
                      href={`mailto:${cleanEmail}`}
                      className="zp-pressable inline-flex items-center gap-2 w-fit rounded-full bg-white/12 hover:bg-white/20 border border-white/25 px-4 py-1.5 text-[13px] font-medium text-white"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className="w-3.5 h-3.5 text-white shrink-0"
                      >
                        <rect
                          x="1.75"
                          y="3"
                          width="12.5"
                          height="10"
                          rx="2"
                          stroke="currentColor"
                          strokeWidth="1.4"
                        />
                        <path
                          d="M2.5 4.2L8 8.4L13.5 4.2"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{cleanEmail}</span>
                    </a>
                  )}

                  <p className="zp-tabular text-[13px] text-white/90 leading-relaxed">
                    &copy; 2026 {identity.fullName}. All rights reserved.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Giant Cropped Wordmark Inside Bottom Edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none w-full max-w-[1120px] mx-auto px-4 sm:px-8 pt-1 sm:pt-2 overflow-hidden flex justify-center"
          >
            <span
              className="font-bold tracking-[-0.045em] leading-[0.82] block text-transparent bg-clip-text translate-y-[34%]"
              style={{
                fontFamily: 'var(--font-heading)',
                whiteSpace: 'nowrap',
                textWrap: 'nowrap',
                fontSize: 'clamp(2.5rem, 10.6vw, 9.6rem)',
                backgroundImage:
                  'linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.08) 56%, rgba(255, 255, 255, 0.03) 100%)',
              }}
            >
              {identity.fullName}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
