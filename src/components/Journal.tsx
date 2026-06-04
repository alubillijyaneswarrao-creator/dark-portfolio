import { motion } from 'framer-motion';  
import { journalEntries } from '../data';  

export default function Journal() {  
  return (  
    <section id="journal" className="bg-bg py-16 md:py-24">  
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
              <span className="text-xs text-muted uppercase tracking-[0.3em]">Journal</span>  
            </div>  
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-text-primary mb-4">  
              Recent <span className="font-display italic">thoughts</span>  
            </h2>  
            <p className="text-sm md:text-base text-muted max-w-md">  
              Ideas, insights, and stories from the creative process.  
            </p>  
          </div>  
          <button className="hidden md:inline-flex group relative rounded-full text-sm px-6 py-2.5 overflow-hidden">  
            <span className="absolute inset-0 bg-surface/50 group-hover:bg-surface transition-colors" />  
            <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity accent-gradient" />  
            <span className="relative flex items-center gap-2 text-text-primary">  
              View all <span>→</span>  
            </span>  
          </button>  
        </motion.div>  

        {/* Journal Entries */}
        <div className="flex flex-col gap-4">
          {journalEntries.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex items-center gap-6 p-4 bg-surface/30 hover:bg-surface border border-stroke rounded-[40px] sm:rounded-full cursor-pointer transition-colors duration-300"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden flex-shrink-0">
                <img
                  src={entry.image}
                  alt={entry.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm sm:text-base text-text-primary font-medium truncate">
                  {entry.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted truncate">{entry.excerpt}</p>
              </div>
              <div className="hidden sm:flex items-center gap-4 text-xs text-muted flex-shrink-0">
                <span>{entry.readTime}</span>
                <span className="w-1 h-1 rounded-full bg-stroke" />
                <span>{entry.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
} 
       