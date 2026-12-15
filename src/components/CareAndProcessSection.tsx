import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CARE_CARDS, CONTACT, ONLINE_STEPS } from '../data/content';
import { CurvedSectionDivider, WhatsAppIcon } from './MotionPrimitives';

export function CareAndProcessSection() {
  const prefersReduced = useReducedMotion();

  // Interactive auto-scrolling + draggable/swipeable marquee refs
  const trackScrollRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const resumeAutoAtRef = useRef(0);
  const [isGrabbing, setIsGrabbing] = useState(false);

  // Progressive Scroll-Revealed Timeline Progress Line
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const marqueeItems = [...CARE_CARDS, ...CARE_CARDS];

  // Smooth continuous auto-scroll loop that NEVER blocks manual touch/mouse dragging
  useEffect(() => {
    if (prefersReduced) return;
    let rafId: number;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;
      const el = trackScrollRef.current;

      if (el && !isDraggingRef.current && Date.now() > resumeAutoAtRef.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += dt * 0.045;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReduced]);

  const handleTrackScroll = () => {
    const el = trackScrollRef.current;
    if (!el || isDraggingRef.current) return;
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth <= 0) return;
    if (el.scrollLeft >= halfWidth) {
      el.scrollLeft -= halfWidth;
    } else if (el.scrollLeft <= 2) {
      el.scrollLeft += halfWidth;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only engage mouse drag on non-touch pointers (touch uses native smooth scroll)
    if (e.pointerType === 'touch') {
      resumeAutoAtRef.current = Date.now() + 1800;
      return;
    }
    const el = trackScrollRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    setIsGrabbing(true);
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = trackScrollRef.current;
    if (!el) return;
    const delta = e.clientX - dragStartXRef.current;
    el.scrollLeft = dragStartScrollRef.current - delta;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsGrabbing(false);
    resumeAutoAtRef.current = Date.now() + 1400;
    const el = trackScrollRef.current;
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
  };

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackScrollRef.current;
    if (!el) return;
    resumeAutoAtRef.current = Date.now() + 2000;
    const halfWidth = el.scrollWidth / 2;
    if (dir === -1 && el.scrollLeft < 340 && halfWidth > 0) {
      el.scrollLeft += halfWidth;
    }
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <>
      {/* Section: O que muda quando o tratamento une ciência, prática e acolhimento */}
      <section className="bg-white text-[#0E5A52] pt-12 pb-18 lg:pt-16 lg:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-2xl mx-auto sm:mx-0 text-center sm:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#118C59]">
                Neurociência + Osteopatia
              </p>
              <h2 className="font-serif font-semibold text-[2.1rem] sm:text-[2.75rem] lg:text-[3.15rem] leading-[1.08] tracking-[-0.02em] text-[#0E5A52] mt-3 [text-wrap:balance]">
                O que muda quando o tratamento une{' '}
                <span className="text-[#118C59] italic font-medium">
                  precisão clínica e acolhimento
                </span>
              </h2>
              <div
                className="w-10 h-[2px] bg-[#C8A96A] mx-auto sm:mx-0 mt-4 rounded-full"
                aria-hidden="true"
              />
            </div>

            {/* Interactive Left/Right Controls for Mobile & Desktop */}
            <div className="flex items-center justify-center sm:justify-end gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Deslizar cards para a esquerda"
                className="w-10 h-10 rounded-full border border-[#0E5A52]/15 bg-[#FAF9F6] text-[#0E5A52] flex items-center justify-center hover:bg-[#0E5A52] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Deslizar cards para a direita"
                className="w-10 h-10 rounded-full border border-[#0E5A52]/15 bg-[#FAF9F6] text-[#0E5A52] flex items-center justify-center hover:bg-[#0E5A52] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Scrollable + Draggable + Auto-Gliding Track */}
        <div className="mt-9">
          <div
            ref={trackScrollRef}
            onScroll={handleTrackScroll}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onTouchStart={() => {
              resumeAutoAtRef.current = Date.now() + 2000;
            }}
            onWheel={() => {
              resumeAutoAtRef.current = Date.now() + 1800;
            }}
            className={`flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar px-5 sm:px-8 pb-4 select-none ${
              isGrabbing ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            aria-label="Diferenciais clínicos do atendimento de Douglas Leão"
          >
            {marqueeItems.map((card, idx) => (
              <article
                key={`${card.title}-${idx}`}
                aria-hidden={idx >= CARE_CARDS.length ? true : undefined}
                className="shrink-0 w-[275px] sm:w-[310px] md:w-[320px] bg-[#FAF9F6] border border-[#0E5A52]/10 rounded-[24px] overflow-hidden flex flex-col shadow-[0_14px_38px_-16px_rgba(14,90,82,0.1)] text-left"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#F2F6F4] shrink-0">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-start">
                  <h3 className="font-serif text-2xl text-[#0E5A52] leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#FFFFFF"
        bottomBg="#F2F6F4"
        strokeColor="rgba(14, 90, 82, 0.08)"
      />

      {/* Section: Atendimento Online — Passo a passo real */}
      <section
        id="como-funciona"
        className="bg-[#F2F6F4] text-[#0E5A52] pt-12 pb-18 lg:pt-18 lg:pb-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Sticky Left Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="text-center lg:text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#118C59]">
                  Atendimento online · Todo o Brasil
                </p>
                <h2 className="font-serif font-semibold text-[2.1rem] sm:text-[2.75rem] lg:text-[3.25rem] leading-[1.08] tracking-[-0.02em] text-[#0E5A52] mt-3 [text-wrap:balance]">
                  Atendimento online,{' '}
                  <span className="text-[#118C59] italic font-medium">passo a passo</span>
                </h2>
                <div
                  className="w-10 h-[2px] bg-[#C8A96A] mx-auto lg:mx-0 mt-4 rounded-full"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-4 text-base leading-[1.68] text-[#475569] text-left">
                Para quem está em outra cidade do Brasil ou até no exterior: um processo clínico
                criterioso em 6 etapas — da triagem inicial aos exercícios em casa no seu próprio
                ritmo.
              </p>

              <div className="mt-8 flex justify-center lg:justify-start">
                <a
                  href={CONTACT.whatsappOnlineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0E5A52] text-white text-sm font-semibold hover:bg-[#118C59] transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECB7F]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Quero saber sobre o atendimento online</span>
                </a>
              </div>
            </div>

            {/* Right Column: Vertical Timeline with Slow One-by-One Staggered Alternating Entrance */}
            <div ref={timelineRef} className="lg:col-span-7 relative pl-10 sm:pl-14 text-left">
              <div
                className="absolute left-4 sm:left-5 top-4 bottom-4 w-[2px] bg-[#0E5A52]/12 rounded-full"
                aria-hidden="true"
              />
              <motion.div
                style={prefersReduced ? { scaleY: 1 } : { scaleY: lineScaleY }}
                className="origin-top absolute left-4 sm:left-5 top-4 bottom-4 w-[2px] bg-[#1ECB7F] rounded-full"
                aria-hidden="true"
              />

              <motion.div
                className="space-y-6"
                initial={prefersReduced ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: prefersReduced ? 0 : 0.65,
                      delayChildren: prefersReduced ? 0 : 0.18,
                    },
                  },
                }}
              >
                {ONLINE_STEPS.map((item, idx) => (
                  <motion.div
                    key={item.step}
                    variants={
                      prefersReduced
                        ? undefined
                        : {
                            hidden: { opacity: 0, x: idx % 2 === 0 ? -28 : 28 },
                            visible: {
                              opacity: 1,
                              x: 0,
                              transition: {
                                duration: 0.95,
                                ease: [0.22, 1, 0.36, 1],
                              },
                            },
                          }
                    }
                    className="relative"
                  >
                    {/* Step Circle Marker */}
                    <span className="absolute -left-10 sm:-left-14 top-6 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0E5A52] border-2 border-[#1ECB7F] text-white text-xs sm:text-sm font-semibold flex items-center justify-center tabular-nums shadow-sm z-10">
                      {item.step}
                    </span>

                    <div className="bg-white border border-[#0E5A52]/10 rounded-[20px] p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(14,90,82,0.08)]">
                      <h3 className="text-[1.0625rem] sm:text-xl font-semibold tracking-tight text-[#0E5A52] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] sm:text-base leading-[1.68] text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <CurvedSectionDivider
        topBg="#F2F6F4"
        bottomBg="#FFFFFF"
        flip
        strokeColor="rgba(14, 90, 82, 0.08)"
      />
    </>
  );
}
