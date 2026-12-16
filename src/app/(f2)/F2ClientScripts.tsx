'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    utmify_pixel?: {
      track?: (event: string) => void;
    };
  }
}

export default function F2ClientScripts() {
  useEffect(() => {
    // 1. Atualiza a data promocional do banner superior diariamente (DD/MM/AAAA)
    const promoEl = document.getElementById('promo-date');
    if (promoEl) {
      const d = new Date();
      const dd = String(d.getDate()).padStart(2, '0');
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      promoEl.textContent = `${dd}/${mm}/${d.getFullYear()}`;
    }

    // 2. Garante carregamento do SDK e do iframe da VSL (vTurb) mesmo em navegação client-side
    const sdkSrc = 'https://scripts.converteai.net/lib/js/smartplayer-wc/v4/sdk.js';
    if (!document.querySelector(`script[src="${sdkSrc}"]`)) {
      const s = document.createElement('script');
      s.src = sdkSrc;
      s.async = true;
      document.head.appendChild(s);
    }

    const vslIframe = document.getElementById(
      'ifr_6b2194a04b8bf6576ac9f583'
    ) as HTMLIFrameElement | null;
    if (vslIframe && (!vslIframe.src || vslIframe.src === 'about:blank' || !vslIframe.src.includes('scripts.converteai.net'))) {
      vslIframe.src =
        'https://scripts.converteai.net/f304b502-422a-4d15-8f6c-5e42de7baf1b/players/6b2194a04b8bf6576ac9f583/v4/embed.html' +
        (window.location.search || '?') +
        '&vl=' +
        encodeURIComponent(window.location.href);
    }

    // 3. Galeria com rolagem automática suave + Lightbox
    const g = document.getElementById('gal');
    const lb = document.getElementById('lb');
    const lbImg = document.getElementById('lbImg') as HTMLImageElement | null;

    let pos = 0;
    let paused = false;
    let touchTimer: ReturnType<typeof setTimeout> | null = null;
    let rafId = 0;
    let reduced = false;
    try {
      reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      // ignore
    }

    const pause = () => {
      paused = true;
      if (touchTimer) clearTimeout(touchTimer);
    };
    const resume = () => {
      if (g) pos = g.scrollLeft;
      paused = false;
    };
    const onTouchEnd = () => {
      if (touchTimer) clearTimeout(touchTimer);
      touchTimer = setTimeout(resume, 2500);
    };
    const onScroll = () => {
      if (!paused || !g) return;
      const h = g.scrollWidth / 2;
      if (g.scrollLeft >= h) g.scrollLeft -= h;
      pos = g.scrollLeft;
    };

    const galClickHandlers: Array<{ el: Element; fn: () => void }> = [];
    const closeHandlers: Array<{ el: Element; fn: () => void }> = [];

    if (g) {
      g.addEventListener('pointerenter', pause);
      g.addEventListener('pointerleave', resume);
      g.addEventListener('touchstart', pause, { passive: true });
      g.addEventListener('touchend', onTouchEnd);
      g.addEventListener('scroll', onScroll);

      g.querySelectorAll('.gal-item').forEach((b) => {
        const fn = () => {
          const i = b.querySelector('img');
          if (i && lb && lbImg) {
            lbImg.src = i.src;
            lb.hidden = false;
            lb.style.display = 'flex';
          }
        };
        b.addEventListener('click', fn);
        galClickHandlers.push({ el: b, fn });
      });
    }

    const closeLb = () => {
      if (lb && lbImg) {
        lb.hidden = true;
        lb.style.display = 'none';
        lbImg.src = '';
      }
    };

    if (lb) {
      lb.querySelectorAll('[data-close]').forEach((b) => {
        b.addEventListener('click', closeLb);
        closeHandlers.push({ el: b, fn: closeLb });
      });
    }

    const tick = () => {
      if (g && !paused && (!lb || lb.hidden) && !reduced) {
        const h = g.scrollWidth / 2;
        pos += 0.4;
        if (h > 0 && pos >= h) pos -= h;
        g.scrollLeft = pos;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // 4. Captura, persistência de UTMs e rastreamento de InitiateCheckout (igual à página principal)
    const CHECKOUT_DOMAINS = ['pay.cakto.com.br', 'loja.geniozinhoemacao.com.br'];
    const UTM_PARAMS = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_content',
      'utm_term',
      'src',
      'sck',
      'subid',
      'fbclid',
      'gclid',
    ];

    const setCookie = (name: string, value: string, days = 30) => {
      try {
        const date = new Date();
        date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
        document.cookie = `${name}=${encodeURIComponent(value)};expires=${date.toUTCString()};path=/;SameSite=Lax`;
      } catch {
        // ignore
      }
    };

    const getCookie = (name: string): string | null => {
      try {
        const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
        return match ? decodeURIComponent(match[2]) : null;
      } catch {
        return null;
      }
    };

    const translateAndStoreUtms = () => {
      try {
        const currentParams = new URLSearchParams(window.location.search);
        let hasUtm = false;
        UTM_PARAMS.forEach((param) => {
          if (currentParams.has(param)) hasUtm = true;
        });
        if (hasUtm || currentParams.toString()) {
          const queryString = currentParams.toString();
          localStorage.setItem('utms', queryString);
          setCookie('utmify_utms', queryString, 30);
        }
      } catch {
        // ignore
      }
    };

    const getStoredUtms = (): string | null => {
      try {
        return localStorage.getItem('utms') || getCookie('utmify_utms');
      } catch {
        return null;
      }
    };

    const attachUtmsToCheckoutLinks = () => {
      try {
        const storedUtms = getStoredUtms();
        if (!storedUtms) return;
        CHECKOUT_DOMAINS.forEach((domain) => {
          const links = document.querySelectorAll<HTMLAnchorElement>(`a[href*='${domain}']`);
          links.forEach((link) => {
            try {
              const currentUrl = new URL(link.href, window.location.origin);
              const storedParams = new URLSearchParams(storedUtms);
              storedParams.forEach((value, key) => {
                if (!currentUrl.searchParams.has(key)) {
                  currentUrl.searchParams.set(key, value);
                }
              });
              link.href = currentUrl.toString();
            } catch {
              if (!link.href.includes('utm_source')) {
                const sep = link.href.includes('?') ? '&' : '?';
                link.href = link.href + sep + storedUtms;
              }
            }
          });
        });
      } catch {
        // ignore
      }
    };

    translateAndStoreUtms();
    attachUtmsToCheckoutLinks();

    let observer: MutationObserver | null = null;
    try {
      observer = new MutationObserver(attachUtmsToCheckoutLinks);
      observer.observe(document.body, { childList: true, subtree: true });
    } catch {
      // ignore
    }

    const handleCheckoutClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const checkoutButton = target?.closest<HTMLAnchorElement>(
        '#btn-comprar, a[href*="pay.cakto.com.br"], a[href*="loja.geniozinhoemacao.com.br"]'
      );
      if (checkoutButton) {
        e.preventDefault();

        // 1. Rastrear evento InitiateCheckout no Pixel da Utmify
        try {
          if (window.utmify_pixel && typeof window.utmify_pixel.track === 'function') {
            window.utmify_pixel.track('InitiateCheckout');
          }
        } catch {
          // ignore
        }

        // 2. Garantir que o link do checkout leve 100% dos parâmetros UTM capturados
        let targetHref = checkoutButton.href;
        try {
          const storedUtms = getStoredUtms();
          if (storedUtms && !targetHref.includes('utm_source=')) {
            const sep = targetHref.includes('?') ? '&' : '?';
            targetHref = targetHref + sep + storedUtms;
          }
        } catch {
          // ignore
        }

        // 3. Intervalo curto para o navegador enviar o pixel de IC com sucesso antes do redirecionamento
        setTimeout(() => {
          window.location.href = targetHref;
        }, 400);
      }
    };

    document.addEventListener('click', handleCheckoutClick, true);

    return () => {
      cancelAnimationFrame(rafId);
      if (touchTimer) clearTimeout(touchTimer);
      if (g) {
        g.removeEventListener('pointerenter', pause);
        g.removeEventListener('pointerleave', resume);
        g.removeEventListener('touchstart', pause);
        g.removeEventListener('touchend', onTouchEnd);
        g.removeEventListener('scroll', onScroll);
      }
      galClickHandlers.forEach(({ el, fn }) => el.removeEventListener('click', fn));
      closeHandlers.forEach(({ el, fn }) => el.removeEventListener('click', fn));
      if (observer) observer.disconnect();
      document.removeEventListener('click', handleCheckoutClick, true);
    };
  }, []);

  return null;
}
