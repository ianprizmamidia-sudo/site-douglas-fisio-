import { motion, useReducedMotion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';
import { CONTACT, GOOGLE_REVIEWS } from '../data/content';
import { CurvedSectionDivider } from './MotionPrimitives';

function GoogleStar({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#FBBC05" aria-hidden="true">
      <path d="M12 2.25l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.14l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z" />
    </svg>
  );
}

function GoogleMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export function GoogleReviewsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <>
      <section id="avaliacoes" className="bg-[#F2F6F4] text-[#0E5A52] pt-12 pb-18 lg:pt-16 lg:pb-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Header + Centered Verified Google Rating Highlight */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 items-center">
            <div className="max-w-2xl text-center lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#118C59]">
                Avaliações reais no Google
              </p>
              <h2 className="font-serif font-semibold text-[2.1rem] sm:text-[2.75rem] lg:text-[3.15rem] leading-[1.08] tracking-[-0.02em] text-[#0E5A52] mt-2.5 [text-wrap:balance]">
                O que dizem os{' '}
                <span className="text-[#118C59] italic font-medium">
                  pacientes atendidos presencialmente e online
                </span>
              </h2>
              <div
                className="w-10 h-[2px] bg-[#C8A96A] mx-auto lg:mx-0 mt-4 rounded-full"
                aria-hidden="true"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 bg-white border border-[#0E5A52]/10 rounded-2xl px-5 py-3.5 shadow-[0_10px_28px_-16px_rgba(14,90,82,0.12)] shrink-0">
              <GoogleMark className="w-6 h-6 shrink-0" />
              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <span className="font-serif text-2xl font-semibold text-[#0E5A52] leading-none tabular-nums">
                    {CONTACT.googleRating}
                  </span>
                  <div className="flex items-center gap-0.5" aria-label="Nota 5 de 5 estrelas">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <GoogleStar key={n} className="w-4 h-4" />
                    ))}
                  </div>
                </div>
                <span className="text-xs sm:text-sm text-[#475569] tabular-nums flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#118C59]" aria-hidden="true" />
                  <span>{CONTACT.googleReviewsCount} avaliações · {CONTACT.googleBusinessName}</span>
                </span>
              </div>
            </div>
          </div>

          {/* 6 Real Verified Google Review Cards */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {GOOGLE_REVIEWS.map((review, idx) => (
              <motion.article
                key={review.author}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.52,
                  delay: prefersReduced ? 0 : idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-white border border-[#0E5A52]/10 rounded-[22px] p-6 sm:p-7 shadow-[0_12px_34px_-18px_rgba(14,90,82,0.1)] flex flex-col justify-between gap-5 text-left"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5" aria-label="5 de 5 estrelas">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <GoogleStar key={n} className="w-4 h-4" />
                      ))}
                    </div>
                    <GoogleMark className="w-4 h-4 opacity-85" />
                  </div>

                  <p className="mt-4 text-[15px] leading-[1.65] text-[#334155]">
                    “{review.text}”
                  </p>
                </div>

                <div className="pt-4 border-t border-[#0E5A52]/8 flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#0E5A52]">{review.author}</p>
                  <span className="text-[11px] font-medium text-[#475569]">Google</span>
                </div>
              </motion.article>
            ))}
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
