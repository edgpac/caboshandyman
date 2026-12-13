import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

interface HeroBrandTitleProps {
  text: string;
  className?: string;
  /** Stack each word on its own line on small screens, one line from lg up. */
  stackOnMobile?: boolean;
  /** Colour the letters pulse to once the reveal finishes. */
  accentColor?: string;
}

const NBSP = ' ';

export default function HeroBrandTitle({
  text,
  className = '',
  stackOnMobile = false,
  accentColor = '#049d8e',
}: HeroBrandTitleProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const words = text.split(' ');

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const letters = root.querySelectorAll<HTMLElement>('[data-letter]');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        letters,
        { opacity: 0, yPercent: 90, rotateX: -80 },
        {
          opacity: 1,
          yPercent: 0,
          rotateX: 0,
          duration: 0.8,
          ease: 'back.out(1.5)',
          stagger: { each: 0.035, from: 'start' },
          delay: 0.15,
          clearProps: 'transform',
        },
      );
      gsap.to(letters, {
        color: accentColor,
        duration: 0.45,
        ease: 'power1.inOut',
        stagger: { each: 0.035, from: 'start' },
        yoyo: true,
        repeat: 1,
        delay: 1.2,
      });
    }, root);

    return () => ctx.revert();
  }, [accentColor]);

  return (
    <span ref={rootRef} className={`inline-block whitespace-nowrap ${className}`} style={{ perspective: '600px' }}>
      <span className="sr-only">{text}</span>
      {words.map((word, wi) => (
        <span key={wi}>
          {wi > 0 && !stackOnMobile ? NBSP : null}
          <span
            aria-hidden="true"
            className={[
              'whitespace-nowrap',
              stackOnMobile ? 'block lg:inline' : 'inline',
              stackOnMobile && wi > 0 ? 'lg:ml-4' : '',
            ].join(' ')}
          >
            {[...word].map((ch, ci) => (
              <span key={ci} data-letter className="inline-block will-change-transform">
                {ch === ' ' ? NBSP : ch}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}
