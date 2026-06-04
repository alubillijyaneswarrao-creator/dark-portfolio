import { useState, useCallback, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SelectedWorks from './components/SelectedWorks';
import ProjectCard from './components/ProjectCard';
import HorizontalScroll from './components/HorizontalScroll';
import Journal from './components/Journal';
import Explorations from './components/Explorations';
import Stats from './components/Stats';
import Footer from './components/Footer';
import { projects } from './data';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const workRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  const handleCtaClick = useCallback(() => {
    workRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleNavClick = useCallback((section: string) => {
    const id = section.toLowerCase();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveSection(id);
  }, []);

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}

      <div className={`transition-opacity duration-500 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        <Navbar activeSection={activeSection} onNavClick={handleNavClick} />

        <main>
          <Hero onCtaClick={handleCtaClick} />

          <SelectedWorks />

          <div ref={workRef} id="work" className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pb-12 md:pb-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </div>

          <Journal />
          <Explorations />
          <HorizontalScroll />
          <Stats />
        </main>

        <Footer />
      </div>
    </>
  );
}