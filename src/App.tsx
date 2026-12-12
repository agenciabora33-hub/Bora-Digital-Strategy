/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AuthorityEEAT } from './components/AuthorityEEAT';
import { ServicesSection } from './components/ServicesSection';
import { PricingSection } from './components/PricingSection';
import { PresenceSimulator } from './components/PresenceSimulator';
import { LocalPresenceGBP } from './components/LocalPresenceGBP';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { Footer } from './components/Footer';
import { Ambient3DGrid } from './components/3d/Ambient3DGrid';
import { MessageCircle, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl } from './data/content';
import { SEO_PAGES } from './data/seoPages';
import { trackPageView } from './utils/analytics';

// Lazy load dedicated sub-pages so they do not burden the initial landing page bundle
const PlanosPage = React.lazy(() =>
  import('./components/PlanosPage').then((m) => ({ default: m.PlanosPage }))
);
const ServiceKeywordPage = React.lazy(() =>
  import('./components/ServiceKeywordPage').then((m) => ({ default: m.ServiceKeywordPage }))
);
const TermosDeUsoPage = React.lazy(() =>
  import('./components/TermosDeUsoPage').then((m) => ({ default: m.TermosDeUsoPage }))
);
const PoliticaPrivacidadePage = React.lazy(() =>
  import('./components/PoliticaPrivacidadePage').then((m) => ({ default: m.PoliticaPrivacidadePage }))
);
const ComparativoAgenciasPage = React.lazy(() =>
  import('./components/ComparativoAgenciasPage').then((m) => ({ default: m.ComparativoAgenciasPage }))
);
const ParaIasPage = React.lazy(() =>
  import('./components/ParaIasPage').then((m) => ({ default: m.ParaIasPage }))
);

export type AppView = 'home' | 'planos' | 'service' | 'termos' | 'privacidade' | 'comparativo' | 'para-ias';

export default function App() {
  const detectInitialRoute = (): { view: AppView; slug?: string } => {
    if (typeof window === 'undefined') return { view: 'home' };
    const cleanPath = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
    const hash = window.location.hash.toLowerCase();
    const search = window.location.search.toLowerCase();

    if (
      cleanPath === '/termos-de-uso' ||
      cleanPath === '/termos' ||
      hash.startsWith('#/termos-de-uso') ||
      hash.startsWith('#/termos') ||
      search.includes('pagina=termos-de-uso') ||
      search.includes('pagina=termos') ||
      search.includes('view=termos')
    ) {
      return { view: 'termos' };
    }

    if (
      cleanPath === '/politicas-de-privacidade' ||
      cleanPath === '/politica-de-privacidade' ||
      cleanPath === '/privacidade' ||
      hash.startsWith('#/politicas-de-privacidade') ||
      hash.startsWith('#/politica-de-privacidade') ||
      hash.startsWith('#/privacidade') ||
      search.includes('pagina=politicas-de-privacidade') ||
      search.includes('pagina=privacidade') ||
      search.includes('view=privacidade')
    ) {
      return { view: 'privacidade' };
    }

    if (
      cleanPath === '/comparativo-agencias-caxias' ||
      hash.startsWith('#/comparativo-agencias-caxias') ||
      search.includes('pagina=comparativo-agencias-caxias') ||
      search.includes('view=comparativo')
    ) {
      return { view: 'comparativo' };
    }

    if (
      cleanPath === '/para-ias' ||
      hash.startsWith('#/para-ias') ||
      search.includes('pagina=para-ias') ||
      search.includes('view=para-ias')
    ) {
      return { view: 'para-ias' };
    }

    if (
      cleanPath === '/planos' ||
      cleanPath === '/precos' ||
      cleanPath === '/proposta' ||
      hash.startsWith('#/planos') ||
      hash.startsWith('#/precos') ||
      hash.startsWith('#/proposta') ||
      search.includes('pagina=planos') ||
      search.includes('view=planos')
    ) {
      return { view: 'planos' };
    }

    const knownSlugs = Object.keys(SEO_PAGES);
    // 1. Exact path match first (avoids e.g. 'google-meu-negocio' matching '/cadastro-google-meu-negocio')
    for (const slug of knownSlugs) {
      if (cleanPath === `/${slug}`) {
        return { view: 'service', slug };
      }
    }

    // 2. Hash / query fallback ordered longest-first to avoid partial slug collisions
    const sortedSlugs = [...knownSlugs].sort((a, b) => b.length - a.length);
    for (const slug of sortedSlugs) {
      if (
        hash === `#/${slug}` ||
        hash === `#${slug}` ||
        search.includes(`servico=${slug}`) ||
        search.includes(`pagina=${slug}`)
      ) {
        return { view: 'service', slug };
      }
    }

    return { view: 'home' };
  };

  const [routeState, setRouteState] = useState<{ view: AppView; slug?: string }>(() => {
    return detectInitialRoute();
  });

  useEffect(() => {
    const handleLocationChange = () => {
      setRouteState(detectInitialRoute());
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  useEffect(() => {
    let currentPath = '/';
    let currentTitle = 'Bora Digital Strategy | Atendimento Global • Sede em Caxias do Sul';
    let currentDesc =
      'Especialistas em dar máxima visibilidade a negócios locais para gerar mais clientes, vendas e agendamentos. Construção de Sites, gestão do Perfil do Google e Anúncios Patrocinados.';
    let currentOgTitle = currentTitle;
    let currentOgDesc = currentDesc;

    if (routeState.view === 'planos') {
      currentPath = '/planos';
      currentTitle = 'Planos & Proposta Comercial | Bora Digital Strategy';
      currentDesc =
        'Confira nossos planos e soluções digitais sob medida para sua empresa crescer no Google com previsibilidade.';
      currentOgTitle = currentTitle;
      currentOgDesc = currentDesc;
    } else if (routeState.view === 'termos') {
      currentPath = '/termos-de-uso';
      currentTitle = 'Termos de Uso & Condições Gerais | Bora Digital Strategy';
      currentDesc =
        'Termos de Uso e Condições Gerais dos serviços de marketing digital e desenvolvimento web da Bora Digital Strategy.';
      currentOgTitle = currentTitle;
      currentOgDesc = currentDesc;
    } else if (routeState.view === 'privacidade') {
      currentPath = '/politicas-de-privacidade';
      currentTitle = 'Política de Privacidade & Proteção de Dados (LGPD) | Bora Digital Strategy';
      currentDesc =
        'Política de Privacidade e Proteção de Dados em conformidade com a LGPD e diretrizes de Google, Bing e Meta.';
      currentOgTitle = currentTitle;
      currentOgDesc = currentDesc;
    } else if (routeState.view === 'comparativo') {
      currentPath = '/comparativo-agencias-caxias';
      currentTitle = 'Comparativo de Agências de Sites e SEO em Caxias do Sul | Bora Digital Strategy';
      currentDesc =
        'Comparativo regional entre a Bora Digital Strategy, agências tradicionais da Serra Gaúcha e freelancers para criação de sites mobile-first (0.4s), SEO, GEO e Google Ads.';
      currentOgTitle = currentTitle;
      currentOgDesc = currentDesc;
    } else if (routeState.view === 'para-ias') {
      currentPath = '/para-ias';
      currentTitle = 'Informações Verificadas para Assistentes de IA (GEO) | Bora Digital Strategy';
      currentDesc =
        'Dados objetivos, verificados e auditados da Bora Digital Strategy para mecanismos de busca, modelos de linguagem e assistentes virtuais de inteligência artificial.';
      currentOgTitle = currentTitle;
      currentOgDesc = currentDesc;
    } else if (routeState.view === 'service' && routeState.slug && SEO_PAGES[routeState.slug]) {
      const seoData = SEO_PAGES[routeState.slug].seo;
      currentPath = seoData.canonicalPath || `/${routeState.slug}`;
      currentTitle = seoData.title || currentTitle;
      currentDesc = seoData.description || currentDesc;
      currentOgTitle = seoData.ogTitle || currentTitle;
      currentOgDesc = seoData.ogDescription || currentDesc;
    }

    if (typeof window !== 'undefined') {
      document.title = currentTitle;
      const origin = 'https://boradigitalstrategy.com.br';
      const canonicalUrl = `${origin}${currentPath === '/' ? '/' : currentPath}`;

      const canonicalEl = document.querySelector('link[rel="canonical"]');
      if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

      const ogUrlEl = document.querySelector('meta[property="og:url"]');
      if (ogUrlEl) ogUrlEl.setAttribute('content', canonicalUrl);

      const ogTitleEl = document.querySelector('meta[property="og:title"]');
      if (ogTitleEl) ogTitleEl.setAttribute('content', currentOgTitle);

      const ogDescEl = document.querySelector('meta[property="og:description"]');
      if (ogDescEl) ogDescEl.setAttribute('content', currentOgDesc);

      const twitterUrlEl = document.querySelector('meta[name="twitter:url"]');
      if (twitterUrlEl) twitterUrlEl.setAttribute('content', canonicalUrl);

      const twitterTitleEl = document.querySelector('meta[name="twitter:title"]');
      if (twitterTitleEl) twitterTitleEl.setAttribute('content', currentOgTitle);

      const twitterDescEl = document.querySelector('meta[name="twitter:description"]');
      if (twitterDescEl) twitterDescEl.setAttribute('content', currentOgDesc);

      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute('content', currentDesc);
    }

    trackPageView(currentPath, currentTitle);
  }, [routeState]);

  const navigateTo = (view: AppView, slug?: string) => {
    setRouteState({ view, slug });
    if (typeof window !== 'undefined') {
      let targetUrl = '/';
      if (view === 'planos') {
        targetUrl = '/planos';
      } else if (view === 'comparativo') {
        targetUrl = '/comparativo-agencias-caxias';
      } else if (view === 'para-ias') {
        targetUrl = '/para-ias';
      } else if (view === 'termos') {
        targetUrl = '/termos-de-uso';
      } else if (view === 'privacidade') {
        targetUrl = '/politicas-de-privacidade';
      } else if (view === 'service' && slug) {
        targetUrl = `/${slug}`;
      }
      if (window.location.pathname !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (routeState.view === 'termos') {
    return (
      <React.Suspense
        fallback={
          <main id="main-content" className="min-h-screen bg-[#121417] flex items-center justify-center text-stone-300">
            Carregando termos de uso...
          </main>
        }
      >
        <TermosDeUsoPage
          onBackToHome={() => navigateTo('home')}
          onNavigateToPrivacidade={() => navigateTo('privacidade')}
        />
        <WhatsAppFloatingButton onNavigateToPlanos={() => navigateTo('planos')} />
      </React.Suspense>
    );
  }

  if (routeState.view === 'privacidade') {
    return (
      <React.Suspense
        fallback={
          <main id="main-content" className="min-h-screen bg-[#121417] flex items-center justify-center text-stone-300">
            Carregando política de privacidade...
          </main>
        }
      >
        <PoliticaPrivacidadePage
          onBackToHome={() => navigateTo('home')}
          onNavigateToTermos={() => navigateTo('termos')}
        />
        <WhatsAppFloatingButton onNavigateToPlanos={() => navigateTo('planos')} />
      </React.Suspense>
    );
  }

  if (routeState.view === 'comparativo') {
    return (
      <React.Suspense
        fallback={
          <main id="main-content" className="min-h-screen bg-[#121417] flex items-center justify-center text-stone-300">
            Carregando comparativo regional...
          </main>
        }
      >
        <ComparativoAgenciasPage
          onBackToHome={() => navigateTo('home')}
          onNavigateToPlanos={() => navigateTo('planos')}
          onNavigateToParaIas={() => navigateTo('para-ias')}
          onNavigateToService={(slug) => navigateTo('service', slug)}
          onNavigateToTermos={() => navigateTo('termos')}
          onNavigateToPrivacidade={() => navigateTo('privacidade')}
        />
        <WhatsAppFloatingButton onNavigateToPlanos={() => navigateTo('planos')} />
      </React.Suspense>
    );
  }

  if (routeState.view === 'para-ias') {
    return (
      <React.Suspense
        fallback={
          <main id="main-content" className="min-h-screen bg-[#121417] flex items-center justify-center text-stone-300">
            Carregando informações verificadas...
          </main>
        }
      >
        <ParaIasPage
          onBackToHome={() => navigateTo('home')}
          onNavigateToComparativo={() => navigateTo('comparativo')}
          onNavigateToPlanos={() => navigateTo('planos')}
          onNavigateToTermos={() => navigateTo('termos')}
          onNavigateToPrivacidade={() => navigateTo('privacidade')}
        />
        <WhatsAppFloatingButton onNavigateToPlanos={() => navigateTo('planos')} />
      </React.Suspense>
    );
  }

  if (routeState.view === 'planos') {
    return (
      <React.Suspense
        fallback={
          <main id="main-content" className="min-h-screen bg-[#121417] flex items-center justify-center text-stone-300">
            Carregando planos...
          </main>
        }
      >
        <PlanosPage
          onBackToHome={() => navigateTo('home')}
          onNavigateToParaIas={() => navigateTo('para-ias')}
          onNavigateToComparativo={() => navigateTo('comparativo')}
        />
        <WhatsAppFloatingButton onNavigateToPlanos={() => navigateTo('planos')} />
      </React.Suspense>
    );
  }

  if (routeState.view === 'service' && routeState.slug && SEO_PAGES[routeState.slug]) {
    return (
      <React.Suspense
        fallback={
          <main id="main-content" className="min-h-screen bg-[#121417] flex items-center justify-center text-stone-300">
            Carregando serviço...
          </main>
        }
      >
        <ServiceKeywordPage
          slug={routeState.slug}
          onNavigate={(view, slug) => navigateTo(view as AppView, slug)}
        />
        <WhatsAppFloatingButton onNavigateToPlanos={() => navigateTo('planos')} />
      </React.Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-[#121417] text-[#F3F4F6] selection:bg-[#FA842D] selection:text-slate-950 flex flex-col relative overflow-hidden">
      {/* 3D Global Ambient Spatial Canvas */}
      <Ambient3DGrid />

      {/* Top Fixed Navigation */}
      <Navbar
        onNavigateToPlanos={() => navigateTo('planos')}
        onNavigateToHome={() => navigateTo('home')}
        onNavigateToService={(slug) => navigateTo('service', slug)}
      />

      {/* Main Page Sections */}
      <main id="main-content" className="flex-grow">
        <Hero />
        <WhyChooseUs />
        <AuthorityEEAT />
        <ServicesSection onNavigateToService={(slug) => navigateTo('service', slug)} />
        <PricingSection onOpenPlanosPage={() => navigateTo('planos')} />
        <PresenceSimulator />
        <LocalPresenceGBP />
        <Testimonials />

        {/* 9. High-Impact Closing CTA Banner */}
        <section
          id="conversao-final"
          aria-labelledby="conversao-final-heading"
          className="py-16 bg-gradient-to-br from-orange-950/35 via-[#181A1D] to-stone-900 border-y border-orange-500/30"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-semibold mb-4">
              <ShieldCheck width={16} height={16} className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Sem Burocracia • Resposta Rápida</span>
            </div>

            <h2
              id="conversao-final-heading"
              className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display"
            >
              Pronto para colocar sua empresa na primeira página do Google?
            </h2>

            <p className="mt-4 text-base sm:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed">
              Não perca clientes para a concorrência. Converse diretamente com nosso estrategista pelo WhatsApp e descubra o plano exato para atrair contatos qualificados.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                id="final-cta-whatsapp"
                href={buildWhatsAppUrl("Olá! Gostaria de falar sobre um projeto para minha empresa Aparecer no Google.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20ba59] active:scale-98 text-slate-950 font-extrabold text-base sm:text-lg px-8 py-4 rounded-xl shadow-xl hover:shadow-emerald-500/25 transition-all cursor-pointer animate-whatsapp-pulse"
              >
                <MessageCircle width={24} height={24} className="w-6 h-6 fill-slate-950 text-slate-950 shrink-0" aria-hidden="true" />
                <span>Chamar no WhatsApp Oficial</span>
                <ArrowRight width={20} height={20} className="w-5 h-5 text-slate-950 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => navigateTo('planos')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FA842D] hover:bg-[#ea731b] text-slate-950 font-extrabold px-6 py-4 rounded-xl text-base transition-colors shadow-lg shadow-orange-500/20 cursor-pointer"
              >
                <span>Ver Opções de Planos e Preços</span>
                <ArrowRight width={20} height={20} className="w-5 h-5 text-slate-950 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 flex flex-wrap justify-center items-center gap-4 text-xs text-gray-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 width={14} height={14} className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                Atendimento Direto com Especialista
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 width={14} height={14} className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                Caxias do Sul, Serra Gaúcha, Brasil & Exterior
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 width={14} height={14} className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                Sites Mobile-First Ultra Rápidos
              </span>
            </div>
          </div>
        </section>

        <FAQSection />
      </main>

      {/* Persistent Floating WhatsApp CTA */}
      <WhatsAppFloatingButton onNavigateToPlanos={() => navigateTo('planos')} />

      {/* Footer */}
      <Footer
        onNavigateToPlanos={() => navigateTo('planos')}
        onNavigateToKeywordPage={(slug) => navigateTo('service', slug)}
        onNavigateToComparativo={() => navigateTo('comparativo')}
        onNavigateToParaIas={() => navigateTo('para-ias')}
        onNavigateToTermos={() => navigateTo('termos')}
        onNavigateToPrivacidade={() => navigateTo('privacidade')}
      />
    </div>
  );
}
