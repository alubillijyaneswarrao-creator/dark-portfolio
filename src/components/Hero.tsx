import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import HeroBackground from './HeroBackground';
import { roles } from '../data';

interface HeroProps {
  onCtaClick: () => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const blurRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ ease: 'power3.out' });

      if (nameRef.current) {
        tl.fromTo(
          nameRef.current,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 1.2, delay: 0.1 }
        );
      }

      if (blurRef.current) {
        tl.fromTo(
          blurRef.current.children,
          { opacity: 0, y: 20, filter: 'blur(10px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, stagger: 0.1, delay: 0.3 },
          '-=0.5'
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Cycle roles
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden">
      <HeroBackground />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <div ref={blurRef}>
          <p className="blur-in text-xs text-muted uppercase tracking-[0.3em] mb-8">
            COLLECTION '26
          </p>
        </div>

        <h1
          ref={nameRef}
          className="name-reveal text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6"
        >
          Michael Smith
        </h1>

        <p className="text-sm md:text-base text-muted mb-4">
          A{' '}
          <span key={roleIndex} className="animate-role-fade-in font-display italic text-text-primary inline-block">
            {roles[roleIndex]}
          </span>{' '}
          lives in Chicago.
        </p>

        <p className="text-sm md:text-base text-muted max-w-md mb-12">
          Designing seamless digital interactions by focusing on the unique nuances which bring systems to life.
        </p>

        <div className="inline-flex gap-4">
          <button
            onClick={onCtaClick}
            className="group relative rounded-full text-sm px-7 py-3.5 overflow-hidden transition-transform duration-300 hover:scale-105"
          >
            <span className="absolute inset-0 bg-text-primary group-hover:bg-bg transition-colors" />
            <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity accent-gradient" />
            <span className="relative text-bg group-hover:text-text-primary transition-colors">
              See Works
            </span>
          </button>
          <button className="group relative rounded-full text-sm px-7 py-3.5 overflow-hidden transition-transform duration-300 hover:scale-105 border-2 border-stroke bg-bg text-text-primary hover:border-transparent">
            <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity accent-gradient" />
            <span className="relative">Reach out...</span>
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
        <span className="text-xs text-muted uppercase tracking-[0.2em]">SCROLL</span>
        <div className="w-px h-10 bg-stroke relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-text-primary animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}