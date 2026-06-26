import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-furniture-bg/80 backdrop-blur-md py-4 border-b border-furniture-text/5' 
          : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="font-display font-semibold text-2xl md:text-3xl tracking-wide text-furniture-text">
          Walnut & Form
        </a>

        <div className="hidden md:flex items-center gap-12">
          {['Collections', 'Craft', 'Materials', 'Atelier'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-sm tracking-widest uppercase font-medium text-furniture-text/70 hover:text-furniture-text transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-furniture-ochre transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <button 
          className="md:hidden text-furniture-text p-2 z-50 relative"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="w-6 h-4 relative flex flex-col justify-between">
            <span className={`block h-[1px] w-full bg-current transition-transform duration-300 ${menuOpen ? 'translate-y-[7.5px] rotate-45' : ''}`}></span>
            <span className={`block h-[1px] w-full bg-current transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block h-[1px] w-full bg-current transition-transform duration-300 ${menuOpen ? '-translate-y-[7.5px] -rotate-45' : ''}`}></span>
          </div>
        </button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed inset-0 bg-furniture-bg z-40 flex flex-col items-center justify-center gap-8"
            >
              {['Collections', 'Craft', 'Materials', 'Atelier'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-4xl text-furniture-text hover:text-furniture-ochre transition-colors"
                >
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
