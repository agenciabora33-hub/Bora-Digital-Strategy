import React, { useState, useEffect } from 'react';
import { MessageCircle, Menu, X, FileText, ChevronDown } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/content';

interface NavbarProps {
  onNavigateToPlanos?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToService?: (slug: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigateToPlanos,
  onNavigateToHome,
  onNavigateToService,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setServicesDropdownOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    targetId: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);

    if (window.location.pathname !== '/' && window.location.pathname !== '') {
      if (onNavigateToHome) {
        onNavigateToHome();
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        window.location.href = `/#${targetId}`;
      }
      return;
    }

    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleServiceClick = (slug: string) => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    if (onNavigateToService) {
      onNavigateToService(slug);
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#121417]/95 backdrop-blur-md border-b border-[#2A2E33] shadow-lg py-2'
          : 'bg-[#121417]/85 backdrop-blur-sm border-b border-stone-800/40 py-2'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2">
          {/* Logo & Brand Identity */}
          <a
            href="/"
            onClick={(e) => {
              if (onNavigateToHome) {
                e.preventDefault();
                onNavigateToHome();
              }
            }}
            className="flex items-center shrink-0 focus:outline-none focus:ring-2 focus:ring-[#FA842D] rounded-lg py-0.5"
            aria-label="Bora Digital Strategy - Voltar à página inicial"
          >
            <img
              src="/logo.webp"
              srcSet="/logo-147.webp 147w, /logo-210.webp 210w, /logo.webp 420w"
              sizes="(max-width: 639px) 147px, 210px"
              alt="Bora Digital Strategy"
              width={210}
              height={80}
              fetchPriority="high"
              decoding="async"
              className="nav-logo-img w-[147px] h-[56px] sm:w-[210px] sm:h-[80px] object-contain transition-transform duration-200 hover:scale-105"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navegação Principal"
            className="hidden md:flex items-center gap-1 bg-[#181B20]/90 backdrop-blur-md border border-stone-800 px-3 py-1.5 rounded-full text-xs font-semibold text-white shadow-sm relative"
          >
            <a
              href="#diferenciais"
              onClick={(e) => handleNavClick(e, 'diferenciais')}
              className="px-2.5 py-1 rounded-full text-white hover:bg-stone-800/80 transition-all"
            >
              Diferenciais
            </a>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                type="button"
                id="navbar-services-button"
                aria-expanded={servicesDropdownOpen}
                aria-controls="navbar-services-menu"
                onClick={() => setServicesDropdownOpen((prev) => !prev)}
                className="px-2.5 py-1 rounded-full text-white hover:bg-stone-800/80 transition-all flex items-center gap-1 cursor-pointer"
              >
                <span>Serviços</span>
                <ChevronDown
                  width={12}
                  height={12}
                  className={`w-3 h-3 text-[#FA842D] transition-transform ${
                    servicesDropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {servicesDropdownOpen && (
                <div
                  id="navbar-services-menu"
                  className="absolute top-full left-0 mt-1 w-68 bg-[#181B20] border border-stone-800 rounded-2xl p-2 shadow-2xl space-y-1 animate-fadeIn text-left z-50"
                >
                  <button
                    type="button"
                    onClick={(e) => handleNavClick(e, 'servicos')}
                    className="w-full text-left px-3 py-2 rounded-xl text-stone-100 hover:text-white hover:bg-stone-800/80 transition-colors block text-xs border-b border-stone-800/60 pb-2 cursor-pointer"
                  >
                    <span className="font-bold block text-orange-300">Ver Todos os Serviços</span>
                    <span className="text-[11px] text-stone-300">Visão geral na página inicial</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleServiceClick('criacao-de-sites')}
                    className="w-full text-left px-3 py-2 rounded-xl text-stone-100 hover:text-white hover:bg-stone-800/80 transition-colors block text-xs cursor-pointer"
                  >
                    <span className="font-bold block text-white">Criação de Sites</span>
                    <span className="text-[11px] text-stone-300">Mobile-First & Conversão no WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleServiceClick('google-meu-negocio')}
                    className="w-full text-left px-3 py-2 rounded-xl text-stone-100 hover:text-white hover:bg-stone-800/80 transition-colors block text-xs cursor-pointer"
                  >
                    <span className="font-bold block text-white">Google Meu Negócio</span>
                    <span className="text-[11px] text-stone-300">Top 3 no Google Maps Local</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleServiceClick('anuncio-patrocinado-google')}
                    className="w-full text-left px-3 py-2 rounded-xl text-stone-100 hover:text-white hover:bg-stone-800/80 transition-colors block text-xs cursor-pointer"
                  >
                    <span className="font-bold block text-white">Anúncios no Google Ads</span>
                    <span className="text-[11px] text-stone-300">Topo imediato com alto retorno</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleServiceClick('seo-aeo-sxo')}
                    className="w-full text-left px-3 py-2 rounded-xl text-stone-100 hover:text-white hover:bg-stone-800/80 transition-colors block text-xs cursor-pointer"
                  >
                    <span className="font-bold block text-white">SEO, AEO & SXO</span>
                    <span className="text-[11px] text-stone-300">Google orgânico & Respostas de IA</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleServiceClick('site-para-profissionais-liberais')}
                    className="w-full text-left px-3 py-2 rounded-xl text-stone-100 hover:text-white hover:bg-stone-800/80 transition-colors block text-xs border-t border-stone-800/60 pt-2 cursor-pointer"
                  >
                    <span className="font-bold block text-white">Profissionais Liberais</span>
                    <span className="text-[11px] text-stone-300">Médicos, Advogados & Consultores</span>
                  </button>
                </div>
              )}
            </div>

            <a
              href="/planos"
              onClick={(e) => {
                if (onNavigateToPlanos) {
                  e.preventDefault();
                  onNavigateToPlanos();
                } else {
                  handleNavClick(e, 'planos');
                }
              }}
              className="px-2.5 py-1 rounded-full text-white hover:bg-stone-800/80 transition-all flex items-center gap-1"
            >
              <span>Planos</span>
            </a>
            <a
              href="#simulador"
              onClick={(e) => handleNavClick(e, 'simulador')}
              className="px-2.5 py-1 rounded-full text-white hover:bg-stone-800/80 transition-all"
            >
              Simulador
            </a>
            <a
              href="#faq"
              onClick={(e) => handleNavClick(e, 'faq')}
              className="px-2.5 py-1 rounded-full text-white hover:bg-stone-800/80 transition-all"
            >
              FAQ
            </a>
          </nav>

          {/* Right Action: Direct WhatsApp & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <a
              id="navbar-whatsapp-button"
              href={buildWhatsAppUrl("Olá! Gostaria de conversar com a equipe da Bora Digital Strategy.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar com a Bora Digital Strategy pelo WhatsApp Oficial"
              className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-slate-950 font-bold px-3 py-2 sm:px-3.5 sm:py-2 rounded-xl text-xs transition-all shadow-md"
            >
              <MessageCircle
                width={16}
                height={16}
                className="w-4 h-4 fill-slate-950 text-slate-950 shrink-0"
                aria-hidden="true"
              />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-white hover:bg-stone-800 border border-stone-700 focus:outline-none focus:ring-2 focus:ring-[#FA842D] cursor-pointer"
              aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
            >
              {mobileMenuOpen ? (
                <X width={20} height={20} className="w-5 h-5 text-white" aria-hidden="true" />
              ) : (
                <Menu width={20} height={20} className="w-5 h-5 text-white" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation-menu"
            aria-label="Navegação Mobile"
            className="md:hidden mt-2 pt-2 pb-3 border-t border-stone-800/80 bg-[#15171B]/95 backdrop-blur-md rounded-2xl px-3 shadow-xl space-y-1 text-xs"
          >
            <a
              href="#diferenciais"
              onClick={(e) => handleNavClick(e, 'diferenciais')}
              className="block px-3 py-2 rounded-xl text-white hover:bg-stone-800/70 font-medium transition-colors"
            >
              • Diferenciais Competitivos
            </a>

            <div className="py-1 px-3 border-y border-stone-800/60 my-1 space-y-1">
              <p className="text-[11px] font-bold text-amber-300 uppercase tracking-wider mb-1">
                Páginas Dedicadas de Serviços:
              </p>
              <button
                type="button"
                onClick={() => handleServiceClick('criacao-de-sites')}
                className="w-full text-left block py-1.5 text-stone-200 hover:text-white cursor-pointer"
              >
                → Criação de Sites Profissionais
              </button>
              <button
                type="button"
                onClick={() => handleServiceClick('google-meu-negocio')}
                className="w-full text-left block py-1.5 text-stone-200 hover:text-white cursor-pointer"
              >
                → Google Meu Negócio (Google Maps)
              </button>
              <button
                type="button"
                onClick={() => handleServiceClick('anuncio-patrocinado-google')}
                className="w-full text-left block py-1.5 text-stone-200 hover:text-white cursor-pointer"
              >
                → Anúncios no Google Ads (Tráfego Pago)
              </button>
              <button
                type="button"
                onClick={() => handleServiceClick('seo-aeo-sxo')}
                className="w-full text-left block py-1.5 text-stone-200 hover:text-white cursor-pointer"
              >
                → SEO, AEO & SXO (Respostas de IA)
              </button>
              <button
                type="button"
                onClick={() => handleServiceClick('site-para-profissionais-liberais')}
                className="w-full text-left block py-1.5 text-stone-200 hover:text-white cursor-pointer"
              >
                → Sites para Profissionais Liberais
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateToPlanos?.();
              }}
              className="w-full text-left flex items-center justify-between px-3 py-2 rounded-xl text-white hover:bg-stone-800/70 font-bold transition-colors cursor-pointer"
            >
              <span>• Planos & Proposta Comercial</span>
              <FileText width={14} height={14} className="w-3.5 h-3.5 text-white" aria-hidden="true" />
            </button>
            <a
              href="#simulador"
              onClick={(e) => handleNavClick(e, 'simulador')}
              className="block px-3 py-2 rounded-xl text-white hover:bg-stone-800/70 font-medium transition-colors"
            >
              • Simulador de Potencial
            </a>
            <a
              href="#faq"
              onClick={(e) => handleNavClick(e, 'faq')}
              className="block px-3 py-2 rounded-xl text-white hover:bg-stone-800/70 font-medium transition-colors"
            >
              • Perguntas Frequentes (FAQ)
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};
