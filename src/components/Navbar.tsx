import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT } from '../data/content';
import { WhatsAppIcon } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Tratamentos', href: '#tratamentos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Atendimento online', href: '#como-funciona' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    setMenuOpen(false);
    const offset = 88;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
    window.history.replaceState(null, '', href);
  };

  return (
    <header className="fixed top-2 sm:top-3 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:pointer-events-auto focus:absolute focus:top-2 focus:left-6 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0E5A52] focus:text-white focus:rounded-md focus:font-semibold"
      >
        Ir para o conteúdo principal
      </a>

      {/* Translucent Floating Glassmorphism Bar */}
      <div
        className={`pointer-events-auto max-w-7xl mx-auto px-3.5 sm:px-6 h-14 sm:h-[60px] rounded-2xl sm:rounded-full flex items-center justify-between gap-4 sm:gap-6 transition-all duration-300 backdrop-blur-md ${
          scrolled
            ? 'bg-white/95 border border-[#0E5A52]/12 shadow-[0_12px_34px_-12px_rgba(9,58,53,0.18)]'
            : 'bg-white/88 border border-white/80 shadow-[0_8px_24px_-12px_rgba(9,58,53,0.14)]'
        }`}
      >
        {/* Zone 1: Official Transparent Brand Lockup */}
        <a
          href="#inicio"
          onClick={(e) => handleAnchorClick(e, '#inicio')}
          className="inline-flex items-center shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F] rounded-sm"
        >
          <img
            src="/assets/brand/douglas-lockup-light.png"
            alt="Douglas Leão — Fisioterapia e Osteopatia"
            referrerPolicy="no-referrer"
            className="h-8 sm:h-9 w-auto object-contain shrink-0"
          />
        </a>

        {/* Zone 2: Single-line Glass Nav Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#0E5A52]/90"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className="relative py-1 hover:text-[#118C59] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#1ECB7F] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={CONTACT.whatsappPresencialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0E5A52] text-white text-xs font-semibold tracking-wide hover:bg-[#118C59] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F] shadow-sm"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Agendar consulta</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#0E5A52]/15 bg-white/70 backdrop-blur-sm text-[#0E5A52] hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Floating Translucent Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden pointer-events-auto max-w-7xl mx-auto mt-2 rounded-2xl bg-white/95 backdrop-blur-xl border border-[#0E5A52]/12 px-5 py-5 space-y-2 shadow-[0_18px_40px_-14px_rgba(9,58,53,0.22)]">
          <nav aria-label="Menu móvel" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="min-h-[44px] flex items-center text-base font-medium text-[#0E5A52] hover:text-[#118C59] border-b border-[#0E5A52]/8 last:border-b-0 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 flex flex-col gap-2">
            <a
              href={CONTACT.whatsappPresencialUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0E5A52] text-white text-sm font-semibold hover:bg-[#118C59] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Presencial em Arapiraca</span>
            </a>
            <a
              href={CONTACT.whatsappOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full border border-[#0E5A52]/20 text-[#0E5A52] text-sm font-semibold hover:border-[#118C59] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#118C59]" />
              <span>Atendimento online (Brasil)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
