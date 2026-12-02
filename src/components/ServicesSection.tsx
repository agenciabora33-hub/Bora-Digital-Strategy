import React from 'react';
import { Globe, Target, MapPinned, Zap, ArrowRight, CheckCircle2, MessageCircle, Smartphone, ExternalLink } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/content';
import { TiltCard } from './3d/TiltCard';

interface ServicesSectionProps {
  onNavigateToService?: (slug: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onNavigateToService }) => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'site-profissional':
        return <Globe width={24} height={24} className="w-6 h-6 text-[#FA842D]" aria-hidden="true" />;
      case 'google-ads':
        return <Target width={24} height={24} className="w-6 h-6 text-emerald-400" aria-hidden="true" />;
      case 'google-meu-negocio':
        return <MapPinned width={24} height={24} className="w-6 h-6 text-amber-300" aria-hidden="true" />;
      default:
        return <Zap width={24} height={24} className="w-6 h-6 text-orange-300" aria-hidden="true" />;
    }
  };

  const getServiceSlug = (id: string): string => {
    switch (id) {
      case 'site-profissional':
        return 'criacao-de-sites';
      case 'google-ads':
        return 'anuncio-patrocinado-google';
      case 'google-meu-negocio':
        return 'google-meu-negocio';
      case 'seo-geo-sxo':
      default:
        return 'seo-aeo-sxo';
    }
  };

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="py-20 bg-[#121417] relative border-b border-stone-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-950/60 border border-orange-500/40 text-orange-200 text-xs font-semibold uppercase tracking-wider mb-3">
            <Smartphone width={16} height={16} className="w-4 h-4" aria-hidden="true" />
            <span>Soluções Mobile-First de Alta Conversão</span>
          </div>

          <h2
            id="servicos-heading"
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display"
          >
            Serviços Estratégicos para Sua Empresa Aparecer no Google
          </h2>

          <p className="mt-4 text-base sm:text-lg text-stone-200">
            Não criamos páginas estáticas sem vida. Estruturamos canais de aquisição ativa pensados para transformar pessoas que buscam no celular em conversas reais com sua equipe no WhatsApp.
          </p>
        </div>

        {/* 3D Services Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SERVICES.map((service) => {
            const serviceSlug = getServiceSlug(service.id);
            return (
              <TiltCard key={service.id} intensity={6} depth={15} className="h-full">
                <div className="bg-[#191C20]/90 rounded-3xl p-7 sm:p-8 border border-[#2D3238] hover:border-orange-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between h-full backdrop-blur-sm">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-center shadow-inner">
                        {getIcon(service.id)}
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-stone-800/90 text-orange-200 border border-stone-700">
                        {service.badge}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wide mb-1">
                      {service.headlineKeyword}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                      {service.title}
                    </h3>

                    <p className="text-sm sm:text-base text-stone-200 leading-relaxed mb-4">
                      {service.shortDescription}
                    </p>

                    <div className="bg-stone-900/80 rounded-xl p-3.5 border border-stone-800 mb-5 text-xs sm:text-sm text-stone-200">
                      <strong className="text-white block mb-1">Público recomendado:</strong>
                      {service.targetAudience}
                    </div>

                    <div className="space-y-2.5 mb-6">
                      <p className="text-xs uppercase tracking-wider text-stone-300 font-bold">
                        O que está incluso no projeto:
                      </p>
                      {service.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-200">
                          <CheckCircle2 width={16} height={16} className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="text-xs text-orange-200 bg-orange-950/30 border border-orange-800/40 p-3 rounded-lg mb-6">
                      <strong className="text-white">Objetivo final: </strong>
                      {service.conversionFocus}
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <a
                      href={`/${serviceSlug}`}
                      onClick={(e) => {
                        if (onNavigateToService) {
                          e.preventDefault();
                          onNavigateToService(serviceSlug);
                        }
                      }}
                      className="w-full flex items-center justify-center gap-2 bg-[#1E2228] hover:bg-[#252A32] border border-stone-700 hover:border-orange-500/60 text-white font-semibold py-3 px-4 rounded-xl text-xs sm:text-sm transition-all shadow-sm"
                    >
                      <span>Ver Página Completa & Detalhes do Serviço</span>
                      <ExternalLink width={14} height={14} className="w-3.5 h-3.5 text-[#FA842D]" aria-hidden="true" />
                    </a>

                    <a
                      href={buildWhatsAppUrl(service.whatsappPresetMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] active:scale-98 text-slate-950 font-bold py-3.5 px-5 rounded-xl text-sm sm:text-base transition-all shadow-md hover:shadow-emerald-500/20"
                    >
                      <MessageCircle width={20} height={20} className="w-5 h-5 fill-slate-950 text-slate-950 shrink-0" aria-hidden="true" />
                      <span>Pedir Orçamento Deste Serviço</span>
                      <ArrowRight width={16} height={16} className="w-4 h-4 text-slate-950 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Combo package banner */}
        <div className="mt-12 bg-gradient-to-r from-stone-900 via-orange-950/40 to-stone-900 border border-orange-500/30 rounded-2xl p-6 sm:p-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-wider font-bold text-amber-300">
              Estratégia 360º de Máxima Tração
            </span>
            <p className="text-xl sm:text-2xl font-bold text-white mt-1">
              Combo Completo: Site Profissional + Google Ads + Google Meu Negócio
            </p>
            <p className="text-sm text-gray-200 mt-2 max-w-2xl">
              A fórmula definitiva para empresas e profissionais liberais que querem dominar a primeira página do Google em Caxias do Sul e em todo o país simultaneamente.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl("Olá! Tenho interesse no Combo Completo (Site Profissional + Google Ads + Google Meu Negócio). Poderia me passar os detalhes?")}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-slate-950 font-extrabold px-6 py-3.5 rounded-xl text-sm transition-all shadow-lg active:scale-95"
          >
            <MessageCircle width={20} height={20} className="w-5 h-5 fill-slate-950 shrink-0" aria-hidden="true" />
            <span>Consultar Combo no WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
