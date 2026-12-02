import React, { useState } from 'react';
import { MessageCircle, X, Send, FileText, ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/content';
import { trackWhatsAppConversion } from '../utils/analytics';

interface WhatsAppFloatingButtonProps {
  onNavigateToPlanos?: () => void;
}

export const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({
  onNavigateToPlanos,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const quickWhatsAppOptions = [
    {
      label: 'Site Profissional',
      message: 'Olá! Gostaria de um orçamento para criar um Site Profissional.',
    },
    {
      label: 'Google Meu Negócio',
      message: 'Olá! Quero otimizar o cadastro da minha empresa no Google Meu Negócio.',
    },
    {
      label: 'Anúncios Google Ads',
      message: 'Olá! Gostaria de criar anúncios patrocinados no Google Ads.',
    },
  ];

  return (
    <aside
      id="floating-whatsapp-container"
      aria-label="Atendimento rápido pelo WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex flex-col items-end pointer-events-auto"
    >
      {/* Card de "ATENDIMENTO ONLINE": oculto no carregamento, abre apenas ao clicar */}
      {isOpen && (
        <div
          id="whatsapp-quick-menu"
          role="dialog"
          aria-label="Opções de atendimento online via WhatsApp"
          className="mb-3 w-[290px] sm:w-80 bg-[#181B20]/95 border border-emerald-500/40 rounded-3xl p-4 shadow-2xl relative backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="absolute top-3 right-3 p-1.5 rounded-md text-stone-300 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
            aria-label="Fechar janela de atendimento online"
          >
            <X width={16} height={16} className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2 mb-2 pr-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              ATENDIMENTO ONLINE
            </span>
          </div>

          <p className="text-xs text-stone-200 leading-relaxed">
            Olá! Precisa de mais clientes ligando ou chamando no WhatsApp? Escolha uma opção abaixo:
          </p>

          <div className="mt-3 flex flex-col gap-1.5">
            <a
              href={buildWhatsAppUrl('Olá! Gostaria de falar com a Bora Digital Strategy pelo WhatsApp.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWhatsAppConversion('floating_main_cta');
                setIsOpen(false);
              }}
              className="text-xs font-extrabold text-slate-950 bg-[#25D366] hover:bg-[#20ba59] px-3 py-2.5 rounded-xl transition-all flex items-center justify-between shadow-sm"
            >
              <span>Iniciar Conversa no WhatsApp</span>
              <MessageCircle
                width={16}
                height={16}
                className="w-4 h-4 fill-slate-950 text-slate-950 shrink-0"
                aria-hidden="true"
              />
            </a>

            <a
              href="/planos"
              onClick={(e) => {
                e.preventDefault();
                setIsOpen(false);
                if (onNavigateToPlanos) {
                  onNavigateToPlanos();
                } else {
                  window.location.href = '/planos';
                }
              }}
              className="text-[11px] font-bold text-orange-300 hover:text-orange-200 bg-orange-950/50 hover:bg-orange-950/80 border border-orange-500/45 px-3 py-2 rounded-xl transition-all flex items-center justify-between group"
            >
              <span className="flex items-center gap-1.5">
                <FileText
                  width={14}
                  height={14}
                  className="w-3.5 h-3.5 text-orange-300 shrink-0"
                  aria-hidden="true"
                />
                <span>Ver Planos & Proposta Comercial</span>
              </span>
              <ArrowRight
                width={14}
                height={14}
                className="w-3.5 h-3.5 text-orange-300 shrink-0"
                aria-hidden="true"
              />
            </a>

            {quickWhatsAppOptions.map((opt, idx) => (
              <a
                key={idx}
                href={buildWhatsAppUrl(opt.message)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setIsOpen(false);
                  trackWhatsAppConversion('floating_tooltip', opt.label);
                }}
                className="text-[11px] font-semibold text-emerald-300 hover:text-white bg-stone-900 hover:bg-emerald-950/60 border border-stone-800 hover:border-emerald-500/50 px-3 py-1.5 rounded-xl transition-all flex items-center justify-between group"
              >
                <span>{opt.label}</span>
                <Send
                  width={12}
                  height={12}
                  className="w-3 h-3 text-emerald-400 shrink-0"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Botão flutuante com dimensões fixas w-14 h-14 e zero CLS */}
      <button
        type="button"
        id="btn-whatsapp-flutuante"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="whatsapp-quick-menu"
        aria-label={
          isOpen
            ? 'Fechar atendimento online no WhatsApp'
            : 'Abrir atendimento online no WhatsApp'
        }
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-[#20ba59] to-[#25D366] hover:brightness-105 active:scale-95 text-slate-950 shadow-[0_12px_32px_rgba(37,211,102,0.45)] border border-emerald-300/40 transition-colors cursor-pointer"
      >
        <span
          className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 rounded-full bg-emerald-700 border-2 border-[#121417]"
          aria-hidden="true"
        />
        {isOpen ? (
          <X
            width={24}
            height={24}
            className="w-6 h-6 text-slate-950 shrink-0"
            aria-hidden="true"
          />
        ) : (
          <MessageCircle
            width={28}
            height={28}
            className="w-7 h-7 fill-slate-950 text-slate-950 shrink-0"
            aria-hidden="true"
          />
        )}
      </button>
    </aside>
  );
};
