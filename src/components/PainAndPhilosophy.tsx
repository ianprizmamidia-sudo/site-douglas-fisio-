import { CONTACT, PAIN_BARRIERS } from '../data/content';
import { CurvedSectionDivider, ScrollReveal, WhatsAppIcon } from './MotionPrimitives';

const TIMELINE_123 = [
  {
    step: '1',
    title: 'Escuta clínica e histórico da dor',
    text: 'Entendemos tudo o que você já tentou antes, como a dor se comporta no seu dia a dia e quais limitações estão em jogo.',
  },
  {
    step: '2',
    title: 'Avaliação osteopática e neurofuncional',
    text: 'Investigação minuciosa da coluna, das articulações e dos mecanismos de dor com base em evidências e neurociência moderna.',
  },
  {
    step: '3',
    title: 'Conduta objetiva e centrada em você',
    text: 'Plano claro e individualizado para ir direto ao ponto da dor, sem protocolos genéricos nem retornos desnecessários.',
  },
];

export function PainAndPhilosophy() {
  return (
    <>
      {/* Section 1 after Hero: Elevated Editorial Heading + Centered Subtitle + Alternating Pain Cards */}
      <section className="relative bg-[#FAF9F6] text-[#0E5A52] pt-14 pb-22 lg:pt-20 lg:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
          {/* Flanking Slightly Tilted Photos on Desktop (xl+) with Alternating Slide-In */}
          <ScrollReveal
            direction="left"
            className="hidden xl:block absolute left-4 top-20 w-52 pointer-events-none select-none"
          >
            <div className="-rotate-3 rounded-[20px] overflow-hidden border border-[#0E5A52]/10 shadow-[0_18px_40px_-14px_rgba(14,90,82,0.16)] bg-white p-1.5">
              <img
                src="/src/assets/images/douglas_osteopatia_coluna_1797350667523.jpg"
                alt="Douglas Leão aplicando terapia manual osteopática na coluna"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover rounded-[14px]"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal
            direction="right"
            className="hidden xl:block absolute right-4 bottom-8 w-52 pointer-events-none select-none"
          >
            <div className="rotate-3 rounded-[20px] overflow-hidden border border-[#0E5A52]/10 shadow-[0_18px_40px_-14px_rgba(14,90,82,0.16)] bg-white p-1.5">
              <img
                src="/src/assets/images/douglas_dor_muscular_1797350667844.jpg"
                alt="Douglas Leão realizando avaliação musculoesquelética de joelho em consultório"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover rounded-[14px]"
              />
            </div>
          </ScrollReveal>

          {/* Centered Statement Header & Centered Subtitle on BOTH Desktop and Mobile */}
          <ScrollReveal direction="bottom" className="max-w-3xl mx-auto text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#118C59]">
              A dor que persiste
            </p>
            <h2 className="font-serif font-semibold text-[2.1rem] sm:text-[2.75rem] lg:text-[3.35rem] leading-[1.08] tracking-[-0.02em] text-[#0E5A52] mt-3 [text-wrap:balance]">
              Se você já tentou tratar antes,{' '}
              <span className="text-[#118C59] italic font-medium">
                a causa pode não ter sido investigada.
              </span>
            </h2>
            <div
              className="w-12 h-[2px] bg-[#C8A96A] mx-auto mt-5 rounded-full"
              aria-hidden="true"
            />
            <p className="mt-5 text-[15px] sm:text-[1.0625rem] leading-[1.68] text-[#475569] max-w-2xl mx-auto text-center">
              Muitas pessoas chegam após meses ou anos convivendo com dores na coluna, musculares ou
              crônicas, acreditando que já tentaram de tudo — quando faltava unir avaliação precisa,
              osteopatia e neurociência aplicada à dor.
            </p>
          </ScrollReveal>

          {/* 4 Pain Cards Grid (Left-aligned text inside cards + Alternating Left/Right Entrance) */}
          <div className="mt-11 max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5 relative z-10 text-left">
            {PAIN_BARRIERS.map((item, idx) => (
              <ScrollReveal
                key={item.title}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={idx * 0.06}
                className="bg-white border border-[#0E5A52]/10 rounded-[20px] p-6 sm:p-7 hover:border-[#1ECB7F]/60 hover:shadow-[0_14px_34px_-12px_rgba(14,90,82,0.12)] transition-all"
              >
                <h3 className="text-base sm:text-lg font-semibold text-[#0E5A52] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="bottom" delay={0.12} className="mt-10 max-w-xl mx-auto text-center">
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Superar a dor vai além do alívio físico momentâneo. Exige critério clínico, ciência
              atualizada e um olhar atento para a sua história.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#FAF9F6"
        bottomBg="#F2F6F4"
        flip
        strokeColor="rgba(14, 90, 82, 0.08)"
      />

      {/* Section 3: Conversa / Avaliação */}
      <section className="bg-[#F2F6F4] text-[#0E5A52] pt-14 pb-18 lg:pt-18 lg:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left: Tall Vertical 3:4 Photo */}
            <div className="lg:col-span-5">
              <div className="rounded-[24px] overflow-hidden border border-[#0E5A52]/10 bg-white shadow-[0_20px_50px_-18px_rgba(14,90,82,0.16)]">
                <img
                  src="/src/assets/images/douglas_avaliacao_clinica_1797350667150.jpg"
                  alt="Douglas Leão realizando avaliação clínica de coluna cervical e ombro em consultório"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[3/4] object-cover object-top"
                />
              </div>
            </div>

            {/* Right: Copy + Vertical 1-2-3 Timeline + CTA */}
            <div className="lg:col-span-7">
              <div className="text-center lg:text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#118C59]">
                  Ciência, prática e acolhimento
                </p>
                <h2 className="font-serif font-semibold text-[2.05rem] sm:text-[2.65rem] lg:text-[3.1rem] leading-[1.08] tracking-[-0.02em] text-[#0E5A52] mt-3 [text-wrap:balance]">
                  Antes de qualquer conduta,{' '}
                  <span className="text-[#118C59] italic font-medium">
                    o paciente no centro da avaliação.
                  </span>
                </h2>
                <div
                  className="w-10 h-[2px] bg-[#C8A96A] mx-auto lg:mx-0 mt-4 rounded-full"
                  aria-hidden="true"
                />
              </div>

              <div className="text-left">
                <p className="mt-5 text-[15px] sm:text-[1.0625rem] leading-[1.65] text-[#475569] max-w-2xl">
                  Desde 2013 estudando dor, o Dr. Douglas Leão não aplica receitas prontas. Cada
                  consulta parte de uma escuta ativa, raciocínio clínico baseado em evidências e
                  investigação precisa do que mantém o seu desconforto.
                </p>
                <p className="mt-3 text-[15px] sm:text-[1.0625rem] leading-[1.65] text-[#475569] max-w-2xl">
                  Você compreende o que está acontecendo e participa ativamente do seu processo de
                  recuperação — seja presencialmente em Arapiraca ou no atendimento online.
                </p>

                {/* Vertical 1-2-3 Timeline */}
                <div className="mt-7 relative pl-9 space-y-5">
                  <div
                    className="absolute left-3.5 top-3 bottom-3 w-[1.5px] bg-[#1ECB7F]/40"
                    aria-hidden="true"
                  />
                  {TIMELINE_123.map((item) => (
                    <div key={item.step} className="relative">
                      <span className="absolute -left-9 top-0.5 w-7 h-7 rounded-full bg-[#0E5A52] text-white text-xs font-semibold flex items-center justify-center tabular-nums shadow-sm">
                        {item.step}
                      </span>
                      <h3 className="text-base font-semibold text-[#0E5A52]">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#475569]">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3">
                <a
                  href={CONTACT.whatsappPresencialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0E5A52] text-white text-sm font-semibold hover:bg-[#118C59] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Agendar presencial (Arapiraca)</span>
                </a>
                <a
                  href={CONTACT.whatsappOnlineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#0E5A52]/20 bg-white text-[#0E5A52] text-sm font-semibold hover:border-[#118C59] hover:text-[#118C59] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F]"
                >
                  <span>Saber sobre o online</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#F2F6F4"
        bottomBg="#FAF9F6"
        strokeColor="rgba(14, 90, 82, 0.08)"
      />
    </>
  );
}
