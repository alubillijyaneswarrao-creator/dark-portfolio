import { motion } from 'framer-motion';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
      className={`${project.cols} group relative bg-surface border border-stroke rounded-3xl overflow-hidden aspect-[4/3] md:aspect-auto md:min-h-[320px]`}
    >
      {/* Background Image */}
      <img
        src={project.image}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Halftone Overlay */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-multiply"
        style={{
          backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`,
          backgroundSize: '4px 4px',
        }}
      />

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-bg/0 group-hover:bg-bg/70 backdrop-blur-0 group-hover:backdrop-blur-lg transition-all duration-500 flex items-center justify-center">
        <div className="relative opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
          <div className="relative rounded-full px-5 py-2.5 overflow-hidden">
            <span className="absolute inset-[-2px] rounded-full accent-gradient animate-gradient-shift" />
            <span className="relative bg-white rounded-full px-4 py-1.5 block text-sm text-bg">
              View — <span className="font-display italic">{project.title}</span>
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}