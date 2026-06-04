import { motion } from 'framer-motion';  
import { projects } from '../data';  

export default function SelectedWorks() {  
  return (  
    <section id="work" className="bg-bg py-12 md:py-16">  
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">  
        {/* Header */}  
        <motion.div  
          initial={{ opacity: 0, y: 30 }}  
          whileInView={{ opacity: 1, y: 0 }}  
          viewport={{ once: true, margin: '-100px' }}  
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}  
          className="flex items-end justify-between mb-12"  
        >  
          <div>  
            <div className="flex items-center gap-4 mb-4">  
              <div className="w-8 h-px bg-stroke" />  
              <span className="text-xs text-muted uppercase tracking-[0.3em]">Selected Work</span>  
            </div>  
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-text-primary mb-4">  
              Featured <span className="font-display italic">projects</span>  
            </h2>  
            <p className="text-sm md:text-base text-muted max-w-md">  
              A selection of projects I've worked on, from concept to launch.  
            </p>  
          </div>  
          <button className="hidden md:inline-flex group relative rounded-full text-sm px-6 py-2.5 overflow-hidden">  
            <span className="absolute inset-0 bg-surface/50 group-hover:bg-surface transition-colors" />  
            <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity accent-gradient" />  
            <span className="relative flex items-center gap-2 text-text-primary">  
              View all work <span>→</span>  
            </span>  
          </button>  
        </motion.div>  

        {/* Bento Grid */}  
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">  
          {projects.map((project, index) => (  
            <motion.div  
              key ={index}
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
          ))}  
        </div>
        </div>
    </section>
    );
}