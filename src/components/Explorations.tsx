import { useEffect, useRef, useState } from 'react';  
import { motion } from 'framer-motion';  
import { gsap } from 'gsap';  
import { ScrollTrigger } from 'gsap/ScrollTrigger';  

gsap.registerPlugin(ScrollTrigger);  

const items = [  
  { id: 1, title: 'Abstract Forms', color: '#2a2a2a', rotation: Math.random() * 4 - 2 },  
  { id: 2, title: 'Generative Lines', color: '#1e1e1e', rotation: Math.random() * 4 - 2 },  
  { id: 3, title: 'Spatial Depth', color: '#252525', rotation: Math.random() * 4 - 2 },  
  { id: 4, title: 'Light Studies', color: '#1a1a1a', rotation: Math.random() * 4 - 2 },  
  { id: 5, title: 'Geometric Flow', color: '#222222', rotation: Math.random() * 4 - 2 },  
  { id: 6, title: 'Chromatic Shift', color: '#2e2e2e', rotation: Math.random() * 4 - 2 },  
];  

export default function Explorations() {  
  const sectionRef = useRef<HTMLDivElement>(null);  
  const contentRef = useRef<HTMLDivElement>(null);  
  const col1Ref = useRef<HTMLDivElement>(null);  
  const col2Ref = useRef<HTMLDivElement>(null);  
  const [selectedItem, setSelectedItem] = useState<number | null>(null);  

  useEffect(() => {  
    const ctx = gsap.context(() => {  
      // Pin the center content  
      ScrollTrigger.create({  
        trigger: sectionRef.current,  
        start: 'top top',  
        end: 'bottom center',  
        pin: contentRef.current,  
        pinSpacing: false,  
      });  

      // Parallax columns  
      if (col1Ref.current) {  
        gsap.to(col1Ref.current, {  
          y: -200,  
          ease: 'none',  
          scrollTrigger: {  
            trigger: sectionRef.current,  
            start: 'top top',  
            end: 'bottom bottom',  
            scrub: 1.5,  
          },  
        });  
      }  

      if (col2Ref.current) {  
        gsap.to(col2Ref.current, {  
          y: 200,  
          ease: 'none',  
          scrollTrigger: {  
            trigger: sectionRef.current,  
            start: 'top top',  
            end: 'bottom bottom',  
            scrub: 1.5,  
          },  
        });  
      }  
    }, sectionRef);  

    return () => ctx.revert();  
  }, []);  

  const leftItems = items.filter((_, i) => i % 2 === 0);  
  const rightItems = items.filter((_, i) => i % 2 === 1);  

  return (  
    <section  
      ref={sectionRef}  
      id="explorations"  
      className="relative min-h-[300vh] bg-bg"  
    >  
           {/* Layer 1: Pinned Center */}  
      <div  
        ref={contentRef}  
        className="h-screen flex flex-col items-center justify-center text-center relative z-10"  
      >  
        <motion.div  
          initial={{ opacity: 0, y: 30 }}  
          whileInView={{ opacity: 1, y: 0 }}  
          viewport={{ once: true }}  
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}  
        >  
          <div className="flex items-center justify-center gap-4 mb-4">  
            <div className="w-8 h-px bg-stroke" />  
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Explorations</span>  
          </div>  
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-text-primary mb-4">  
            Visual <span className="font-display italic">playground</span>  
          </h2>  
          <p className="text-sm md:text-base text-muted max-w-md mx-auto mb-8">  
            Playground for visual and interactive experiments.  
          </p>  
          <button className="group relative rounded-full text-sm px-6 py-2.5 overflow-hidden">  
            <span className="absolute inset-0 bg-surface/50 group-hover:bg-surface transition-colors" />  
            <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity accent-gradient" />  
            <span className="relative flex items-center gap-2 text-text-primary">  
              View on Dribbble <span>→</span>  
            </span>  
          </button>  
        </motion.div>  
      </div>  

      {/* Layer 2: Parallax Columns */}  
      <div className="absolute inset-0 z-20 pointer-events-none">  
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 h-full">  
          <div className="grid grid-cols-2 gap-12 md:gap-40 h-full py-32">  
            {/* Left Column */}  
            <div ref={col1Ref} className="flex flex-col gap-8 pt-20">  
              {leftItems.map((item) => (  
                <div  
                  key={item.id}  
                  onClick={() => setSelectedItem(item.id)}  
                  className="pointer-events-auto aspect-square max-w-[320px] bg-surface border border-stroke rounded-3xl overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-500"  
                  style={{ transform: `rotate(${item.rotation}deg)` }}  
                >  
                  <div  
                    className="w-full h-full flex items-center justify-center"  
                    style={{ backgroundColor: item.color }}  
                  >  
                    <span className="text-text-primary/50 font-display italic text-lg">  
                      {item.title}  
                    </span>  
                  </div>  
                </div>  
              ))}  
            </div>  

            {/* Right Column */}  
            <div ref={col2Ref} className="flex flex-col gap-8 pt-40">  
              {rightItems.map((item) => (  
                <div  
                  key={item.id}  
                  onClick={() => setSelectedItem(item.id)}  
                  className="pointer-events-auto aspect-square max-w-[320px] bg-surface border border-stroke rounded-3xl overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-500"  
                  style={{ transform: `rotate(${item.rotation}deg)` }}  
                >  
                  <div  
                    className="w-full h-full flex items-center justify-center"  
                    style={{ backgroundColor: item.color }}  
                  >  
                    <span className="text-text-primary/50 font-display italic text-lg">  
                      {item.title}  
                    </span>  
                  </div>  
                </div>  
              ))}  
            </div>  
          </div>  
        </div>  
      </div>  

      {/* Lightbox */}  
      {selectedItem && (  
        <div  
          className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-xl flex items-center justify-center cursor-pointer"  
          onClick={() => setSelectedItem(null)}  
        >  
                    <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="w-[90vw] max-w-[800px] aspect-square bg-surface rounded-3xl border border-stroke p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full h-full rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: items.find(i => i.id === selectedItem)?.color }}
            >
              <span className="text-text-primary/50 font-display italic text-4xl">
                {items.find(i => i.id === selectedItem)?.title}
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}