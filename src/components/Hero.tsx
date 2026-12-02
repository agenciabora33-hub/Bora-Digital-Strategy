import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  ArrowRight,
  Award,
  TrendingUp,
  CheckCircle2,
  Search,
  MapPin,
  Sparkles,
  Zap,
  Globe,
  Flame,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/content';
import { TiltCard } from './3d/TiltCard';

// Lazy load Three.js 3D scene only on desktop after interaction or post-load idle
const Hero3DScene = React.lazy(() =>
  import('./3d/Hero3DScene').then((m) => ({ default: m.Hero3DScene }))
);

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'search' | 'maps' | 'whatsapp'>('search');
  const [shouldRender3D, setShouldRender3D] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    // On mobile (< 768px) or reduced-motion, never download/initialize WebGL or Three.js
    if (prefersReduced || isMobile) {
      return;
    }

    let triggered = false;
    let idleTimerId: number | null = null;
    let idleCallbackId: number | null = null;

    const enable3D = () => {
      if (triggered) return;
      if (window.innerWidth < 768) return;
      triggered = true;
      window.removeEventListener('pointerdown', enable3D);
      window.removeEventListener('scroll', enable3D);
      window.removeEventListener('keydown', enable3D);
      setShouldRender3D(true);
    };

    window.addEventListener('pointerdown', enable3D, { once: true, passive: true });
    window.addEventListener('scroll', enable3D, { once: true, passive: true });
    window.addEventListener('keydown', enable3D, { once: true, passive: true });

    const scheduleIdle3D = () => {
      idleTimerId = window.setTimeout(() => {
        const ric = (window as unknown as { requestIdleCallback?: (cb: () => void) => number })
          .requestIdleCallback;
        if (typeof ric === 'function') {
          idleCallbackId = ric(enable3D);
        } else {
          enable3D();
        }
      }, 3500);
    };

    if (document.readyState === 'complete') {
      scheduleIdle3D();
    } else {
      window.addEventListener('load', scheduleIdle3D, { once: true });
    }

    return () => {
      window.removeEventListener('pointerdown', enable3D);
      window.removeEventListener('scroll', enable3D);
      window.removeEventListener('keydown', enable3D);
      window.removeEventListener('load', scheduleIdle3D);
      if (idleTimerId !== null) clearTimeout(idleTimerId);
      const cic = (window as unknown as { cancelIdleCallback?: (id: number) => void })
        .cancelIdleCallback;
      if (idleCallbackId !== null && typeof cic === 'function') {
        cic(idleCallbackId);
      }
    };
  }, []);

  return (
    <section
      id="hero-section"
      aria-labelledby="hero-heading"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden border-b border-stone-800/80"
    >
      {/* Lightweight CSS/SVG Backdrop (Active immediately on mobile & reduced-motion, and before 3D loads on desktop) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <svg
          width="1440"
          height="900"
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover opacity-30"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="heroBgOrb1" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#4285F4" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#121417" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="heroBgOrb2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FA842D" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#121417" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="1050" cy="400" r="380" fill="url(#heroBgOrb1)" />
          <circle cx="380" cy="300" r="320" fill="url(#heroBgOrb2)" />
          <ellipse cx="1050" cy="400" rx="300" ry="110" stroke="#4285F4" strokeOpacity="0.22" strokeWidth="1.2" transform="rotate(-18 1050 400)" />
          <ellipse cx="1050" cy="400" rx="220" ry="85" stroke="#FA842D" strokeOpacity="0.2" strokeWidth="1.2" transform="rotate(24 1050 400)" />
        </svg>
      </div>

      {/* Lazy-Loaded Desktop 3D WebGL Scene */}
      {shouldRender3D && (
        <React.Suspense fallback={null}>
          <div className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-0">
            <Hero3DScene className="w-full h-full" />
          </div>
        </React.Suspense>
      )}

      {/* Ambient Light Glows */}
      <div className="hidden sm:block absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[520px] bg-[#4285F4]/10 blur-[130px] rounded-full pointer-events-none -z-10" aria-hidden="true" />
      <div className="hidden sm:block absolute top-1/4 right-8 w-[360px] h-[360px] bg-[#EA4335]/08 blur-[120px] rounded-full pointer-events-none -z-10" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: High-Converting Copy & Direct Action */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#FA842D] mb-4 tracking-wide uppercase">
              <Award width={16} height={16} className="w-4 h-4 text-[#FA842D]" aria-hidden="true" />
              <span>Certificações Oficiais Google & IBM</span>
            </div>

            <h1
              id="hero-heading"
              className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-white leading-[1.14] font-display"
            >
              Especialistas em dar{' '}
              <span className="relative inline-block">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 via-[#FA842D] to-amber-300">
                  máxima visibilidade
                </span>
                <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-[#FA842D] to-transparent rounded-full opacity-80" aria-hidden="true" />
              </span>{' '}
              a negócios locais para gerar mais clientes, vendas, agendamentos e dinheiro.
            </h1>

            <p className="mt-5 text-base sm:text-lg lg:text-xl text-stone-200 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Com <strong className="text-white font-semibold">atendimento global</strong> e sede em{' '}
              <strong className="text-white font-semibold">Caxias do Sul/RS</strong>, desenvolvemos sites mobile-first de conversão imediata, campanhas lucrativas no{' '}
              <strong className="text-white font-semibold">Google Ads</strong> e dominância no{' '}
              <strong className="text-white font-semibold">Google Meu Negócio</strong> para transformar quem busca em dinheiro no seu caixa.
            </p>

            {/* Benefit Checkmarks */}
            <div className="mt-6 flex flex-wrap justify-center lg:justify-start items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-stone-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 width={16} height={16} className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Atendimento Global com Sede em Caxias do Sul</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 width={16} height={16} className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Mais Vendas, Agendamentos & Dinheiro no Caixa</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 width={16} height={16} className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Visibilidade Máxima no Google & Maps</span>
              </div>
            </div>

            {/* Dual CTAs */}
            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4">
              <a
                id="hero-primary-cta"
                href={buildWhatsAppUrl("Olá! Quero dar máxima visibilidade ao meu negócio local e gerar mais clientes, agendamentos, vendas e faturamento. Poderia me apresentar uma proposta?")}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20ba59] active:scale-98 text-slate-950 font-extrabold text-base sm:text-lg px-8 py-4.5 rounded-2xl shadow-[0_12px_30px_-5px_rgba(37,211,102,0.35)] hover:shadow-[0_18px_35px_-5px_rgba(37,211,102,0.45)] transition-all duration-200 animate-whatsapp-pulse cursor-pointer border border-emerald-400/40"
              >
                <MessageCircle width={24} height={24} className="w-6 h-6 fill-slate-950 text-slate-950 transition-transform group-hover:scale-110 shrink-0" aria-hidden="true" />
                <span>Gerar Mais Clientes & Vendas no WhatsApp</span>
                <ArrowRight width={20} height={20} className="w-5 h-5 text-slate-950 transition-transform group-hover:translate-x-1 shrink-0" aria-hidden="true" />
              </a>

              <a
                id="hero-secondary-cta"
                href="#simulador"
                className="inline-flex items-center justify-center gap-2.5 bg-[#1B1E23] hover:bg-[#22272E] border border-stone-700/80 hover:border-orange-500/60 text-white font-semibold text-base px-6 py-4.5 rounded-2xl transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/10"
              >
                <Search width={20} height={20} className="w-5 h-5 text-[#FA842D] shrink-0" aria-hidden="true" />
                <span>Simular Visibilidade e Agendamentos</span>
              </a>
            </div>

            {/* Live Response Guarantee */}
            <div className="mt-5 flex items-center justify-center lg:justify-start gap-2.5 text-xs text-stone-300">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span>
                Atendimento global online agora: resposta em menos de 5 min via WhatsApp Oficial
              </span>
            </div>

            {/* Quick Proof Metrics Strip */}
            <div className="mt-10 max-w-xl mx-auto bg-stone-900/70 backdrop-blur-md border border-stone-800/90 rounded-2xl p-4 sm:p-5 shadow-xl shadow-black/30">
              <div className="grid grid-cols-3 divide-x divide-stone-800/90 text-center">
                <div className="px-2 sm:px-3">
                  <div className="flex items-center justify-center gap-1.5 text-amber-300 mb-1">
                    <TrendingUp width={16} height={16} className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                    <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-display tracking-tight">+340%</span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-stone-100 font-semibold leading-tight">Vendas & Clientes</p>
                  <p className="text-[10px] text-stone-300 hidden sm:block mt-0.5">Mais Dinheiro no Caixa</p>
                </div>
                <div className="px-2 sm:px-3">
                  <div className="flex items-center justify-center gap-1.5 text-emerald-400 mb-1">
                    <MapPin width={16} height={16} className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                    <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-display tracking-tight">Top 1</span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-stone-100 font-semibold leading-tight">Visibilidade Local</p>
                  <p className="text-[10px] text-stone-300 hidden sm:block mt-0.5">Google Maps & Busca</p>
                </div>
                <div className="px-2 sm:px-3">
                  <div className="flex items-center justify-center gap-1.5 text-[#FA842D] mb-1">
                    <Globe width={16} height={16} className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                    <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-display tracking-tight">Global</span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-stone-100 font-semibold leading-tight">Atendimento Global</p>
                  <p className="text-[10px] text-stone-300 hidden sm:block mt-0.5">Sede Caxias do Sul/RS</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Showcase Card */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative z-20 w-full max-w-md">
              <TiltCard intensity={10} depth={20} className="w-full">
                <div className="glass-panel-3d rounded-3xl p-6 sm:p-7 relative overflow-hidden border border-stone-700/60 shadow-2xl">
                  {/* Top Bar with Interactive Tabs */}
                  <div className="flex items-center justify-between pb-4 border-b border-stone-800/90 gap-2">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-3 h-3 rounded-full bg-red-500/80" />
                      <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                      <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    </div>

                    <div
                      role="tablist"
                      aria-label="Simulação de posicionamento digital"
                      className="flex items-center bg-stone-900/90 p-1 rounded-xl border border-stone-800 text-[11px] font-bold"
                    >
                      <button
                        type="button"
                        id="hero-tab-search"
                        role="tab"
                        aria-selected={activeTab === 'search'}
                        aria-controls="hero-tabpanel-search"
                        onClick={() => setActiveTab('search')}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          activeTab === 'search'
                            ? 'bg-[#FA842D] text-slate-950 font-extrabold shadow-sm'
                            : 'text-stone-300 hover:text-white'
                        }`}
                      >
                        Google
                      </button>
                      <button
                        type="button"
                        id="hero-tab-maps"
                        role="tab"
                        aria-selected={activeTab === 'maps'}
                        aria-controls="hero-tabpanel-maps"
                        onClick={() => setActiveTab('maps')}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          activeTab === 'maps'
                            ? 'bg-[#FA842D] text-slate-950 font-extrabold shadow-sm'
                            : 'text-stone-300 hover:text-white'
                        }`}
                      >
                        Maps
                      </button>
                      <button
                        type="button"
                        id="hero-tab-whatsapp"
                        role="tab"
                        aria-selected={activeTab === 'whatsapp'}
                        aria-controls="hero-tabpanel-whatsapp"
                        onClick={() => setActiveTab('whatsapp')}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          activeTab === 'whatsapp'
                            ? 'bg-[#25D366] text-slate-950 font-extrabold shadow-sm'
                            : 'text-stone-300 hover:text-white'
                        }`}
                      >
                        WhatsApp
                      </button>
                    </div>
                  </div>

                  {/* Tab 1: Google Search */}
                  {activeTab === 'search' && (
                    <div
                      id="hero-tabpanel-search"
                      role="tabpanel"
                      aria-labelledby="hero-tab-search"
                      className="mt-5 space-y-4 animate-fadeIn"
                    >
                      <div className="bg-stone-900/90 rounded-xl p-3 border border-stone-800 flex items-center gap-2.5">
                        <Search width={16} height={16} className="w-4 h-4 text-stone-300 shrink-0" aria-hidden="true" />
                        <span className="text-xs text-stone-200 font-mono">
                          "seu serviço + sua cidade (ex: clínica, advocacia, comércio)"
                        </span>
                      </div>

                      <div className="bg-[#121417] p-4 rounded-2xl border border-orange-500/40 shadow-lg space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-[#FA842D] flex items-center gap-1">
                            <Sparkles width={12} height={12} className="w-3 h-3 shrink-0" aria-hidden="true" /> Patrocinado · 1º Resultado da Cidade
                          </span>
                          <span className="text-[10px] font-mono bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 px-2 py-0.5 rounded">
                            CTR 19.8%
                          </span>
                        </div>
                        <p className="text-sm font-bold text-white">
                          Sua Empresa no Topo do Google na Sua Região
                        </p>
                        <p className="text-xs text-stone-200 leading-relaxed">
                          Receba mais pedidos de orçamento e agendamentos direto no WhatsApp. Especialistas em colocar negócios locais em 1º lugar com atendimento global.
                        </p>
                        <div className="pt-2 flex items-center gap-2 text-[11px] text-stone-300">
                          <span className="text-emerald-400 font-medium">✓ Carregamento 0.4s</span>
                          <span aria-hidden="true">·</span>
                          <span>✓ Mais Vendas & Faturamento</span>
                        </div>
                      </div>

                      <div className="p-3 bg-stone-900/60 rounded-xl border border-stone-800 text-xs text-stone-200 flex items-center justify-between">
                        <span>Pessoas buscando na sua cidade:</span>
                        <strong className="text-white font-mono">+2.500 buscas/mês</strong>
                      </div>
                    </div>
                  )}

                  {/* Tab 2: Google Maps */}
                  {activeTab === 'maps' && (
                    <div
                      id="hero-tabpanel-maps"
                      role="tabpanel"
                      aria-labelledby="hero-tab-maps"
                      className="mt-5 space-y-4 animate-fadeIn"
                    >
                      <div className="bg-[#121417] p-4 rounded-2xl border border-orange-500/40 shadow-lg">
                        <div className="flex items-start gap-3">
                          <div className="w-11 h-11 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-300 font-extrabold shrink-0">
                            TOP 1
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-bold text-white leading-tight">
                              Seu Negócio Local em Destaque
                            </p>
                            <p className="text-xs text-[#FA842D] font-medium mt-0.5">
                              Ficha Verificada & Otimizada no Google Maps
                            </p>
                            <div className="flex items-center gap-1.5 mt-1 text-xs text-amber-300 font-semibold">
                              <span>5.0</span>
                              <span aria-label="5 de 5 estrelas">★★★★★</span>
                              <span className="text-stone-300 font-normal">(Avaliações Verificadas)</span>
                            </div>
                            <p className="text-[11px] text-stone-300 mt-1">
                              Sua Cidade & Região • Atendimento Físico e Online
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-stone-800 grid grid-cols-2 gap-2 text-center text-xs">
                          <div className="bg-stone-900/80 p-2 rounded-lg border border-stone-800">
                            <span className="text-[10px] text-stone-300 block">Posicionamento:</span>
                            <strong className="text-emerald-400">1º Lugar no Google Maps</strong>
                          </div>
                          <div className="bg-stone-900/80 p-2 rounded-lg border border-stone-800">
                            <span className="text-[10px] text-stone-300 block">Resultado:</span>
                            <strong className="text-white">Mais Ligações & Rotas</strong>
                          </div>
                        </div>
                      </div>

                      <div className="p-3 bg-stone-900/60 rounded-xl border border-stone-800 text-xs text-stone-200">
                        <strong className="text-white block mb-0.5">Vantagem de Visibilidade:</strong>
                        Negócios locais com mapa otimizado recebem até{' '}
                        <span className="text-emerald-400 font-bold">5x mais agendamentos e clientes presenciais</span>.
                      </div>
                    </div>
                  )}

                  {/* Tab 3: WhatsApp */}
                  {activeTab === 'whatsapp' && (
                    <div
                      id="hero-tabpanel-whatsapp"
                      role="tabpanel"
                      aria-labelledby="hero-tab-whatsapp"
                      className="mt-5 space-y-3 animate-fadeIn"
                    >
                      <div className="bg-stone-900/90 rounded-2xl rounded-tl-sm p-3.5 border border-stone-800 text-xs space-y-1 max-w-[90%]">
                        <p className="text-[10px] text-emerald-400 font-bold">Novo Cliente (via Google Search):</p>
                        <p className="text-stone-100">
                          "Olá! Vi a sua empresa no topo do Google e gostaria de fazer um agendamento para esta semana."
                        </p>
                        <span className="text-[10px] text-stone-300 block text-right font-mono">14:32</span>
                      </div>

                      <div className="bg-emerald-950/60 rounded-2xl rounded-tr-sm p-3.5 border border-emerald-800/60 text-xs space-y-1 max-w-[90%] ml-auto text-right">
                        <p className="text-[10px] text-emerald-300 font-bold">Seu WhatsApp Comercial:</p>
                        <p className="text-emerald-100 text-left">
                          "Olá! Perfeito, temos horários disponíveis para você. Vamos confirmar seu agendamento?"
                        </p>
                        <span className="text-[10px] text-emerald-300 block text-right font-mono">14:33 · Venda Fechada</span>
                      </div>

                      <div className="pt-2">
                        <a
                          href={buildWhatsAppUrl("Olá! Quero esse fluxo diário de novos clientes, agendamentos e vendas no WhatsApp da minha empresa.")}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-slate-950 font-bold py-2.5 px-4 rounded-xl text-xs transition-all shadow-md active:scale-95"
                        >
                          <MessageCircle width={16} height={16} className="w-4 h-4 fill-slate-950 shrink-0" aria-hidden="true" />
                          <span>Quero Esse Volume de Vendas no Meu WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Micro Footer Inside Card */}
                  <div className="mt-5 pt-3 border-t border-stone-800/80 flex items-center justify-between text-[11px] text-stone-300">
                    <span className="flex items-center gap-1.5 text-stone-200">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                      Motor de Aquisição Ativa
                    </span>
                    <a
                      href={buildWhatsAppUrl("Olá! Gostaria de falar sobre a estratégia da minha empresa.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FA842D] hover:underline font-semibold"
                    >
                      Ver Demonstração &rarr;
                    </a>
                  </div>
                </div>
              </TiltCard>

              {/* Floating Satellite Badge 1 */}
              <div className="absolute -top-3.5 -right-2 sm:-top-5 sm:-right-5 z-30 flex items-center gap-2 sm:gap-2.5 bg-[#181B20]/95 border border-emerald-500/40 px-2.5 py-1.5 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl shadow-[0_12px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(16,185,129,0.12)] backdrop-blur-md animate-float-medium pointer-events-none select-none">
                <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
                  <Zap width={16} height={16} className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="text-[9px] sm:text-[10px] text-stone-300 uppercase font-bold tracking-wider">Velocidade</p>
                  <p className="text-[11px] sm:text-[13px] font-extrabold text-white tracking-tight">0.4s Core Web Vitals</p>
                </div>
              </div>

              {/* Floating Satellite Badge 2 */}
              <div className="absolute -bottom-3.5 left-2 sm:-bottom-5 sm:left-3 lg:-left-6 z-30 flex items-center gap-2 sm:gap-2.5 bg-[#181B20]/95 border border-orange-500/40 px-2.5 py-1.5 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl shadow-[0_12px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(250,132,45,0.12)] backdrop-blur-md animate-float-reverse pointer-events-none select-none">
                <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-gradient-to-br from-orange-500/25 to-amber-500/15 border border-orange-500/30 text-[#FA842D] flex items-center justify-center shrink-0">
                  <Flame width={16} height={16} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FA842D]" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="text-[9px] sm:text-[10px] text-stone-300 uppercase font-bold tracking-wider">Retorno</p>
                  <p className="text-[11px] sm:text-[13px] font-extrabold text-white tracking-tight flex items-center gap-1 sm:gap-1.5">
                    <span>+340% Clientes</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
