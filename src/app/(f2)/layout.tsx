import type { Metadata } from 'next';
import Script from 'next/script';
import React from 'react';

export const metadata: Metadata = {
  title: 'Gêniozinho em Ação: +1.500 atividades adaptadas para alunos autistas',
  description:
    '+1.500 atividades lúdicas e adaptadas para alunos autistas, prontas para imprimir e aplicar. R$ 19,90, pagamento único, 7 dias de garantia.',
};

const F2_STYLES = `
html {
  scroll-behavior: smooth;
}

.esconder {
  display: none;
}

body {
  margin: 0;
  background: #FFFFFF;
}

a {
  color: #2563EB;
}

a:hover {
  color: #1D4ED8;
}

.col {
  max-width: 460px;
  margin: 0 auto;
  padding: 0 20px;
  box-sizing: border-box;
}

.band {
  padding: 40px 0;
}

.soft {
  background: #F3F6FB;
}

.t2 {
  margin: 0 0 8px;
  font-size: 23px;
  font-weight: 900;
  line-height: 1.25;
  color: #111827;
  text-align: center;
}

.sub {
  margin: 0 0 22px;
  font-size: 14px;
  line-height: 1.55;
  color: #6B7280;
  text-align: center;
}

.pill {
  display: inline-flex;
  gap: 6px;
  align-items: center;
  font-size: 12px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 999px;
}

.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 56px;
  border-radius: 12px;
  background: #2563EB;
  color: #FFFFFF;
  font-weight: 800;
  font-size: 16px;
  letter-spacing: .03em;
  text-decoration: none;
  box-sizing: border-box;
  box-shadow: 0 8px 20px rgba(37, 99, 235, .3);
}

.btn:hover {
  background: #1D4ED8;
  color: #FFFFFF;
}

.ic {
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #E0EAFF;
  display: flex;
  align-items: center;
  justify-content: center;
}

.row {
  display: flex;
  gap: 14px;
  align-items: center;
}

.slot {
  background: #E8EEF8;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4B5B78;
  font-size: 13px;
  font-weight: 600;
  text-align: center;
  padding: 12px;
  box-sizing: border-box;
}

.tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #FFFFFF;
  border: 1px solid #DCE4F2;
  border-radius: 999px;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 600;
  color: #1F2937;
}

details {
  border-bottom: 1px solid #E5EAF2;
  padding: 16px 2px;
}

summary {
  font-weight: 700;
  font-size: 15px;
  color: #111827;
  cursor: pointer;
}

.marq {
  overflow: hidden;
  margin: 0 -20px;
}

.track {
  display: flex;
  gap: 10px;
  width: max-content;
  animation: mq-l 68s linear infinite;
}

.track.r {
  animation-name: mq-r;
}

.marq:hover .track {
  animation-play-state: paused;
}

@keyframes mq-l {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(calc(-50% - 5px));
  }
}

@keyframes mq-r {
  from {
    transform: translateX(calc(-50% - 5px));
  }

  to {
    transform: translateX(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .track {
    animation: none;
  }
}

.proof-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 10px;
}

.gal {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
  margin: 0 -20px;
  padding: 0 20px;
  touch-action: pan-x;
}

.gal::-webkit-scrollbar {
  display: none;
}

.gal-item {
  flex: none;
  width: 210px;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
  border-radius: 12px;
  overflow: hidden;
}

@media (min-width: 768px) {
  .proof-wrap {
    max-width: 820px;
  }

  .proof-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  .gal-item {
    width: 260px;
  }
}
`;

export default function F2RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://scripts.converteai.net" />
        <link rel="preconnect" href="https://cdn.converteai.net" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.converteai.net" />
        <link rel="dns-prefetch" href="https://scripts.converteai.net" />
        <link rel="dns-prefetch" href="https://cdn.converteai.net" />
        <link rel="dns-prefetch" href="https://images.converteai.net" />
        <link rel="dns-prefetch" href="https://api.vturb.com.br" />
        <link rel="preconnect" href="https://cdn.utmify.com.br" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdn.utmify.com.br" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          src="https://scripts.converteai.net/lib/js/smartplayer-wc/v4/sdk.js"
          async
        />
        {/* Utmify Script 1: Pixel Loader Oficial */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.pixelId = "689374be46b9142a86a43379";
              var a = document.createElement("script");
              a.setAttribute("async", "");
              a.setAttribute("defer", "");
              a.setAttribute("src", "https://cdn.utmify.com.br/scripts/pixel/pixel.js");
              document.head.appendChild(a);
            `,
          }}
        />
        {/* Utmify Script 2: Captura Oficial de UTMs dos Anúncios e Repasse para o Checkout */}
        <script
          src="https://cdn.utmify.com.br/scripts/utms/latest.js"
          data-utmify-prevent-subids
          async
          defer
        />
        <style dangerouslySetInnerHTML={{ __html: F2_STYLES }} />
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "zv1azs99m6");
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
