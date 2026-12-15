import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CONTACT } from '../data/content';

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: 'bottom' | 'top' | 'left' | 'right';
  delay?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  direction = 'bottom',
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion();

  const offsets = {
    bottom: { y: 20, x: 0 },
    top: { y: -20, x: 0 },
    left: { x: -24, y: 0 },
    right: { x: 24, y: 0 },
  };

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.56,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smooth curved S-step architectural section divider.
 */
export function CurvedSectionDivider({
  topBg = '#FFFFFF',
  bottomBg = '#F2F6F4',
  flip = false,
  strokeColor = 'rgba(14, 90, 82, 0.08)',
}: {
  topBg?: string;
  bottomBg?: string;
  flip?: boolean;
  strokeColor?: string;
}) {
  return (
    <div
      className="w-full overflow-hidden leading-none select-none pointer-events-none -mb-px"
      style={{ backgroundColor: topBg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className={`w-full h-7 sm:h-10 lg:h-12 block ${flip ? '-scale-x-100' : ''}`}
      >
        <path
          d="M0 0H768C792 0 815 6 836 16.5L872 35C893 45.5 916 48 940 48H1440V48H0V0Z"
          fill={bottomBg}
        />
        <path
          d="M0 0.5H768C792 0.5 815 6.5 836 17L872 35.5C893 46 916 47.5 940 47.5H1440"
          fill="none"
          stroke={strokeColor}
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M19.05 4.91A9.816 9.816 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01Zm-7.01 15.24h-.01a8.24 8.24 0 0 1-4.21-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.21 8.21 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.2 8.23Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Frosted rotating circular seal displaying '5,0 no Google · 22 avaliações'.
 */
export function RotatingSeal({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center w-32 h-32 sm:w-36 sm:h-36 select-none ${className}`}
      aria-label={`Selo ${CONTACT.googleRating} no Google com ${CONTACT.googleReviewsCount} avaliações`}
    >
      <div className="absolute inset-2 rounded-full bg-white/92 backdrop-blur-md border border-[#C8A96A]/45 shadow-[0_12px_32px_-8px_rgba(9,58,53,0.28)]" />

      <svg
        viewBox="0 0 180 180"
        className="relative w-full h-full texto-circular-spin text-[#0E5A52]"
        aria-hidden="true"
      >
        <defs>
          <path
            id="sealCirclePathLight"
            d="M 90, 90 m -66, 0 a 66,66 0 1,1 132,0 a 66,66 0 1,1 -132,0"
          />
        </defs>
        <text
          fill="currentColor"
          className="text-[9.5px] font-semibold tracking-[0.19em] uppercase"
        >
          <textPath href="#sealCirclePathLight" startOffset="0%">
            5,0 NO GOOGLE · 22 AVALIAÇÕES · +14 ANOS ·
          </textPath>
        </text>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        <span className="font-serif text-xl sm:text-2xl font-medium text-[#0E5A52] leading-none tabular-nums">
          {CONTACT.googleRating}
        </span>
        <span className="text-[10px] font-semibold tracking-[0.14em] text-[#C8A96A] mt-1">
          ★★★★★
        </span>
        <span className="text-[8.5px] font-semibold tracking-wider text-[#475569] mt-0.5 uppercase tabular-nums">
          {CONTACT.googleReviewsCount} no Google
        </span>
      </div>
    </div>
  );
}
