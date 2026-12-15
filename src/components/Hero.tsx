import { ArrowRight } from 'lucide-react';
import { CONTACT } from '../data/content';
import { CurvedSectionDivider, RotatingSeal, WhatsAppIcon } from './MotionPrimitives';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative bg-[#093A35] text-white overflow-hidden lg:min-h-[680px] lg:h-[calc(100vh-16px)] lg:max-h-[860px] flex flex-col justify-between"
    >
      {/* Desktop-ONLY True Full-Bleed 16:9 Hero Image Layer (Douglas framed right, clear dark-teal left area) */}
      <div className="hidden lg:block absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src="/assets/aistudio/Man_posing_for_physiotherapy_web__f692fd2f_f930a4b1.jpg"
          alt="Douglas Leão, Fisioterapeuta e Osteopata, sorrindo de jaleco verde-petróleo em clínica moderna"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[82%_14%] select-none"
        />
        {/* Subtle left-side reading protection wash (never covers Douglas's body/face on the right) */}
        <div
          className="absolute inset-y-0 left-0 w-[56%] bg-gradient-to-r from-[#072E2A]/90 via-[#083833]/55 via-60% to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Hero Copy Container */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-22 sm:pt-26 lg:pt-24 lg:pb-20 flex-1 flex flex-col justify-center">
        <div className="max-w-[38rem] xl:max-w-[42rem] mx-auto lg:mx-0 text-center lg:text-left">
          <p className="text-[11px] sm:text-[13px] font-semibold tracking-[0.15em] uppercase text-[#1ECB7F] mb-3.5">
            {CONTACT.specialty}
          </p>

          <h1 className="font-serif font-semibold text-[2.45rem] sm:text-[3.3rem] lg:text-[4.15rem] xl:text-[4.6rem] leading-[1.03] tracking-[-0.025em] text-white [text-wrap:balance]">
            Há mais de 14 anos resolvendo{' '}
            <span className="text-[#C8A96A] italic font-medium">
              o que tentaram tratar antes.
            </span>
          </h1>

          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[1.0625rem] leading-[1.6] text-white/85 max-w-md lg:max-w-lg mx-auto lg:mx-0">
            <strong className="font-semibold text-white">Dr. Douglas Leão</strong> une
            Neurociência e Osteopatia aplicada à dor para dores na coluna, musculares e crônicas —
            presencial em Arapiraca e online para todo o Brasil.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center lg:items-center justify-center lg:justify-start gap-3">
            <a
              href={CONTACT.whatsappPresencialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-[310px] sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-[#1ECB7F] text-[#072E2A] text-sm font-semibold tracking-wide hover:bg-[#C8A96A] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white min-h-[48px] shadow-[0_12px_28px_-8px_rgba(7,46,42,0.45)]"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Consulta presencial · Arapiraca</span>
            </a>

            <a
              href={CONTACT.whatsappOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-[310px] sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm font-semibold hover:border-[#1ECB7F] hover:text-[#1ECB7F] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F]"
            >
              <span>Atendimento online · Brasil</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Rotating Circular Seal positioned neatly above bottom divider */}
        <div className="hidden lg:block absolute lg:right-56 xl:right-[30%] bottom-18">
          <RotatingSeal />
        </div>
      </div>

      {/* Mobile-ONLY (< sm): Full-width seamless portrait photo */}
      <div className="sm:hidden relative w-full bg-[#093A35] mt-6 overflow-hidden">
        <img
          src="/assets/aistudio/Man_looking_at_camera_9dafb6dd_531c34fc.jpg"
          alt="Douglas Leão, Fisioterapeuta e Osteopata, sorrindo de jaleco verde-petróleo em clínica"
          referrerPolicy="no-referrer"
          className="w-full h-[430px] object-cover object-[50%_76%] block select-none"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#093A35] via-[#093A35]/45 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Tablet-ONLY (sm..md): Full-width 16:9 clinic & portrait photo with zero side gaps */}
      <div className="hidden sm:block lg:hidden relative w-full bg-[#093A35] mt-6 overflow-hidden">
        <img
          src="/assets/aistudio/Man_posing_for_physiotherapy_web__f692fd2f_f930a4b1.jpg"
          alt="Douglas Leão, Fisioterapeuta e Osteopata, sorrindo de jaleco verde-petróleo em clínica moderna"
          referrerPolicy="no-referrer"
          className="w-full aspect-[16/9] max-h-[540px] object-cover object-[80%_14%] block select-none"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#093A35] via-[#093A35]/45 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Curved Architectural Divider anchored directly over bottom edge of hero across ALL viewports (zero bottom green strip) */}
      <div className="absolute -bottom-px inset-x-0 z-10 pointer-events-none">
        <CurvedSectionDivider
          topBg="transparent"
          bottomBg="#FAF9F6"
          strokeColor="rgba(14, 90, 82, 0.08)"
        />
      </div>
    </section>
  );
}
