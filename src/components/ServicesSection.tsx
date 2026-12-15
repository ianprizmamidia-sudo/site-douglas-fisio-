import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SERVICES } from '../data/content';
import { CurvedSectionDivider, WhatsAppIcon } from './MotionPrimitives';

export function ServicesSection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);

  // Mobile native horizontal scroll-snap container + per-card refs
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const mobileCardRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollRafRef = useRef<number | null>(null);
  const ignoreScrollUntilRef = useRef<number>(0);

  const total = SERVICES.length;
  const current = SERVICES[activeIndex];

  const scrollMobileToIndex = useCallback((idx: number) => {
    const track = mobileTrackRef.current;
    const card = mobileCardRefs.current[idx];
    if (!track || !card) return;
    ignoreScrollUntilRef.current = Date.now() + 260;
    const targetLeft = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, []);

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % total;
    setDirection(1);
    setActiveIndex(nextIdx);
    scrollMobileToIndex(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + total) % total;
    setDirection(-1);
    setActiveIndex(prevIdx);
    scrollMobileToIndex(prevIdx);
  };

  const handleSelectIndex = (idx: number) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);
    scrollMobileToIndex(idx);
  };

  // Sync activeIndex when user swipes/scrolls natively on mobile
  const handleMobileScroll = () => {
    if (Date.now() < ignoreScrollUntilRef.current) return;
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      if (Date.now() < ignoreScrollUntilRef.current) return;
      const track = mobileTrackRef.current;
      if (!track) return;
      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;

      mobileCardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const cardCenter = card.offsetLeft + card.clientWidth / 2;
        const dist = Math.abs(cardCenter - trackCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    });
  };

  // Tablet & Desktop autoplay (md+)
  useEffect(() => {
    if (isPaused || prefersReduced) return;
    if (typeof window === 'undefined' || !window.matchMedia('(min-width: 768px)').matches) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReduced, total]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  return (
    <>
      <section
        id="tratamentos"
        className="bg-[#FAF9F6] text-[#0E5A52] pt-12 pb-14 lg:pt-16 lg:pb-16 overflow-x-clip"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Consistent Bold Editorial Section Heading */}
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#118C59]">
              Especialidades e atuação
            </p>
            <h2 className="font-serif font-semibold text-[2.1rem] sm:text-[2.75rem] lg:text-[3.25rem] leading-[1.08] tracking-[-0.02em] text-[#0E5A52] mt-2.5 [text-wrap:balance]">
              O que o{' '}
              <span className="text-[#118C59] italic font-medium">Douglas trata</span>
            </h2>
            <div
              className="w-12 h-[2px] bg-[#C8A96A] mx-auto mt-4 rounded-full"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* MOBILE (< md): Horizontal Scroll + Snap Center with UNIFORM Fixed Card Height & Smooth Scale Animation */}
        <div
          className="md:hidden mt-8"
          aria-roledescription="carrossel"
          aria-label="Especialidades e tratamentos do Dr. Douglas Leão"
        >
          <div
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            className="flex items-stretch overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 px-[max(1.25rem,calc((100%-400px)/2))] pb-3"
          >
            {SERVICES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.article
                  key={item.id}
                  ref={(el) => {
                    mobileCardRefs.current[idx] = el;
                  }}
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          scale: isActive ? 1 : 0.96,
                          opacity: isActive ? 1 : 0.85,
                        }
                  }
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="snap-center snap-always shrink-0 w-[calc(100vw-2.5rem)] max-w-[400px] h-[545px] bg-white rounded-[24px] border border-[#0E5A52]/10 shadow-[0_18px_44px_-18px_rgba(14,90,82,0.12)] overflow-hidden flex flex-col text-left"
                >
                  <div className="h-52 w-full bg-[#F2F6F4] shrink-0 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className="w-full h-full object-cover object-[50%_18%] block"
                    />
                  </div>

                  <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between min-h-0">
                    <div className="overflow-hidden">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#118C59]">
                        {item.eyebrow}
                      </p>
                      <h3 className="font-serif font-semibold text-[1.45rem] leading-[1.14] text-[#0E5A52] mt-1.5">
                        {item.title}
                      </h3>
                      <div className="mt-2.5 space-y-2 text-[13.5px] leading-relaxed text-[#475569]">
                        <p className="line-clamp-3">{item.paragraph1}</p>
                        <p className="line-clamp-3">{item.paragraph2}</p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#0E5A52]/8 flex flex-col items-center gap-2 text-center shrink-0">
                      <a
                        href={item.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#0E5A52] text-white text-sm font-semibold hover:bg-[#118C59] transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F]"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Agendar consulta</span>
                      </a>
                      <span className="text-[11px] font-medium text-[#475569] truncate max-w-full">
                        {item.modeLabel}
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* TABLET & DESKTOP (md+): Uniform Fixed-Height Horizontal Card Carousel with Smooth Slide/Fade Animation */}
        <div className="hidden md:block max-w-6xl mx-auto px-6 lg:px-8 mt-10">
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            aria-roledescription="carrossel"
            aria-label="Especialidades e tratamentos do Dr. Douglas Leão"
          >
            <div className="bg-white rounded-[24px] border border-[#0E5A52]/10 shadow-[0_22px_54px_-18px_rgba(14,90,82,0.12)] overflow-hidden h-[430px] lg:h-[460px] relative">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, x: direction * 28 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, x: direction * -28 }
                  }
                  transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-12 items-stretch h-full"
                >
                  <div className="order-last col-span-5 bg-[#F2F6F4] h-full overflow-hidden">
                    <img
                      src={current.image}
                      alt={current.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-[50%_18%] block transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>

                  <div className="col-span-7 p-7 lg:p-10 flex flex-col justify-between h-full text-left">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#118C59]">
                        {current.eyebrow}
                      </p>

                      <h3 className="font-serif font-semibold text-[1.8rem] lg:text-[2.25rem] leading-[1.12] text-[#0E5A52] mt-2">
                        {current.title}
                      </h3>

                      <div className="mt-3.5 lg:mt-4 space-y-2.5 lg:space-y-3 text-sm lg:text-[15px] leading-relaxed text-[#475569]">
                        <p>{current.paragraph1}</p>
                        <p>{current.paragraph2}</p>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 lg:pt-5 border-t border-[#0E5A52]/8 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={current.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#0E5A52] text-white text-sm font-semibold hover:bg-[#118C59] transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F]"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Agendar consulta</span>
                      </a>

                      <span className="text-xs font-medium text-[#475569]">
                        {current.modeLabel}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Navigation Arrows & Slide Indicators Below the Card */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Tratamento anterior"
            className="w-11 h-11 rounded-full border border-[#0E5A52]/15 bg-white text-[#0E5A52] flex items-center justify-center hover:bg-[#0E5A52] hover:text-white hover:border-[#0E5A52] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Selecionar tratamento">
            {SERVICES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={item.title}
                onClick={() => handleSelectIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-7 bg-[#0E5A52]'
                    : 'w-2 bg-[#0E5A52]/25 hover:bg-[#118C59]/60'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Próximo tratamento"
            className="w-11 h-11 rounded-full border border-[#0E5A52]/15 bg-white text-[#0E5A52] flex items-center justify-center hover:bg-[#0E5A52] hover:text-white hover:border-[#0E5A52] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Centered Editorial Closing Phrase */}
        <div className="mt-7 max-w-2xl mx-auto px-5 sm:px-8 text-center">
          <p className="font-serif italic text-lg sm:text-xl text-[#0E5A52]/85 leading-relaxed">
            “Quando avaliamos a pessoa por inteiro — unindo osteopatia e neurociência da dor — o
            tratamento deixa de ser tentativa e passa a ter direção.”
          </p>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#FAF9F6"
        bottomBg="#FFFFFF"
        flip
        strokeColor="rgba(14, 90, 82, 0.08)"
      />
    </>
  );
}
