export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function supportsHoverPointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

export function attachScrollProgress(barEl: HTMLElement | null): () => void {
  if (!barEl || typeof window === 'undefined') return () => {};

  let rafId = 0;

  const update = () => {
    rafId = 0;
    const doc = document.documentElement;
    const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));
    barEl.style.setProperty('--zp-scroll', ratio.toFixed(4));
  };

  const onScroll = () => {
    if (!rafId) {
      rafId = window.requestAnimationFrame(update);
    }
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  };
}

export function attachGridSpotlightAndTilt(containerEl: HTMLElement | null): () => void {
  if (!containerEl || typeof window === 'undefined') return () => {};
  if (prefersReducedMotion() || !supportsHoverPointer()) return () => {};

  let rafId = 0;
  let lastEvent: PointerEvent | null = null;
  let activeCard: HTMLElement | null = null;

  const clearCard = (card: HTMLElement | null) => {
    if (!card) return;
    card.style.setProperty('--zp-spot-active', '0');
    if (card.dataset.zpTilt === 'true') {
      card.style.setProperty('--zp-rx', '0deg');
      card.style.setProperty('--zp-ry', '0deg');
    }
  };

  const applyFrame = () => {
    rafId = 0;
    const e = lastEvent;
    if (!e) return;

    const target = e.target as HTMLElement | null;
    const card = target ? (target.closest('.zp-spotlight-card') as HTMLElement | null) : null;

    if (activeCard && activeCard !== card) {
      clearCard(activeCard);
    }
    activeCard = card;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const x = Math.min(rect.width, Math.max(0, e.clientX - rect.left));
    const y = Math.min(rect.height, Math.max(0, e.clientY - rect.top));

    card.style.setProperty('--zp-mx', `${x.toFixed(1)}px`);
    card.style.setProperty('--zp-my', `${y.toFixed(1)}px`);
    card.style.setProperty('--zp-spot-active', '1');

    if (card.dataset.zpTilt === 'true') {
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
      const rx = (-ny * 3).toFixed(2);
      const ry = (nx * 3).toFixed(2);
      card.style.setProperty('--zp-rx', `${rx}deg`);
      card.style.setProperty('--zp-ry', `${ry}deg`);
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    lastEvent = e;
    if (!rafId) {
      rafId = window.requestAnimationFrame(applyFrame);
    }
  };

  const onPointerLeave = () => {
    lastEvent = null;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    clearCard(activeCard);
    activeCard = null;
  };

  containerEl.addEventListener('pointermove', onPointerMove, { passive: true });
  containerEl.addEventListener('pointerleave', onPointerLeave, { passive: true });

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    containerEl.removeEventListener('pointermove', onPointerMove);
    containerEl.removeEventListener('pointerleave', onPointerLeave);
    clearCard(activeCard);
  };
}

export function attachMagneticButton(
  el: HTMLElement | null,
  maxOffset = 5
): () => void {
  if (!el || typeof window === 'undefined') return () => {};
  if (prefersReducedMotion() || !supportsHoverPointer()) return () => {};

  let rafId = 0;
  let lastEvent: PointerEvent | null = null;

  const update = () => {
    rafId = 0;
    const e = lastEvent;
    if (!e) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * maxOffset;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * maxOffset;
    const clampedX = Math.max(-maxOffset, Math.min(maxOffset, dx));
    const clampedY = Math.max(-maxOffset, Math.min(maxOffset, dy));

    el.style.setProperty('--zp-mag-x', `${clampedX.toFixed(2)}px`);
    el.style.setProperty('--zp-mag-y', `${clampedY.toFixed(2)}px`);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    lastEvent = e;
    if (!rafId) {
      rafId = window.requestAnimationFrame(update);
    }
  };

  const onPointerLeave = () => {
    lastEvent = null;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    el.style.setProperty('--zp-mag-x', '0px');
    el.style.setProperty('--zp-mag-y', '0px');
  };

  el.addEventListener('pointermove', onPointerMove, { passive: true });
  el.addEventListener('pointerleave', onPointerLeave, { passive: true });

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    el.removeEventListener('pointermove', onPointerMove);
    el.removeEventListener('pointerleave', onPointerLeave);
    el.style.setProperty('--zp-mag-x', '0px');
    el.style.setProperty('--zp-mag-y', '0px');
  };
}

export function observeBelowFoldReveals(rootEl: HTMLElement | null): () => void {
  if (!rootEl || typeof window === 'undefined') return () => {};
  const targets = Array.from(rootEl.querySelectorAll<HTMLElement>('[data-zp-reveal]'));
  if (targets.length === 0) return () => {};

  if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
    for (const el of targets) {
      el.removeAttribute('data-zp-hidden');
    }
    return () => {};
  }

  const thresholdY = window.innerHeight * 0.96;
  const hiddenTargets: HTMLElement[] = [];

  for (const el of targets) {
    const rect = el.getBoundingClientRect();
    if (rect.top > thresholdY) {
      el.setAttribute('data-zp-hidden', 'true');
      hiddenTargets.push(el);
    }
  }

  if (hiddenTargets.length === 0) return () => {};

  const reveal = (el: HTMLElement) => {
    el.removeAttribute('data-zp-hidden');
    el.setAttribute('data-zp-entered', 'true');
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          reveal(el);
          observer.unobserve(el);
        }
      }
    },
    { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
  );

  for (const el of hiddenTargets) {
    observer.observe(el);
  }

  return () => {
    observer.disconnect();
    for (const el of hiddenTargets) {
      el.removeAttribute('data-zp-hidden');
    }
  };
}
