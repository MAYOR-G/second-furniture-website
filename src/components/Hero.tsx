import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  
  const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] as any, staggerChildren: 0.2 }
    }
  };

  return (
    <section ref={containerRef} className="relative min-h-[100dvh] flex flex-col md:flex-row overflow-hidden bg-furniture-bg pt-24 md:pt-0">
      
      {/* Left Content - 40% */}
      <div className="w-full md:w-[40%] flex flex-col justify-center px-8 md:px-16 lg:px-24 z-10 py-12 md:py-0">
        <motion.div 
          variants={textVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={textVariants} className="mb-8">
            <span className="text-xs uppercase tracking-[0.3em] text-furniture-text/50 font-medium">Atelier Edition 04</span>
          </motion.div>
          
          <motion.h1 
            variants={textVariants}
            className="font-display text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.9] text-furniture-text mb-8"
          >
            Timber.<br />
            <span className="italic text-furniture-text/80">Sculpted</span><br />
            for Living.
          </motion.h1>
          
          <motion.p 
            variants={textVariants}
            className="text-furniture-text/70 text-lg md:text-xl font-light leading-relaxed max-w-[35ch] mb-12"
          >
            Monumental forms carved from American Black Walnut. Designed for architectural spaces.
          </motion.p>
          
          <motion.div variants={textVariants}>
            <a href="#collections" className="inline-flex items-center gap-4 text-sm uppercase tracking-widest font-medium group">
              Explore Collection
              <span className="w-12 h-[1px] bg-furniture-text group-hover:w-20 transition-all duration-500 ease-out"></span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Right Image - 60% */}
      <div className="w-full md:w-[60%] h-[60vh] md:h-[100dvh] relative overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
          <img 
            src="https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&q=80&w=2000" 
            alt="Monumental walnut dining table in concrete space" 
            className="w-full h-full object-cover object-center filter contrast-110 sepia-[.1]"
          />
        </motion.div>
      </div>
      
    </section>
  );
};

export default Hero;
