import React from 'react';
import type { PortfolioServiceDetail } from '../../config/portfolio';

export function ServiceIllustrationPanel({
  id,
}: {
  id: PortfolioServiceDetail['id'];
}) {
  return (
    <div
      aria-hidden="true"
      className="zp-service-panel relative h-[220px] w-full overflow-hidden select-none"
    >
      {/* Brand-green gradient dome rising smoothly from bottom edge */}
      <div className="zp-service-dome pointer-events-none" />

      {id === 'digital-marketing' && <DigitalMarketingArt />}
      {id === 'web-design' && <WebDesignArt />}
      {id === 'seo' && <SeoArt />}
      {id === 'aeo' && <AeoArt />}
      {id === 'geo' && <GeoArt />}
      {id === 'ai-automation' && <AiAutomationArt />}
    </div>
  );
}

function DigitalMarketingArt() {
  return (
    <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-5 pt-3 pb-2">
      {/* 4 channel chips feeding into funnel */}
      <div className="zp-anim-float-slow flex items-center justify-center gap-2.5 mb-2">
        {/* Search */}
        <span className="w-7 h-7 rounded-[9px] bg-white border border-[#0B1B22]/10 shadow-xs flex items-center justify-center text-[#14624F]">
          <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
            <circle cx="7" cy="7" r="4.2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10.2 10.2L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
        {/* Social */}
        <span className="w-7 h-7 rounded-[9px] bg-white border border-[#0B1B22]/10 shadow-xs flex items-center justify-center text-[#14624F]">
          <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
            <circle cx="11.5" cy="4" r="1.7" stroke="currentColor" strokeWidth="1.35" />
            <circle cx="4.5" cy="8" r="1.7" stroke="currentColor" strokeWidth="1.35" />
            <circle cx="11.5" cy="12" r="1.7" stroke="currentColor" strokeWidth="1.35" />
            <path d="M6 7.2L10 4.8M6 8.8L10 11.2" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        </span>
        {/* Email */}
        <span className="w-7 h-7 rounded-[9px] bg-white border border-[#0B1B22]/10 shadow-xs flex items-center justify-center text-[#14624F]">
          <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
            <rect x="2.2" y="3.5" width="11.6" height="9" rx="2" stroke="currentColor" strokeWidth="1.4" />
            <path d="M2.8 4.8L8 8.4L13.2 4.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </span>
        {/* Chat */}
        <span className="w-7 h-7 rounded-[9px] bg-white border border-[#0B1B22]/10 shadow-xs flex items-center justify-center text-[#14624F]">
          <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
            <path
              d="M3 4.5A1.5 1.5 0 0 1 4.5 3h7A1.5 1.5 0 0 1 13 4.5v5A1.5 1.5 0 0 1 11.5 11H6.5L3.5 13.3V4.5Z"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </svg>
        </span>
      </div>

      {/* Funnel trapezoid */}
      <svg viewBox="0 0 132 52" fill="none" className="w-[132px] h-[52px]">
        <path
          d="M10 4H122L82 40V50H50V40L10 4Z"
          fill="rgba(255,255,255,0.92)"
          stroke="rgba(11,27,34,0.12)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <line x1="28" y1="16" x2="104" y2="16" stroke="#1E9E6A" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="42" y1="28" x2="90" y2="28" stroke="#14624F" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      {/* Phone + "call" bubble below */}
      <div className="mt-1.5 flex items-center gap-2">
        <div className="w-9 h-12 rounded-[10px] bg-[#0B1B22] border-2 border-white/85 shadow-md flex flex-col items-center justify-between py-1.5 px-1">
          <span className="w-3 h-0.5 rounded-full bg-white/30" />
          <span className="w-4 h-4 rounded-full bg-[#1E9E6A] flex items-center justify-center text-white">
            <svg viewBox="0 0 14 14" fill="none" className="w-2.5 h-2.5">
              <path
                d="M3.8 2.8h1.8l.9 2.3-1.1.8c.5 1.1 1.4 2 2.5 2.5l.8-1.1 2.3.9v1.8a1 1 0 0 1-1.1 1C5.9 10.6 3.4 8.1 2.8 4a1 1 0 0 1 1-1.2Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className="w-2.5 h-0.5 rounded-full bg-white/30" />
        </div>

        <div className="zp-anim-pulse-chip rounded-full bg-white border border-[#0B1B22]/10 px-2.5 py-1 shadow-sm flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#1E9E6A]" />
          <span className="text-[11px] font-semibold text-[#0B1B22] leading-none">call</span>
        </div>
      </div>
    </div>
  );
}

function WebDesignArt() {
  return (
    <div className="relative z-10 h-full w-full flex items-center justify-center px-5 pt-3 pb-2">
      <div className="relative w-full max-w-[206px] rounded-[16px] bg-white/95 border border-[#0B1B22]/10 shadow-[0_12px_28px_-10px_rgba(6,37,31,0.28)] p-2.5">
        {/* Browser top chrome */}
        <div className="flex items-center justify-between pb-2 border-b border-[#0B1B22]/8">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0B1B22]/25" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#0B1B22]/25" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#0B1B22]/25" />
          </div>
          <div className="h-2.5 w-20 rounded-full bg-[#EEF2EF]" />
        </div>

        {/* Hero wireframe + green Call now button */}
        <div className="mt-2 rounded-[10px] bg-[#F4F7F5] p-2 flex items-center justify-between gap-2">
          <div className="space-y-1 flex-1">
            <div className="h-2 w-16 rounded-full bg-[#0B1B22]/75" />
            <div className="h-1.5 w-12 rounded-full bg-[#0B1B22]/22" />
            <div className="pt-1">
              <span className="zp-anim-btn-tap inline-flex items-center px-2 py-0.5 rounded-full bg-[#14624F] text-white text-[9.5px] font-semibold leading-none shadow-xs">
                Call now
              </span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-[8px] bg-gradient-to-br from-[#DDF4EA] to-[#6FD6B0]/60 shrink-0" />
        </div>

        {/* Three service rows */}
        <div className="mt-2 space-y-1.5">
          <div className="h-2.5 rounded-[5px] bg-[#F4F6F4] border border-[#0B1B22]/6 flex items-center px-1.5 gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E9E6A]" />
            <span className="h-1 w-14 rounded-full bg-[#0B1B22]/20" />
          </div>
          <div className="h-2.5 rounded-[5px] bg-[#F4F6F4] border border-[#0B1B22]/6 flex items-center px-1.5 gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E9E6A]" />
            <span className="h-1 w-11 rounded-full bg-[#0B1B22]/20" />
          </div>
          <div className="h-2.5 rounded-[5px] bg-[#F4F6F4] border border-[#0B1B22]/6 flex items-center px-1.5 gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E9E6A]" />
            <span className="h-1 w-16 rounded-full bg-[#0B1B22]/20" />
          </div>
        </div>

        {/* Colour swatch chips */}
        <div className="mt-2 flex items-center justify-end gap-1">
          <span className="w-3 h-3 rounded-full bg-[#0B1B22] border border-white shadow-xs" />
          <span className="w-3 h-3 rounded-full bg-[#14624F] border border-white shadow-xs" />
          <span className="w-3 h-3 rounded-full bg-[#6FD6B0] border border-white shadow-xs" />
        </div>

        {/* Animated cursor tapping "Call now" */}
        <svg
          viewBox="0 0 20 20"
          fill="none"
          className="zp-anim-cursor absolute w-4 h-4 left-[48px] top-[56px] drop-shadow-sm"
        >
          <path
            d="M3 2.5L14.5 9.2L9.2 10.6L7.4 16L3 2.5Z"
            fill="#0B1B22"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

function SeoArt() {
  return (
    <div className="relative z-10 h-full w-full flex items-center justify-center px-5 pt-3 pb-2">
      <div className="relative w-full max-w-[206px]">
        {/* Search bar with magnifier */}
        <div className="h-7 rounded-full bg-white border border-[#0B1B22]/10 shadow-xs px-2.5 flex items-center gap-2">
          <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5 text-[#14624F] shrink-0">
            <circle cx="6" cy="6" r="3.8" stroke="currentColor" strokeWidth="1.5" />
            <path d="M9 9L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="h-1.5 w-24 rounded-full bg-[#0B1B22]/25" />
        </div>

        {/* Three search result rows */}
        <div className="mt-2 space-y-1.5">
          {/* Highlighted first row with green left bar & pin */}
          <div className="zp-anim-float-slow relative rounded-[10px] bg-white border border-[#14624F]/25 shadow-sm px-2.5 py-2 flex items-center gap-2 overflow-hidden">
            <span className="absolute left-0 inset-y-0 w-1 bg-[#14624F]" />
            <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5 text-[#14624F] shrink-0 ml-0.5">
              <path
                d="M7 1.8a3.6 3.6 0 0 0-3.6 3.6c0 2.7 3.6 6.8 3.6 6.8s3.6-4.1 3.6-6.8A3.6 3.6 0 0 0 7 1.8Z"
                fill="#DDF4EA"
                stroke="currentColor"
                strokeWidth="1.35"
              />
              <circle cx="7" cy="5.4" r="1.2" fill="currentColor" />
            </svg>
            <div className="space-y-1 flex-1">
              <span className="block h-1.5 w-20 rounded-full bg-[#0B1B22]/70" />
              <span className="block h-1 w-14 rounded-full bg-[#14624F]/45" />
            </div>
          </div>

          <div className="rounded-[10px] bg-white/82 border border-[#0B1B22]/8 px-2.5 py-2 space-y-1">
            <span className="block h-1.5 w-16 rounded-full bg-[#0B1B22]/25" />
            <span className="block h-1 w-24 rounded-full bg-[#0B1B22]/12" />
          </div>

          <div className="rounded-[10px] bg-white/75 border border-[#0B1B22]/8 px-2.5 py-2 space-y-1">
            <span className="block h-1.5 w-20 rounded-full bg-[#0B1B22]/22" />
            <span className="block h-1 w-14 rounded-full bg-[#0B1B22]/10" />
          </div>
        </div>

        {/* Small rising bar chart (no axis numbers) */}
        <div className="absolute -right-1 -bottom-1 rounded-[11px] bg-white border border-[#0B1B22]/10 shadow-md px-2.5 py-2 flex items-end gap-1 h-[46px]">
          <span className="zp-anim-bar-1 w-2 h-3 rounded-t-[3px] bg-[#A8EBD3]" />
          <span className="zp-anim-bar-2 w-2 h-4.5 rounded-t-[3px] bg-[#6FD6B0]" />
          <span className="zp-anim-bar-3 w-2 h-6 rounded-t-[3px] bg-[#1E9E6A]" />
          <span className="zp-anim-bar-4 w-2 h-7.5 rounded-t-[3px] bg-[#14624F]" />
        </div>
      </div>
    </div>
  );
}

function AeoArt() {
  return (
    <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-5 pt-3 pb-2 gap-2.5">
      {/* Question bubble */}
      <div className="zp-anim-float-slow self-start ml-2 rounded-[14px] rounded-bl-[4px] bg-white border border-[#0B1B22]/10 shadow-sm px-3 py-2">
        <p className="text-[11px] font-semibold text-[#0B1B22] leading-tight whitespace-nowrap">
          Who fixes roofs near me?
        </p>
      </div>

      {/* Answer card with green check and small source chip */}
      <div className="w-full max-w-[198px] rounded-[16px] bg-white/95 border border-[#0B1B22]/10 shadow-[0_12px_26px_-10px_rgba(6,37,31,0.28)] p-3">
        <div className="flex items-start gap-2">
          <span className="zp-anim-pulse-chip w-5 h-5 rounded-full bg-[#14624F] text-white flex items-center justify-center shrink-0 mt-0.5">
            <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
              <path d="M2.5 6.2L5 8.6L9.5 3.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div className="flex-1 space-y-1.5 pt-0.5">
            <span className="block h-1.5 w-full rounded-full bg-[#0B1B22]/75" />
            <span className="block h-1.5 w-4/5 rounded-full bg-[#0B1B22]/28" />
            <span className="block h-1.5 w-3/5 rounded-full bg-[#0B1B22]/22" />
          </div>
        </div>

        <div className="mt-2.5 flex justify-end">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF6F1] border border-[#14624F]/20 px-2 py-0.5 text-[9.5px] font-semibold text-[#14624F]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E9E6A]" />
            <span>Verified answer</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function GeoArt() {
  return (
    <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-5 pt-3 pb-2 gap-2.5">
      {/* AI assistant chat window with sparkle + reply bubble */}
      <div className="w-full max-w-[202px] rounded-[16px] bg-white/95 border border-[#0B1B22]/10 shadow-[0_12px_26px_-10px_rgba(6,37,31,0.26)] p-2.5">
        <div className="flex items-center gap-1.5 pb-2 border-b border-[#0B1B22]/8">
          <span className="zp-anim-pulse-chip w-5 h-5 rounded-[7px] bg-[#DDF4EA] text-[#14624F] flex items-center justify-center">
            <svg viewBox="0 0 14 14" fill="none" className="w-3 h-3">
              <path
                d="M7 1.5L8.2 5.2L12 6.5L8.2 7.8L7 11.5L5.8 7.8L2 6.5L5.8 5.2L7 1.5Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className="h-1.5 w-16 rounded-full bg-[#0B1B22]/30" />
        </div>

        <div className="mt-2 rounded-[10px] bg-[#F4F7F5] p-2 space-y-1.5">
          <span className="block h-1.5 w-full rounded-full bg-[#0B1B22]/65" />
          <span className="block h-1.5 w-5/6 rounded-full bg-[#0B1B22]/25" />
          <span className="block h-1.5 w-2/3 rounded-full bg-[#0B1B22]/20" />
        </div>
      </div>

      {/* Small "source" tile linked by thin line to website tile */}
      <div className="zp-anim-float-slow flex items-center justify-center gap-0">
        <div className="rounded-[9px] bg-white border border-[#0B1B22]/10 shadow-xs px-2.5 py-1 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1E9E6A]" />
          <span className="text-[10px] font-semibold text-[#0B1B22]">Source</span>
        </div>

        <svg viewBox="0 0 36 8" fill="none" className="w-9 h-2">
          <line
            x1="0"
            y1="4"
            x2="36"
            y2="4"
            stroke="#FFFFFF"
            strokeOpacity="0.9"
            strokeWidth="1.5"
            strokeDasharray="3 2.5"
          />
        </svg>

        <div className="rounded-[9px] bg-white border border-[#0B1B22]/10 shadow-xs px-2.5 py-1 flex items-center gap-1.5">
          <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5 text-[#14624F]">
            <rect x="1.5" y="2" width="9" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
            <line x1="1.5" y1="4.5" x2="10.5" y2="4.5" stroke="currentColor" strokeWidth="1.1" />
          </svg>
          <span className="text-[10px] font-semibold text-[#0B1B22]">Website</span>
        </div>
      </div>
    </div>
  );
}

function AiAutomationArt() {
  return (
    <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-4 pt-3 pb-2">
      {/* Horizontal 3-node flow with dashed connectors & travelling dot */}
      <div className="relative w-full max-w-[216px] flex items-center justify-between">
        {/* Background dashed connector + travelling dot */}
        <svg
          viewBox="0 0 216 24"
          fill="none"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-6"
        >
          <line
            x1="28"
            y1="12"
            x2="188"
            y2="12"
            stroke="rgba(11,27,34,0.26)"
            strokeWidth="1.6"
            strokeDasharray="4 4"
          />
        </svg>
        <span className="zp-anim-travel-dot pointer-events-none absolute top-1/2 -translate-y-1/2 left-[24px] w-2.5 h-2.5 rounded-full bg-[#1E9E6A] ring-2 ring-white shadow-sm z-10" />

        {/* Node 1: Enquiry form */}
        <div className="relative z-20 flex flex-col items-center gap-1.5">
          <div className="w-12 h-12 rounded-[14px] bg-white border border-[#0B1B22]/10 shadow-sm flex flex-col items-center justify-center gap-1 p-2">
            <span className="w-6 h-1 rounded-full bg-[#0B1B22]/70" />
            <span className="w-6 h-1 rounded-full bg-[#0B1B22]/25" />
            <span className="w-4 h-1 rounded-full bg-[#14624F]/60 self-start ml-1" />
          </div>
          <span className="text-[9.5px] font-semibold text-white drop-shadow-xs">Enquiry</span>
        </div>

        {/* Node 2: Sparkle AI step */}
        <div className="relative z-20 flex flex-col items-center gap-1.5">
          <div className="w-12 h-12 rounded-[14px] bg-[#0B1B22] border-2 border-white/85 shadow-md flex items-center justify-center text-[#6FD6B0]">
            <svg viewBox="0 0 18 18" fill="none" className="w-5 h-5">
              <path
                d="M9 2L10.6 7L15.5 8.5L10.6 10L9 15L7.4 10L2.5 8.5L7.4 7L9 2Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <span className="text-[9.5px] font-semibold text-white drop-shadow-xs">AI draft</span>
        </div>

        {/* Node 3: Reply sent check */}
        <div className="relative z-20 flex flex-col items-center gap-1.5">
          <div className="w-12 h-12 rounded-[14px] bg-white border border-[#14624F]/25 shadow-sm flex items-center justify-center text-[#14624F]">
            <span className="w-6 h-6 rounded-full bg-[#DDF4EA] flex items-center justify-center">
              <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5">
                <path
                  d="M3 7.2L5.8 10L11 4.2"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
          <span className="text-[9.5px] font-semibold text-white drop-shadow-xs">Reply sent</span>
        </div>
      </div>
    </div>
  );
}
