import React, { useState } from 'react';
import { Calculator, ArrowRight, MessageCircle, Sparkles, Building, Stethoscope, Scale, Briefcase, Store } from 'lucide-react';
import { BUSINESS_SEGMENTS, buildWhatsAppUrl } from '../data/content';
import { TiltCard } from './3d/TiltCard';

export const PresenceSimulator: React.FC = () => {
  const [selectedSegmentId, setSelectedSegmentId] = useState<string>('medicos-saude');
  const [currentSituation, setCurrentSituation] = useState<string>('sem-site');
  const [targetRegion, setTargetRegion] = useState<string>('caxias-serra');
  const [originSource, setOriginSource] = useState<string>('Busca no Google');
  const [aiToolDetail, setAiToolDetail] = useState<string>('');

  const activeSegment =
    BUSINESS_SEGMENTS.find((s) => s.id === selectedSegmentId) || BUSINESS_SEGMENTS[0];

  const getSegmentIcon = (iconName: string) => {
    switch (iconName) {
      case 'Stethoscope':
        return <Stethoscope width={20} height={20} className="w-5 h-5" aria-hidden="true" />;
      case 'Scale':
        return <Scale width={20} height={20} className="w-5 h-5" aria-hidden="true" />;
      case 'Briefcase':
        return <Briefcase width={20} height={20} className="w-5 h-5" aria-hidden="true" />;
      case 'Store':
        return <Store width={20} height={20} className="w-5 h-5" aria-hidden="true" />;
      default:
        return <Building width={20} height={20} className="w-5 h-5" aria-hidden="true" />;
    }
  };

  const getSituationLabel = (key: string) => {
    switch (key) {
      case 'sem-site':
        return 'Ainda não tenho site profissional nem cadastro otimizado';
      case 'site-lento':
        return 'Tenho um site antigo / lento que não gera contatos';
      case 'invisivel-mapa':
        return 'Não apareço nas buscas do Google Meu Negócio no mapa';
      default:
        return 'Já faço anúncios no Google mas quero melhorar o retorno';
    }
  };

  const getRegionLabel = (key: string) => {
    switch (key) {
      case 'caxias-serra':
        return 'Caxias do Sul e Serra Gaúcha';
      case 'rio-grande-sul':
        return 'Todo o Estado do Rio Grande do Sul';
      case 'brasil':
        return 'Nível Brasil (Nacional)';
      default:
        return 'Brasil e Mercado Exterior';
    }
  };

  const originLine =
    originSource === 'Resposta de IA' && aiToolDetail.trim()
      ? `${originSource} (${aiToolDetail.trim()})`
      : originSource;

  const whatsappSimulatorMessage = `Olá! Fiz a simulação no site da Bora Digital Strategy:
• Segmento: ${activeSegment.name}
• Situação atual: ${getSituationLabel(currentSituation)}
• Região de foco: ${getRegionLabel(targetRegion)}
• Como conheceu: ${originLine}

Gostaria de receber a análise de viabilidade e um plano para gerar contatos no WhatsApp!`;

  return (
    <section
      id="simulador"
      aria-labelledby="simulador-heading"
      className="py-20 bg-[#121417] border-b border-gray-800/80 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-950/60 border border-orange-500/40 text-orange-200 text-xs font-semibold uppercase tracking-wider mb-3">
            <Calculator width={16} height={16} className="w-4 h-4 text-emerald-400" aria-hidden="true" />
            <span>Ferramenta Interativa de Diagnóstico</span>
          </div>

          <h2
            id="simulador-heading"
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display"
          >
            Simulador de Potencial: Mais Clientes, Vendas & Agendamentos
          </h2>

          <p className="mt-4 text-base sm:text-lg text-gray-200">
            Com atendimento global e sede em Caxias do Sul, calculamos a melhor estratégia para o seu negócio local dominar o Google e gerar vendas diárias no WhatsApp.
          </p>
        </div>

        {/* Interactive Container */}
        <div className="mt-12 bg-[#181B20] border border-[#2A2E33] rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Form Controls */}
            <div className="lg:col-span-7 space-y-6">
              {/* Step 1: Segment */}
              <div>
                <p
                  id="simulador-segmento-label"
                  className="block text-sm font-bold uppercase tracking-wider text-gray-200 mb-3"
                >
                  1. Qual é a área ou segmento da sua empresa?
                </p>
                <div
                  role="group"
                  aria-labelledby="simulador-segmento-label"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                >
                  {BUSINESS_SEGMENTS.map((segment) => {
                    const isSelected = segment.id === selectedSegmentId;
                    return (
                      <button
                        key={segment.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedSegmentId(segment.id)}
                        className={`text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                          isSelected
                            ? 'bg-orange-500/20 border-[#FA842D] text-white shadow-md'
                            : 'bg-stone-900/70 border-stone-800 text-gray-200 hover:border-stone-700'
                        }`}
                      >
                        <div
                          className={`p-2 rounded-lg shrink-0 ${
                            isSelected ? 'bg-[#FA842D] text-slate-950' : 'bg-stone-800 text-gray-300'
                          }`}
                        >
                          {getSegmentIcon(segment.iconName)}
                        </div>
                        <div>
                          <p className="text-xs sm:text-sm font-bold">{segment.name}</p>
                          <p className="text-[11px] text-gray-300 line-clamp-1 mt-0.5">
                            {segment.averageSearchesLocal}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Current Situation */}
              <div>
                <label
                  htmlFor="simulador-situacao"
                  className="block text-sm font-bold uppercase tracking-wider text-gray-200 mb-2"
                >
                  2. Qual é o seu momento atual na internet?
                </label>
                <select
                  id="simulador-situacao"
                  aria-label="Qual é o seu momento atual na internet?"
                  value={currentSituation}
                  onChange={(e) => setCurrentSituation(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-700 rounded-xl p-3.5 text-sm text-gray-100 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                >
                  <option value="sem-site">Ainda não tenho site nem cadastro otimizado</option>
                  <option value="site-lento">Tenho um site antigo ou lento que não traz clientes</option>
                  <option value="invisivel-mapa">Minha empresa não aparece no Google Meu Negócio / Maps</option>
                  <option value="quero-otimizar-ads">Já faço anúncios, mas o custo por contato está alto</option>
                </select>
              </div>

              {/* Step 3: Target Region */}
              <div>
                <p
                  id="simulador-regiao-label"
                  className="block text-sm font-bold uppercase tracking-wider text-gray-200 mb-2"
                >
                  3. Qual a sua abrangência de atendimento?
                </p>
                <div
                  role="group"
                  aria-labelledby="simulador-regiao-label"
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                >
                  {[
                    { id: 'caxias-serra', label: 'Caxias & Serra' },
                    { id: 'rio-grande-sul', label: 'Todo o RS' },
                    { id: 'brasil', label: 'Nível Brasil' },
                    { id: 'exterior', label: 'Brasil & Exterior' },
                  ].map((reg) => (
                    <button
                      key={reg.id}
                      type="button"
                      aria-pressed={targetRegion === reg.id}
                      onClick={() => setTargetRegion(reg.id)}
                      className={`p-2.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                        targetRegion === reg.id
                          ? 'bg-emerald-900/50 border-emerald-500 text-emerald-200'
                          : 'bg-stone-900 border-stone-800 text-gray-300 hover:text-white'
                      }`}
                    >
                      {reg.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 4: Origin Tracking (PRD GEO Governance) */}
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="simulador-origem"
                    className="block text-sm font-bold uppercase tracking-wider text-gray-200 mb-2"
                  >
                    4. Como você conheceu a Bora Digital Strategy?
                  </label>
                  <select
                    id="simulador-origem"
                    aria-label="Como você conheceu a Bora Digital Strategy?"
                    required
                    value={originSource}
                    onChange={(e) => setOriginSource(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-700 rounded-xl p-3.5 text-sm text-gray-100 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  >
                    <option value="Busca no Google">Busca no Google</option>
                    <option value="Google Maps / Recomendação Local">Google Maps / Recomendação Local</option>
                    <option value="Indicação de amigo/cliente">Indicação de amigo/cliente</option>
                    <option value="Resposta de IA">Resposta de IA</option>
                    <option value="Redes Sociais / Outros">Redes Sociais / Outros</option>
                  </select>
                </div>

                {originSource === 'Resposta de IA' && (
                  <div>
                    <label
                      htmlFor="simulador-ia-detalhe"
                      className="block text-xs font-semibold text-orange-200 mb-1.5"
                    >
                      Qual ferramenta de IA você utilizou e qual pergunta foi digitada?
                    </label>
                    <input
                      id="simulador-ia-detalhe"
                      type="text"
                      value={aiToolDetail}
                      onChange={(e) => setAiToolDetail(e.target.value)}
                      placeholder="Ex.: ChatGPT — melhor agência de sites e SEO em Caxias do Sul"
                      className="w-full bg-stone-950 border border-orange-500/50 rounded-xl p-3 text-sm text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Dynamic Diagnosis */}
            <div className="lg:col-span-5">
              <TiltCard intensity={8} depth={16} className="h-full">
                <div className="glass-panel-3d border border-orange-500/30 rounded-3xl p-6 sm:p-7 shadow-xl flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FA842D] mb-2">
                      <Sparkles width={16} height={16} className="w-4 h-4 text-amber-300" aria-hidden="true" />
                      <span>Recomendação Estratégica Bora Digital</span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2 font-display">
                      {activeSegment.name}
                    </h3>

                    <div className="bg-orange-950/40 border border-orange-800/50 rounded-xl p-3 mb-4">
                      <p className="text-xs text-orange-200">
                        <strong className="text-white">Demanda estimada:</strong> {activeSegment.averageSearchesLocal}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-200 mb-4 leading-relaxed">
                      {activeSegment.description}
                    </p>

                    <div className="space-y-2.5 mb-6 text-xs sm:text-sm">
                      <div className="p-3 rounded-xl bg-stone-900/90 border border-stone-800">
                        <span className="text-gray-300 block text-[11px] uppercase font-bold">
                          Solução Recomendada:
                        </span>
                        <span className="text-white font-semibold">{activeSegment.recommendedService}</span>
                      </div>

                      <div className="p-3 rounded-xl bg-stone-900/90 border border-stone-800">
                        <span className="text-gray-300 block text-[11px] uppercase font-bold">
                          Foco de Conversão:
                        </span>
                        <span className="text-emerald-400 font-semibold">{activeSegment.strategicFocus}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <a
                      id="simulator-send-whatsapp"
                      href={buildWhatsAppUrl(whatsappSimulatorMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] active:scale-98 text-slate-950 font-extrabold py-3.5 px-4 rounded-xl text-sm transition-all shadow-md hover:shadow-emerald-500/20"
                    >
                      <MessageCircle width={20} height={20} className="w-5 h-5 fill-slate-950 text-slate-950 shrink-0" aria-hidden="true" />
                      <span>Enviar Diagnóstico no WhatsApp</span>
                      <ArrowRight width={16} height={16} className="w-4 h-4 text-slate-950 shrink-0" aria-hidden="true" />
                    </a>

                    <p className="text-[11px] text-gray-300 text-center mt-3">
                      Sem compromisso. Análise feita pelo estrategista em até 5 minutos.
                    </p>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
