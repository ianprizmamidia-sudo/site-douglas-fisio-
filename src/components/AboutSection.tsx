import { CheckCircle2, Instagram, Star } from 'lucide-react';
import { CONTACT, FORMATIONS } from '../data/content';
import { CurvedSectionDivider, WhatsAppIcon } from './MotionPrimitives';

export function AboutSection() {
  return (
    <>
      <section id="sobre" className="bg-white text-[#0E5A52] pt-10 pb-18 lg:pt-14 lg:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Portrait Column */}
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[420px] rounded-[24px] overflow-hidden border border-[#0E5A52]/10 bg-[#FAF9F6] shadow-[0_20px_50px_-18px_rgba(14,90,82,0.14)]">
                <img
                  src="/assets/aistudio/foto_3_09278a8c.png"
                  alt="Douglas Leão, Fisioterapeuta e Osteopata em Arapiraca"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-[16px] bg-white/94 backdrop-blur-md border border-[#0E5A52]/10 px-5 py-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-serif text-xl text-[#0E5A52]">{CONTACT.name}</p>
                    <p className="text-xs font-semibold text-[#118C59] mt-0.5 tabular-nums">
                      {CONTACT.title} · {CONTACT.city}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="inline-flex items-center gap-1 text-xs font-bold text-[#0E5A52] tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-[#FBBC05] text-[#FBBC05]" aria-hidden="true" />
                      <span>{CONTACT.googleRating}</span>
                    </div>
                    <p className="text-[11px] text-[#475569] tabular-nums">
                      {CONTACT.googleReviewsCount} no Google
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="text-center lg:text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#118C59]">
                  Quem é o profissional
                </p>
                <h2 className="font-serif font-semibold text-[2.05rem] sm:text-[2.65rem] lg:text-[3.05rem] leading-[1.08] tracking-[-0.02em] text-[#0E5A52] mt-2.5 [text-wrap:balance]">
                  Douglas Leão:{' '}
                  <span className="text-[#118C59] italic font-medium">
                    ciência, prática e acolhimento no tratamento da dor.
                  </span>
                </h2>
                <div
                  className="w-10 h-[2px] bg-[#C8A96A] mx-auto lg:mx-0 mt-4 rounded-full"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#475569] text-left">
                <p>
                  Com mais de <strong className="font-semibold text-[#0E5A52]">14 anos de experiência</strong> e
                  estudando dor desde 2013,{' '}
                  <strong className="font-semibold text-[#0E5A52]">Douglas Leão</strong> tem como
                  missão ajudar cada paciente a superar a dor além do físico, unindo{' '}
                  <strong className="font-semibold text-[#0E5A52]">
                    Osteopatia e Neurociências Modernas aplicadas à dor
                  </strong>
                  .
                </p>
                <p>
                  Com foco em{' '}
                  <strong className="font-semibold text-[#0E5A52]">
                    coluna, dores musculoesqueléticas e dores crônicas
                  </strong>
                  , seu trabalho coloca o paciente no centro de uma prática guiada por evidências,
                  escuta ativa e raciocínio clínico individualizado — presencialmente em Arapiraca e
                  online para todo o Brasil.
                </p>
              </div>

              {/* Real Academic & Clinical Formations */}
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 text-left">
                {FORMATIONS.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-[13px] text-[#334155]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#118C59] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <blockquote className="mt-6 py-5 px-6 bg-[#F2F6F4] border border-[#0E5A52]/10 rounded-[18px] text-center lg:text-left">
                <p className="font-serif text-xl sm:text-[1.35rem] text-[#0E5A52] leading-snug">
                  “Superar a dor vai além do físico: exige unir ciência, prática clínica precisa e
                  acolhimento verdadeiro com o paciente no centro.”
                </p>
              </blockquote>

              <div className="mt-7 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3.5">
                <a
                  href={CONTACT.whatsappPresencialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full max-w-[310px] sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0E5A52] text-white text-sm font-semibold hover:bg-[#118C59] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Agendar presencial</span>
                </a>

                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full max-w-[310px] sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-full border border-[#0E5A52]/20 bg-white text-[#0E5A52] text-sm font-semibold hover:border-[#118C59] hover:text-[#118C59] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F]"
                >
                  <Instagram className="w-4 h-4 text-[#118C59] shrink-0" aria-hidden="true" />
                  <span>{CONTACT.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#FFFFFF"
        bottomBg="#F2F6F4"
        strokeColor="rgba(14, 90, 82, 0.08)"
      />
    </>
  );
}
