import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const clients = [
  'Claude AI', 'Vercel', 'Linear', 'Figma',
  'Stripe', 'Notion', 'Supabase', 'Railway',
  'Arc Browser', 'GitHub Copilot',
];

export default function HorizontalScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      const totalWidth = track.scrollWidth;
      const viewportWidth = window.innerWidth;
      const distance = -(totalWidth - viewportWidth);

      gsap.to(track, {
        x: distance,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${totalWidth - viewportWidth}`,
          pin: true,
          scrub: 2,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen bg-bg overflow-hidden"
    >
      <div
        ref={trackRef}
        className="flex items-center h-screen gap-16 px-10 md:px-16 lg:px-20"
        style={{ width: 'max-content' }}
      >
        {clients.map((client, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[260px] md:w-[300px] bg-surface/30 border border-stroke rounded-3xl p-8 text-center hover:bg-surface transition-colors duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-display italic text-text-primary/50">
                {client[0]}
              </span>
            </div>
            <h3 className="text-lg text-text-primary font-display italic">{client}</h3>
            <p className="text-xs text-muted mt-2">Trusted Partner</p>
          </div>
        ))}
      </div>
    </section>
  );
}