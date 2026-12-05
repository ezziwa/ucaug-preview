const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let observer: IntersectionObserver | null = null;

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  );
}

const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal], [data-inview]');

// Anything already in view on load should never wait for a scroll.
const revealInView = () => {
  revealItems.forEach((item) => {
    if (item.classList.contains('is-in')) return;
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98 && rect.bottom > 0) {
      item.classList.add('is-in');
      observer?.unobserve(item);
    }
  });
};

if (!observer) {
  revealItems.forEach((item) => item.classList.add('is-in'));
} else {
  revealItems.forEach((item) => observer?.observe(item));
  revealInView();
  requestAnimationFrame(revealInView);
  window.addEventListener('load', revealInView, { once: true });

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        revealInView();
        ticking = false;
      });
    },
    { passive: true }
  );
}

// Counters
const counters = document.querySelectorAll<HTMLElement>('[data-count]');
const numberFormat = new Intl.NumberFormat('en-US');

const runCounter = (el: HTMLElement) => {
  const target = Number(el.dataset.count || '0');
  if (prefersReducedMotion || !Number.isFinite(target)) {
    el.textContent = numberFormat.format(target);
    return;
  }
  const duration = 1500;
  const start = performance.now();
  const tick = (now: number) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = numberFormat.format(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

if (counters.length) {
  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    counters.forEach((counter) => {
      counter.textContent = numberFormat.format(Number(counter.dataset.count || '0'));
    });
  } else {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          runCounter(entry.target as HTMLElement);
          counterObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.4 }
    );
    counters.forEach((counter) => counterObserver.observe(counter));
  }
}

// Single-open FAQ groups
document.querySelectorAll<HTMLElement>('[data-accordion]').forEach((group) => {
  const items = Array.from(group.querySelectorAll<HTMLDetailsElement>('details'));
  items.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      items.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });
});

// Accessible tabs
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((group) => {
  const tabs = Array.from(group.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(group.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  if (!tabs.length) return;

  const activate = (index: number, focus = false) => {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focus) tab.focus();
    });
    panels.forEach((panel, i) => {
      panel.hidden = i !== index;
      panel.classList.toggle('is-active', i === index);
    });
  };

  const initial = Math.max(
    0,
    tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true')
  );
  activate(initial);

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(index));
    tab.addEventListener('keydown', (event) => {
      const key = event.key;
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key)) return;
      event.preventDefault();
      let next = index;
      if (key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (key === 'Home') next = 0;
      if (key === 'End') next = tabs.length - 1;
      activate(next, true);
    });
  });

  // Support opening a tab directly from the URL hash.
  const hash = window.location.hash.replace('#', '');
  if (hash) {
    const index = tabs.findIndex((tab) => tab.id === `tab-${hash}`);
    if (index >= 0) activate(index);
  }
});

// Make external links safer when opened in a new tab.
document.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]').forEach((link) => {
  link.rel = 'noopener noreferrer';
});

export {};
