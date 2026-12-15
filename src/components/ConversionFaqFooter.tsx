import { useState } from 'react';
import { ChevronDown, Clock, Instagram, MapPin, Phone, Shield } from 'lucide-react';
import {
  CONTACT,
  FAQ_ITEMS,
  SERVICES,
  getOnlineWhatsAppUrl,
  getPresencialWhatsAppUrl,
} from '../data/content';
import { CurvedSectionDivider, WhatsAppIcon } from './MotionPrimitives';
import { ClinicLocationMap } from './ClinicLocationMap';

export function ConversionFaqFooter() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [patientName, setPatientName] = useState('');
  const [careMode, setCareMode] = useState<'presencial' | 'online'>('presencial');
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);

  const namePart = patientName.trim() ? `Meu nome é ${patientName.trim()}. ` : '';
  const quickWhatsappHref =
    careMode === 'presencial'
      ? getPresencialWhatsAppUrl(
          `Olá, vim pelo site e gostaria de agendar uma consulta presencial em Arapiraca. ${namePart}Tenho interesse em: ${selectedService}.`
        )
      : getOnlineWhatsAppUrl(
          `Olá, vim pelo site e gostaria de saber como funciona o atendimento online. ${namePart}Tenho interesse em: ${selectedService}.`
        );

  return (
    <>
      {/* Presencial Location, Hours, Interactive Map & Clinical Criterion Block */}
      <section className="bg-white text-[#0E5A52] pt-12 pb-18 lg:pt-16 lg:pb-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="bg-[#FAF9F6] border border-[#0E5A52]/12 rounded-[24px] p-7 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="text-center lg:text-left">
                  <p className="inline-flex items-center justify-center lg:justify-start gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#118C59]">
                    <Shield className="w-4 h-4" aria-hidden="true" />
                    <span>Atendimento presencial e online</span>
                  </p>
                  <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.45rem] lg:text-[2.85rem] leading-[1.1] tracking-[-0.02em] text-[#0E5A52] mt-3 [text-wrap:balance]">
                    Atendimento presencial em Arapiraca e{' '}
                    <span className="text-[#118C59] italic font-medium">
                      online para todo o Brasil.
                    </span>
                  </h2>
                  <div
                    className="w-10 h-[2px] bg-[#C8A96A] mx-auto lg:mx-0 mt-4 rounded-full"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed text-left">
                  Seja no consultório em Arapiraca ou por teleconsulta guiada, cada caso passa por
                  critério clínico individualizado e prática baseada em evidências — sem
                  promessas vazias nem retornos desnecessários.
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 gap-4 text-left">
                <div className="bg-white border border-[#0E5A52]/10 rounded-[16px] p-5">
                  <h3 className="text-sm font-semibold text-[#0E5A52] flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#118C59] shrink-0" aria-hidden="true" />
                    <span>{CONTACT.addressLine1}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] mt-1.5 leading-relaxed">
                    {CONTACT.addressLine2}, {CONTACT.addressDistrict}.
                  </p>
                  <p className="text-xs font-semibold text-[#0E5A52] mt-2 flex items-center gap-1.5 tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#C8A96A] shrink-0" aria-hidden="true" />
                    <span>
                      {CONTACT.hoursWeek} · {CONTACT.hoursWeekend}
                    </span>
                  </p>
                </div>
                <div className="bg-white border border-[#0E5A52]/10 rounded-[16px] p-5">
                  <h3 className="text-sm font-semibold text-[#0E5A52]">
                    Triagem criteriosa para o atendimento online
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] mt-1.5 leading-relaxed">
                    Antes de agendar sua consulta por vídeo, verificamos se o seu quadro é indicado
                    para acompanhamento online ou se requer atendimento presencial.
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Google Map for Presencial Location + Como chegar */}
            <ClinicLocationMap />
          </div>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#FFFFFF"
        bottomBg="#093A35"
        strokeColor="rgba(30, 203, 127, 0.25)"
      />

      {/* Final Conversion CTA Band */}
      <section className="bg-[#093A35] text-white pt-14 pb-18 lg:pt-16 lg:pb-22">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1ECB7F] tabular-nums">
            {CONTACT.coverage}
          </p>
          <h2 className="font-serif font-semibold text-[2.1rem] sm:text-[2.8rem] lg:text-[3.3rem] leading-[1.08] tracking-[-0.02em] text-white mt-4 [text-wrap:balance]">
            Pronto para tratar a dor na raiz e{' '}
            <span className="text-[#C8A96A] italic font-medium">voltar à sua rotina</span>
          </h2>
          <div
            className="w-12 h-[2px] bg-[#C8A96A]/85 mx-auto mt-5 rounded-full"
            aria-hidden="true"
          />
          <p className="mt-5 text-base sm:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
            Escolha abaixo o canal direto para sua necessidade: consulta presencial em Arapiraca ou
            atendimento online para todo o Brasil.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={CONTACT.whatsappPresencialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-[320px] sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-[#1ECB7F] text-[#072E2A] text-sm font-semibold hover:bg-[#C8A96A] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shadow-lg"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Presencial · {CONTACT.whatsappPresencialFormatted}</span>
            </a>

            <a
              href={CONTACT.whatsappOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-[320px] sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full border border-white/30 bg-white/10 text-white text-sm font-semibold hover:border-[#1ECB7F] hover:text-[#1ECB7F] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F]"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Online · {CONTACT.whatsappOnlineFormatted}</span>
            </a>
          </div>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#093A35"
        bottomBg="#FAF9F6"
        flip
        strokeColor="rgba(14, 90, 82, 0.08)"
      />

      {/* FAQ Section */}
      <section id="duvidas" className="bg-[#FAF9F6] text-[#0E5A52] pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <div className="text-center lg:text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#118C59]">
                  Dúvidas frequentes
                </p>
                <h2 className="font-serif font-semibold text-[2.05rem] sm:text-[2.65rem] lg:text-[3.1rem] leading-[1.08] tracking-[-0.02em] text-[#0E5A52] mt-3 [text-wrap:balance]">
                  As perguntas mais comuns{' '}
                  <span className="text-[#118C59] italic font-medium">antes da consulta</span>
                </h2>
                <div
                  className="w-10 h-[2px] bg-[#C8A96A] mx-auto lg:mx-0 mt-4 rounded-full"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-4 text-base text-[#475569] leading-relaxed text-left">
                Escolha abaixo o formato de atendimento e envie sua mensagem diretamente pelo
                WhatsApp correspondente.
              </p>

              {/* Quick Interactive WhatsApp Scheduler Card */}
              <div className="mt-8 bg-white border border-[#0E5A52]/10 rounded-[22px] p-6 space-y-4 shadow-[0_14px_38px_-16px_rgba(14,90,82,0.08)] text-left">
                <h3 className="font-serif text-2xl text-[#0E5A52] text-center lg:text-left">
                  Agendamento rápido
                </h3>

                <div>
                  <label
                    htmlFor="care-mode"
                    className="block text-xs font-semibold text-[#0E5A52] mb-1.5"
                  >
                    Modalidade de atendimento
                  </label>
                  <select
                    id="care-mode"
                    value={careMode}
                    onChange={(e) => setCareMode(e.target.value as 'presencial' | 'online')}
                    className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#FAF9F6] border border-[#0E5A52]/15 text-sm text-[#0E5A52] focus:outline-none focus:border-[#118C59]"
                  >
                    <option value="presencial">
                      Presencial em Arapiraca — {CONTACT.whatsappPresencialFormatted}
                    </option>
                    <option value="online">
                      Atendimento Online (Brasil) — {CONTACT.whatsappOnlineFormatted}
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="patient-name"
                    className="block text-xs font-semibold text-[#0E5A52] mb-1.5"
                  >
                    Seu nome
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Ex.: Maria Aparecida"
                    className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#FAF9F6] border border-[#0E5A52]/15 text-sm text-[#0E5A52] placeholder:text-[#475569]/60 focus:outline-none focus:border-[#118C59]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="patient-service"
                    className="block text-xs font-semibold text-[#0E5A52] mb-1.5"
                  >
                    Qual área ou queixa principal?
                  </label>
                  <select
                    id="patient-service"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#FAF9F6] border border-[#0E5A52]/15 text-sm text-[#0E5A52] focus:outline-none focus:border-[#118C59]"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <a
                  href={quickWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#0E5A52] text-white text-sm font-semibold hover:bg-[#118C59] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>
                    {careMode === 'presencial'
                      ? 'Falar no WhatsApp Presencial'
                      : 'Falar no WhatsApp Online'}
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#0E5A52]/12 border-t border-b border-[#0E5A52]/12 text-left">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question} className="py-1">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[56px] py-4 text-left flex items-center justify-between gap-4 text-[#0E5A52] hover:text-[#118C59] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F] rounded-sm"
                    >
                      <span className="text-base sm:text-lg font-semibold leading-snug">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#118C59] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm sm:text-base leading-relaxed text-[#475569]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#FAF9F6"
        bottomBg="#093A35"
        strokeColor="rgba(30, 203, 127, 0.25)"
      />

      {/* Footer */}
      <footer className="bg-[#093A35] text-white pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12 text-left">
            <div className="md:col-span-5">
              <img
                src="/assets/brand/douglas-lockup-dark.png"
                alt="Douglas Leão — Fisioterapia e Osteopatia"
                referrerPolicy="no-referrer"
                className="h-11 sm:h-12 w-auto object-contain object-left"
              />
              <p className="text-xs uppercase tracking-[0.14em] text-[#1ECB7F] mt-3 tabular-nums">
                {CONTACT.specialty}
              </p>
              <p className="mt-3 text-sm text-white/80 leading-relaxed max-w-sm">
                {CONTACT.addressFull}.
              </p>
              <p className="mt-1.5 text-xs text-[#C8A96A] tabular-nums">
                {CONTACT.hoursWeek} · {CONTACT.hoursWeekend}
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1ECB7F] mb-4">
                Navegue
              </p>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <a href="#tratamentos" className="hover:text-[#1ECB7F] transition-colors">
                    Tratamentos
                  </a>
                </li>
                <li>
                  <a href="#sobre" className="hover:text-[#1ECB7F] transition-colors">
                    Sobre o Dr. Douglas Leão
                  </a>
                </li>
                <li>
                  <a href="#avaliacoes" className="hover:text-[#1ECB7F] transition-colors">
                    Avaliações no Google
                  </a>
                </li>
                <li>
                  <a href="#como-funciona" className="hover:text-[#1ECB7F] transition-colors">
                    Atendimento online
                  </a>
                </li>
                <li>
                  <a href="#duvidas" className="hover:text-[#1ECB7F] transition-colors">
                    Dúvidas frequentes
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1ECB7F] mb-4">
                Contato e Redes
              </p>
              <ul className="space-y-3 text-sm text-white/85">
                <li>
                  <a
                    href={CONTACT.whatsappPresencialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#1ECB7F] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#1ECB7F] shrink-0" aria-hidden="true" />
                    <span>Presencial Arapiraca: {CONTACT.whatsappPresencialFormatted}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.whatsappOnlineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#1ECB7F] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C8A96A] shrink-0" aria-hidden="true" />
                    <span>Atendimento Online: {CONTACT.whatsappOnlineFormatted}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#1ECB7F] transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#1ECB7F] shrink-0" aria-hidden="true" />
                    <span>{CONTACT.instagramHandle}</span>
                  </a>
                </li>
                <li className="inline-flex items-start gap-2.5 text-white/75">
                  <MapPin className="w-4 h-4 text-[#C8A96A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{CONTACT.coverage}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65 text-center sm:text-left">
            <p>© {new Date().getFullYear()} {CONTACT.name}. Todos os direitos reservados.</p>
            <p className="tabular-nums">
              Google {CONTACT.googleRating} ({CONTACT.googleReviewsCount} avaliações) · Arapiraca/AL
            </p>
          </div>
        </div>
      </footer>

      {/* Compact Floating WhatsApp Quick Action */}
      <a
        href={CONTACT.whatsappPresencialUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar consulta presencial pelo WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1ECB7F] text-[#072E2A] font-semibold text-sm shadow-lg hover:bg-[#C8A96A] active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white min-h-[48px]"
      >
        <WhatsAppIcon className="w-5 h-5" />
        <span className="hidden sm:inline">Agendar pelo WhatsApp</span>
      </a>
    </>
  );
}
