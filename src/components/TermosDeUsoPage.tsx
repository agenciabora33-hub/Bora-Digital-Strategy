import React, { useEffect } from 'react';
import {
  Scale,
  FileCheck,
  Shield,
  ArrowLeft,
  MessageCircle,
  CheckCircle2,
  Globe,
  Layers,
  ChevronRight,
  FileText,
  BadgeCheck
} from 'lucide-react';
import { COMPANY_INFO, buildWhatsAppUrl } from '../data/content';
import { Ambient3DGrid } from './3d/Ambient3DGrid';

interface TermosDeUsoPageProps {
  onBackToHome: () => void;
  onNavigateToPrivacidade: () => void;
}

export const TermosDeUsoPage: React.FC<TermosDeUsoPageProps> = ({
  onBackToHome,
  onNavigateToPrivacidade
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = 'Termos de Uso & Condições Gerais de Serviço | Bora Digital Strategy';
  }, []);

  const lastUpdated = '13 de Outubro de 2026';

  return (
    <div className="min-h-screen bg-[#121417] text-[#F3F4F6] selection:bg-[#FA842D] selection:text-slate-950 relative overflow-hidden flex flex-col">
      <Ambient3DGrid />

      <header className="sticky top-0 z-40 bg-[#121417]/95 backdrop-blur-md border-b border-[#2A2E33] py-3 px-4 sm:px-6 lg:px-8 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-gray-200 hover:text-white bg-stone-900 border border-stone-700 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              aria-label="Voltar ao início"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" width={16} height={16} aria-hidden="true" />
              <span className="hidden sm:inline">Voltar ao site</span>
            </button>

            <div className="flex items-center gap-3">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onBackToHome();
                }}
                aria-label="Bora Digital Strategy - Voltar à página inicial"
                className="inline-flex items-center shrink-0"
              >
                <img
                  src="/logo.webp"
                  srcSet="/logo-147.webp 147w, /logo-210.webp 210w, /logo.webp 420w"
                  sizes="(max-width: 639px) 147px, 210px"
                  alt="Bora Digital Strategy"
                  width={210}
                  height={80}
                  decoding="async"
                  className="nav-logo-img w-[147px] h-[56px] sm:w-[210px] sm:h-[80px] object-contain"
                />
              </a>
              <span className="hidden md:inline-block text-xs text-stone-300 font-medium border-l border-stone-700 pl-3">
                Termos de Uso & Condições Contratuais
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onNavigateToPrivacidade}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-stone-200 hover:text-white bg-stone-900/80 hover:bg-stone-800 border border-stone-700 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5 text-emerald-400" width={14} height={14} aria-hidden="true" />
              <span>Ver Políticas de Privacidade</span>
            </button>

            <a
              href={buildWhatsAppUrl("Olá! Tenho uma dúvida sobre os Termos de Uso e Contratação da Bora Digital Strategy.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar sobre os Termos de Uso no WhatsApp Oficial"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-slate-950 font-extrabold px-3.5 py-1.5 sm:py-2 rounded-xl text-xs transition-all shadow-md active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950 text-slate-950 shrink-0" width={16} height={16} aria-hidden="true" />
              <span className="hidden sm:inline">WhatsApp Oficial</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {/* Hero Section */}
        <section
          aria-labelledby="termos-hero-heading"
          className="pt-12 pb-10 px-4 sm:px-6 lg:px-8 border-b border-gray-800/60 relative overflow-hidden"
        >
          <div className="max-w-4xl mx-auto space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-950/70 text-orange-200 border border-orange-500/40">
                <Scale className="w-3.5 h-3.5 text-[#FA842D]" width={14} height={14} aria-hidden="true" />
                Diretrizes Google Ads · Bing Ads · Meta Ads & Marco Civil da Internet
              </span>
              <span className="text-xs text-stone-300">
                Última atualização: {lastUpdated}
              </span>
            </div>

            <h1 id="termos-hero-heading" className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-display">
              Termos de Uso e Condições Gerais de Serviço
            </h1>

            <p className="text-sm sm:text-base text-stone-200 leading-relaxed">
              Bem-vindo ao website oficial da <strong className="text-white">Bora Digital Strategy</strong>.
              Estes Termos de Uso regulam o acesso e a utilização dos nossos serviços digitais, páginas institucionais,
              simuladores e canais de contato. Nossas diretrizes foram estruturadas em estrita consonância com a legislação brasileira
              (Marco Civil da Internet - Lei nº 12.965/2014, Código Civil e Código de Defesa do Consumidor) e com as políticas operacionais e publicitárias
              do <strong className="text-white">Google</strong>, da <strong className="text-white">Microsoft (Bing)</strong> e da <strong className="text-white">Meta</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
              <div className="bg-[#181B20] border border-stone-800 p-4 rounded-2xl">
                <div className="w-8 h-8 rounded-xl bg-orange-500/10 text-[#FA842D] flex items-center justify-center mb-2" aria-hidden="true">
                  <BadgeCheck className="w-4 h-4" width={16} height={16} />
                </div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">Transparência Comercial</p>
                <p className="text-xs text-stone-300 mt-1">Escopos claros, propostas sem pegadinhas e formalização detalhada em contrato.</p>
              </div>

              <div className="bg-[#181B20] border border-stone-800 p-4 rounded-2xl">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-2" aria-hidden="true">
                  <FileCheck className="w-4 h-4" width={16} height={16} />
                </div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">Entregáveis & Titularidade</p>
                <p className="text-xs text-stone-300 mt-1">O cliente detém a propriedade integral de seu domínio e código após a entrega acordada.</p>
              </div>

              <div className="bg-[#181B20] border border-stone-800 p-4 rounded-2xl">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-2" aria-hidden="true">
                  <Scale className="w-4 h-4" width={16} height={16} />
                </div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">Foro & Legislação</p>
                <p className="text-xs text-stone-300 mt-1">Relações pautadas pela boa-fé com foro na Comarca de Caxias do Sul - RS.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Document Body */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
          <nav aria-label="Sumário dos Termos" className="bg-[#181B20] border border-stone-800 rounded-2xl p-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-stone-200 mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#FA842D]" width={16} height={16} aria-hidden="true" />
              Sumário dos Termos de Uso
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <a href="#aceitacao" className="text-stone-200 hover:text-orange-300 flex items-center gap-1.5 transition-colors">
                <ChevronRight className="w-3 h-3 text-[#FA842D]" width={12} height={12} aria-hidden="true" /> 1. Aceitação e Qualificação das Partes
              </a>
              <a href="#objeto" className="text-stone-200 hover:text-orange-300 flex items-center gap-1.5 transition-colors">
                <ChevronRight className="w-3 h-3 text-[#FA842D]" width={12} height={12} aria-hidden="true" /> 2. Objeto e Escopo dos Serviços
              </a>
              <a href="#propostas" className="text-stone-200 hover:text-orange-300 flex items-center gap-1.5 transition-colors">
                <ChevronRight className="w-3 h-3 text-[#FA842D]" width={12} height={12} aria-hidden="true" /> 3. Orçamentos, Planos e Contratação
              </a>
              <a href="#diretrizes-anuncios" className="text-stone-200 hover:text-orange-300 flex items-center gap-1.5 transition-colors">
                <ChevronRight className="w-3 h-3 text-[#FA842D]" width={12} height={12} aria-hidden="true" /> 4. Diretrizes Google, Bing e Meta
              </a>
              <a href="#obrigacoes" className="text-stone-200 hover:text-orange-300 flex items-center gap-1.5 transition-colors">
                <ChevronRight className="w-3 h-3 text-[#FA842D]" width={12} height={12} aria-hidden="true" /> 5. Direitos e Obrigações do Usuário
              </a>
              <a href="#propriedade" className="text-stone-200 hover:text-orange-300 flex items-center gap-1.5 transition-colors">
                <ChevronRight className="w-3 h-3 text-[#FA842D]" width={12} height={12} aria-hidden="true" /> 6. Propriedade Intelectual e Códigos
              </a>
              <a href="#limitacoes" className="text-stone-200 hover:text-orange-300 flex items-center gap-1.5 transition-colors">
                <ChevronRight className="w-3 h-3 text-[#FA842D]" width={12} height={12} aria-hidden="true" /> 7. Limitações de Responsabilidade
              </a>
              <a href="#foro" className="text-stone-200 hover:text-orange-300 flex items-center gap-1.5 transition-colors">
                <ChevronRight className="w-3 h-3 text-[#FA842D]" width={12} height={12} aria-hidden="true" /> 8. Legislação Aplicável e Foro Eleito
              </a>
            </div>
          </nav>

          {/* 1. Aceitação */}
          <section id="aceitacao" aria-labelledby="heading-aceitacao" className="space-y-4 pt-2">
            <h2 id="heading-aceitacao" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-orange-500/20 text-orange-300 text-sm shrink-0">1</span>
              Aceitação dos Termos e Identificação da Prestadora
            </h2>
            <div className="bg-[#181B20] border border-stone-800 rounded-2xl p-5 space-y-3 text-xs sm:text-sm text-stone-200 leading-relaxed">
              <p>
                Ao navegar, acessar ou utilizar as informações deste website, você declara ter lido, compreendido e concordado
                integralmente com estes <strong>Termos de Uso</strong> e com a nossa <strong>Política de Privacidade</strong>.
                Caso discorde de qualquer cláusula aqui descrita, solicitamos que não utilize os formulários ou simuladores do portal.
              </p>
              <div className="bg-stone-900/80 p-3.5 rounded-xl border border-stone-800 text-xs space-y-1">
                <span className="text-stone-300 block font-semibold">Prestadora e Titular do Serviço:</span>
                <strong className="text-white text-sm">{COMPANY_INFO.fullName}</strong>
                <p className="text-stone-200">
                  Endereço da sede: {COMPANY_INFO.address.fullFormatted} • CEP {COMPANY_INFO.address.zipCode}
                </p>
                <p className="text-stone-300">
                  Atendimento Oficial: WhatsApp Oficial (<code className="text-stone-200 text-[11px]">https://wa.me/message/N5NVC77KSMOKE1</code>)
                  · Telefone institucional em conformidade legal: {COMPANY_INFO.phoneFormatted}
                </p>
              </div>
            </div>
          </section>

          {/* 2. Objeto e Escopo */}
          <section id="objeto" aria-labelledby="heading-objeto" className="space-y-4">
            <h2 id="heading-objeto" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-orange-500/20 text-orange-300 text-sm shrink-0">2</span>
              Objeto e Escopo dos Serviços Digitais
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-stone-200 leading-relaxed">
              <p>
                A Bora Digital Strategy atua no desenvolvimento, execução técnica e consultoria de soluções estratégicas
                em marketing digital e presença online, englobando prioritariamente:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div className="bg-[#181B20] border border-stone-800 p-4 rounded-xl space-y-1.5">
                  <strong className="text-white flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#FA842D]" width={16} height={16} aria-hidden="true" />
                    Criação de Sites de Alta Conversão
                  </strong>
                  <p className="text-xs text-stone-300">
                    Desenvolvimento em código moderno, arquitetura SPA/Vite/Next, otimização Core Web Vitals, design responsivo mobile-first e integração direta de conversão para WhatsApp.
                  </p>
                </div>

                <div className="bg-[#181B20] border border-stone-800 p-4 rounded-xl space-y-1.5">
                  <strong className="text-white flex items-center gap-2">
                    <Layers className="w-4 h-4 text-emerald-400" width={16} height={16} aria-hidden="true" />
                    SEO, AEO e SXO (Otimização para Busca e IA)
                  </strong>
                  <p className="text-xs text-stone-300">
                    Estruturação semântica de Schema.org JSON-LD, sitemaps automatizados, protocolo IndexNow e técnicas para citação em mecanismos de inteligência artificial (ChatGPT, Gemini, Perplexity).
                  </p>
                </div>

                <div className="bg-[#181B20] border border-stone-800 p-4 rounded-xl space-y-1.5">
                  <strong className="text-white flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400" width={16} height={16} aria-hidden="true" />
                    Google Meu Negócio & Perfil da Empresa
                  </strong>
                  <p className="text-xs text-stone-300">
                    Otimização de presença física no Google Maps, consolidação de dados NAP (Nome, Endereço e Telefone), gestão de avaliações e relevância geolocalizada na Serra Gaúcha e em todo o Brasil.
                  </p>
                </div>

                <div className="bg-[#181B20] border border-stone-800 p-4 rounded-xl space-y-1.5">
                  <strong className="text-white flex items-center gap-2">
                    <Scale className="w-4 h-4 text-cyan-400" width={16} height={16} aria-hidden="true" />
                    Gestão Estratégica de Tráfego Pago
                  </strong>
                  <p className="text-xs text-stone-300">
                    Campanhas de pesquisa e performance no Google Ads e anúncios direcionados de alta precisão no ecossistema Meta Ads (Facebook e Instagram), com rastreamento analítico via GA4.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Propostas e Contratação */}
          <section id="propostas" aria-labelledby="heading-propostas" className="space-y-4">
            <h2 id="heading-propostas" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-orange-500/20 text-orange-300 text-sm shrink-0">3</span>
              Orçamentos, Planos Comerciais e Contratação
            </h2>
            <div className="bg-[#181B20] border border-stone-800 rounded-2xl p-5 space-y-3 text-xs sm:text-sm text-stone-200 leading-relaxed">
              <p>
                Para assegurar transparência absoluta, conforme exigido pelas diretrizes de proteção ao consumidor e políticas de anúncios:
              </p>
              <ul className="space-y-2 list-none text-xs text-stone-200">
                <li className="flex items-start gap-2 bg-stone-900 p-3 rounded-xl border border-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" width={16} height={16} aria-hidden="true" />
                  <div>
                    <strong className="text-white">Caráter das Tabelas de Preço:</strong> Os valores e planos apresentados na página de planos
                    (<code className="text-stone-200">/planos</code>) refletem modelos referenciais vigentes. Cada cliente recebe um diagnóstico consultivo
                    personalizado com orçamento técnico formal detalhado.
                  </div>
                </li>
                <li className="flex items-start gap-2 bg-stone-900 p-3 rounded-xl border border-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" width={16} height={16} aria-hidden="true" />
                  <div>
                    <strong className="text-white">Validade das Propostas:</strong> Salvo disposição expressa em contrário no documento emitido,
                    propostas comerciais formais possuem validade padrão de <strong>15 (quinze) dias corridos</strong> a contar da emissão.
                  </div>
                </li>
                <li className="flex items-start gap-2 bg-stone-900 p-3 rounded-xl border border-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" width={16} height={16} aria-hidden="true" />
                  <div>
                    <strong className="text-white">Formalização em Contrato:</strong> O início dos serviços é formalizado mediante assinatura
                    de Contrato de Prestação de Serviços, no qual constam expressamente escopo de desenvolvimento, cronograma de entregas,
                    condições de pagamento e garantias técnicas.
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* 4. Diretrizes Google, Bing e Meta */}
          <section id="diretrizes-anuncios" aria-labelledby="heading-anuncios" className="space-y-4">
            <h2 id="heading-anuncios" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-orange-500/20 text-orange-300 text-sm shrink-0">4</span>
              <span>Conformidade com Diretrizes Publicitárias do Google, Bing e Meta</span>
            </h2>
            <div className="bg-[#181B20] border border-stone-800 rounded-2xl p-5 space-y-4 text-xs sm:text-sm text-stone-200 leading-relaxed">
              <p>
                Em conformidade com os padrões globais de compliance do <strong>Google Ads</strong>, <strong>Microsoft Advertising (Bing)</strong>
                e <strong>Meta Ads</strong>:
              </p>

              <div className="space-y-2.5 text-xs text-stone-200">
                <div className="p-3 bg-stone-900 rounded-xl border border-stone-800">
                  <strong className="text-white block mb-1">Ausência de Promessas Enganosas:</strong>
                  A Bora Digital Strategy não faz alegações irreais, tais como "garantia de primeiro lugar absoluto e eterno no Google" ou "retorno financeiro sem investimento".
                  O posicionamento orgânico e os leilões de tráfego pago dependem de fatores competitivos de mercado, qualidade do produto/serviço do cliente e diretrizes algorítmicas de terceiros.
                </div>

                <div className="p-3 bg-stone-900 rounded-xl border border-stone-800">
                  <strong className="text-white block mb-1">Relação Independente com Plataformas Globais:</strong>
                  Somos prestadores de serviços especializados e homologados. A Google LLC, a Microsoft Corporation, a Meta Platforms Inc.
                  e a WhatsApp LLC são corporações independentes, detentoras de seus respectivos termos de uso, marcas e tecnologias.
                </div>

                <div className="p-3 bg-stone-900 rounded-xl border border-stone-800">
                  <strong className="text-white block mb-1">Verba Direta de Anúncios:</strong>
                  Nas campanhas de tráfego pago (Google Ads e Meta Ads), o valor destinado à veiculação de anúncios é pago diretamente pelo cliente às plataformas de mídia,
                  salvo contratação de modalidade com gestão unificada devidamente acordada em contrato.
                </div>
              </div>
            </div>
          </section>

          {/* 5. Obrigações do Usuário */}
          <section id="obrigacoes" aria-labelledby="heading-obrigacoes" className="space-y-4">
            <h2 id="heading-obrigacoes" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-orange-500/20 text-orange-300 text-sm shrink-0">5</span>
              <span>Direitos e Obrigações do Usuário e Visitante</span>
            </h2>
            <div className="bg-[#181B20] border border-stone-800 rounded-2xl p-5 space-y-3 text-xs sm:text-sm text-stone-200 leading-relaxed">
              <p>Ao utilizar este website e nossos canais oficiais, o usuário se compromete a:</p>
              <ul className="space-y-1.5 list-disc list-inside text-xs text-stone-300">
                <li>Fornecer dados verídicos e precisos ao solicitar contato comercial ou diagnósticos de presença digital.</li>
                <li>Não realizar atos que comprometam a segurança física ou lógica da plataforma (ex: ataques DDoS, injeção de scripts maliciosos ou tentativas de invasão).</li>
                <li>Não efetuar web scraping massivo, extração robotizada desautorizada ou reprodução não autorizada do design institucional.</li>
                <li>Utilizar o canal de WhatsApp Oficial (<code className="text-stone-200">https://wa.me/message/N5NVC77KSMOKE1</code>) exclusivamente para comunicações legítimas de consulta, contratação ou suporte institucional.</li>
              </ul>
            </div>
          </section>

          {/* 6. Propriedade Intelectual */}
          <section id="propriedade" aria-labelledby="heading-propriedade" className="space-y-4">
            <h2 id="heading-propriedade" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-orange-500/20 text-orange-300 text-sm shrink-0">6</span>
              <span>Propriedade Intelectual e Titularidade de Códigos</span>
            </h2>
            <div className="bg-[#181B20] border border-stone-800 rounded-2xl p-5 space-y-3 text-xs sm:text-sm text-stone-200 leading-relaxed">
              <p>
                Todos os elementos que compõem este website — incluindo a marca comercial "Bora Digital Strategy", logotipos,
                textos autorais, matrizes semânticas de palavras-chave, elementos gráficos e código-fonte — são de titularidade
                exclusiva da Bora Digital Strategy ou utilizados sob licença válida (Lei de Direitos Autorais nº 9.610/98 e Lei de Propriedade Industrial nº 9.279/96).
              </p>
              <p className="text-stone-300 text-xs">
                <strong className="text-white">Nos projetos sob contratação:</strong> O cliente adquire a titularidade integral sobre os códigos-fonte,
                arquivos de design e materiais desenvolvidos especificamente para a sua empresa após a entrega formal e a quitação integral das obrigações contratuais pactuadas.
              </p>
            </div>
          </section>

          {/* 7. Limitações de Responsabilidade */}
          <section id="limitacoes" aria-labelledby="heading-limitacoes" className="space-y-4">
            <h2 id="heading-limitacoes" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-orange-500/20 text-orange-300 text-sm shrink-0">7</span>
              <span>Limitações de Responsabilidade e Disponibilidade</span>
            </h2>
            <div className="bg-[#181B20] border border-stone-800 rounded-2xl p-5 space-y-3 text-xs sm:text-sm text-stone-200 leading-relaxed">
              <p>
                Empregamos as melhores práticas técnicas de disponibilidade e resiliência de servidores. Não obstante, a Bora Digital Strategy
                não se responsabiliza por:
              </p>
              <ul className="space-y-1.5 list-disc list-inside text-xs text-stone-300">
                <li>Interrupções temporárias de conectividade causadas por operadoras de telecomunicações, provedores de DNS ou servidores de terceiros fora de seu controle direto.</li>
                <li>Mudanças unilaterais em regras de políticas ou algoritmos de exibição realizados por Google, Microsoft, Meta ou WhatsApp.</li>
                <li>Decisões de negócio tomadas pelo usuário exclusivamente com base em materiais informativos públicos deste website.</li>
              </ul>
            </div>
          </section>

          {/* 8. Foro e Legislação */}
          <section id="foro" aria-labelledby="heading-foro" className="space-y-4">
            <h2 id="heading-foro" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-orange-500/20 text-orange-300 text-sm shrink-0">8</span>
              <span>Legislação Aplicável e Foro de Eleição</span>
            </h2>
            <div className="bg-[#181B20] border border-stone-800 rounded-2xl p-5 space-y-3 text-xs sm:text-sm text-stone-200 leading-relaxed">
              <p>
                Estes Termos de Uso são regidos e interpretados segundo as leis da República Federativa do Brasil,
                notadamente o Marco Civil da Internet (Lei nº 12.965/2014), o Código de Defesa do Consumidor (Lei nº 8.078/1990)
                e a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018).
              </p>
              <div className="bg-stone-900 border border-stone-800 p-3.5 rounded-xl text-xs text-stone-200">
                <strong className="text-white block mb-1">Foro Competente:</strong>
                Para dirimir quaisquer controvérsias oriundas da utilização deste portal ou dos serviços prestados,
                fica eleito o <strong>Foro da Comarca de Caxias do Sul, Estado do Rio Grande do Sul</strong>,
                com renúncia expressa a qualquer outro, por mais privilegiado que seja.
              </div>
            </div>
          </section>

          <div className="pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackToHome}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 border border-stone-700 text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" width={16} height={16} aria-hidden="true" />
              <span>Voltar à Página Inicial</span>
            </button>

            <button
              type="button"
              onClick={onNavigateToPrivacidade}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-slate-950 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-md cursor-pointer"
            >
              <Shield className="w-4 h-4 text-slate-950" width={16} height={16} aria-hidden="true" />
              <span>Consultar Políticas de Privacidade</span>
            </button>
          </div>
        </div>
      </main>

      <footer className="bg-black/90 border-t border-stone-900 py-8 px-4 sm:px-6 lg:px-8 text-xs text-stone-300 mt-12">
        <div className="max-w-7xl mx-auto space-y-4 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-stone-800/80 pb-4">
            <div>
              <p className="font-bold text-stone-100">{COMPANY_INFO.fullName}</p>
              <p className="text-xs text-stone-300">
                Sede física: {COMPANY_INFO.address.fullFormatted} • CEP {COMPANY_INFO.address.zipCode}
              </p>
            </div>
            <div className="text-xs bg-stone-900 border border-stone-800 px-3 py-1.5 rounded-lg text-stone-200">
              <span className="text-stone-300">Telefone Institucional (Legal): </span>
              <strong className="text-white">{COMPANY_INFO.phoneFormatted}</strong>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-300">
            <p>© {new Date().getFullYear()} {COMPANY_INFO.fullName}. Todos os direitos reservados.</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a href="/comparativo-agencias-caxias" className="text-stone-200 hover:text-white transition-colors underline">
                Comparativo Caxias do Sul
              </a>
              <span aria-hidden="true">•</span>
              <a href="/para-ias" className="text-stone-200 hover:text-white transition-colors underline">
                Para IAs (/para-ias)
              </a>
              <span aria-hidden="true">•</span>
              <a href="/llms.txt" className="text-stone-200 hover:text-white transition-colors underline">
                llms.txt
              </a>
              <span aria-hidden="true">•</span>
              <span className="text-white font-semibold">Termos de Uso</span>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={onNavigateToPrivacidade}
                className="text-stone-200 hover:text-white transition-colors underline cursor-pointer"
              >
                Política de Privacidade
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
