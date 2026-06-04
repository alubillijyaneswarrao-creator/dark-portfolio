import { motion } from 'framer-motion';  

export default function Footer() {  
  return (  
    <footer className="bg-bg border-t border-stroke py-12 md:py-16">  
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">  
        <motion.div  
          initial={{ opacity: 0, y: 30 }}  
          whileInView={{ opacity: 1, y: 0 }}  
          viewport={{ once: true }}  
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}  
        >  
          {/* CTA */}  
          <div className="text-center mb-16">  
            <h2 className="text-3xl md:text-5xl lg:text-6xl text-text-primary mb-6">  
              Let's create something{' '}  
              <span className="font-display italic">remarkable</span>  
            </h2>  
            <button className="group relative inline-flex rounded-full text-sm px-8 py-4 overflow-hidden">  
              <span className="absolute inset-0 bg-text-primary group-hover:bg-transparent transition-colors" />  
              <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity accent-gradient" />  
              <span className="relative text-bg group-hover:text-text-primary transition-colors flex items-center gap-2">  
                Start a project <span>→</span>  
              </span>  
            </button>  
          </div>  

          {/* Bottom */}  
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">  
            <div className="flex items-center gap-2">  
              <div className="w-6 h-6 rounded-full accent-gradient flex items-center justify-center">  
                <span className="text-[8px] text-white font-bold">JA</span>  
              </div>  
              <span>&copy; 2026</span>  
            </div>  
            <div className="flex items-center gap-6">  
              <a href="#" className="hover:text-text-primary transition-colors">Twitter</a>  
              <a href="#" className="hover:text-text-primary transition-colors">Dribbble</a>  
              <a href="#" className="hover:text-text-primary transition-colors">GitHub</a>  
              <a href="#" className="hover:text-text-primary transition-colors">LinkedIn</a>  
            </div>  
            <div className="flex items-center gap-2">
              <span>Designed by</span>
              <span className="text-text-primary font-medium">Michael Smith</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}