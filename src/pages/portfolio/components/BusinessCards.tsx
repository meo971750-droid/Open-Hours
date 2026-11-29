import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { LogoMark } from '../../../components/Logo';
import { portfolioConfig, type PortfolioBusinessItem } from '../../../config/portfolio';

interface BusinessCardsProps {
  onNavigateHome: () => void;
}

function BusinessLogoTile({ business }: { business: PortfolioBusinessItem }) {
  const [logoFailed, setLogoFailed] = useState(false);

  if (business.accent === 'green') {
    return (
      <div className="zp-biz-tile">
        <LogoMark size={60} variant="dark" />
      </div>
    );
  }

  const hasLogo = Boolean(business.logo && business.logo.trim() && !logoFailed);

  return (
    <div className="zp-biz-tile">
      {hasLogo ? (
        <img
          src={business.logo}
          alt={`${business.name} logo`}
          width={80}
          height={80}
          decoding="async"
          onError={() => setLogoFailed(true)}
          className="w-full h-full object-contain"
        />
      ) : (
        <span className="font-heading text-[13px] font-bold tracking-tight text-white select-none">
          {business.name}
        </span>
      )}
    </div>
  );
}

function BusinessCard({
  business,
  index,
  onNavigateHome,
}: {
  business: PortfolioBusinessItem;
  index: number;
  onNavigateHome: () => void;
}) {
  const isBlue = business.accent === 'blue';
  const bannerWordmark = isBlue ? business.name.toUpperCase() : business.name;
  const visitLabel = `Visit ${business.name}`;

  return (
    <article
      data-zp-tilt="true"
      style={{ '--zp-enter-idx': index } as React.CSSProperties}
      className={`zp-biz-card zp-spotlight-card zp-tilt-card zp-inner-top-highlight zp-enter-now group ${
        isBlue ? 'zp-biz-card--blue' : 'zp-biz-card--green'
      }`}
    >
      {/* Top gradient banner with dot grid, drifting glow, and cropped watermark */}
      <div
        className={`zp-biz-banner ${isBlue ? 'zp-biz-banner--blue' : 'zp-biz-banner--green'}`}
        aria-hidden="true"
      >
        <div className="zp-biz-dotgrid" />
        <div className={`zp-biz-glow ${isBlue ? 'zp-biz-glow--blue' : 'zp-biz-glow--green'}`} />
        <span className="zp-biz-wordmark font-heading">{bannerWordmark}</span>
      </div>

      {/* Overlapping 88px square logo tile (20px radius) */}
      <BusinessLogoTile business={business} />

      {/* Card body on white */}
      <div className="relative z-1 px-[28px] pb-[28px] pt-[16px] flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-heading text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0B1B22]">
            {business.name}
          </h3>

          <span
            className="zp-pill-elevated mt-2.5 inline-flex items-center rounded-full px-3 py-1.5 text-[13px] font-semibold leading-none border border-[rgba(11,27,34,0.06)]"
            style={{
              backgroundColor: 'var(--zp-card-pill-bg)',
              color: 'var(--zp-card-pill-fg)',
            }}
          >
            {business.roleLabel}
          </span>

          <p className="mt-3.5 text-[16px] leading-[1.55] text-[#475754]">
            {business.description}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[rgba(11,27,34,0.06)]">
          {business.external ? (
            <a
              href={business.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${visitLabel} (opens in a new tab)`}
              className="zp-biz-link inline-flex items-center gap-1.5 text-[15px] font-bold leading-none focus-visible:outline-none after:content-[''] after:absolute after:inset-0 after:z-10"
              style={{ color: 'var(--zp-card-accent)' }}
            >
              <span className="zp-link-sweep">{visitLabel}</span>
              <ArrowUpRight
                className="zp-biz-arrow w-4 h-4 shrink-0"
                strokeWidth={2.1}
                aria-hidden="true"
              />
            </a>
          ) : (
            <a
              href={business.url}
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="zp-biz-link inline-flex items-center gap-1.5 text-[15px] font-bold leading-none focus-visible:outline-none after:content-[''] after:absolute after:inset-0 after:z-10"
              style={{ color: 'var(--zp-card-accent)' }}
            >
              <span className="zp-link-sweep">{visitLabel}</span>
              <ArrowRight
                className="zp-biz-arrow w-4 h-4 shrink-0"
                strokeWidth={2.1}
                aria-hidden="true"
              />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function BusinessCardsSection({ onNavigateHome }: BusinessCardsProps) {
  const visibleBusinesses = portfolioConfig.businesses.filter(
    (biz) => Boolean(biz.name?.trim() && biz.url?.trim())
  );

  if (visibleBusinesses.length === 0) return null;

  return (
    <section aria-labelledby="zp-businesses-heading" className="mt-12">
      <h2 id="zp-businesses-heading" className="sr-only">
        My businesses
      </h2>

      <div className="grid grid-cols-1 min-[700px]:grid-cols-2 gap-[16px] items-stretch">
        {visibleBusinesses.map((business, idx) => (
          <BusinessCard
            key={business.id}
            business={business}
            index={idx}
            onNavigateHome={onNavigateHome}
          />
        ))}
      </div>
    </section>
  );
}
