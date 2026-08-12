import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';

// Reusable Monogram Logo Component
export const Logo = ({ light = false }) => (
  <div className="flex items-center gap-3">
    <div className={`relative w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-xl overflow-hidden shadow-inner shrink-0 ${light ? 'bg-white' : 'bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 border border-navy-800/10'}`}>
      <span className={`font-display font-extrabold text-base md:text-lg tracking-tighter ${light ? 'text-navy-900' : 'text-white'}`}>NR</span>
      <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-accent-teal rounded-tl-md"></div>
    </div>
    <div className="flex flex-col select-none">
      <span className={`font-display font-extrabold text-sm md:text-base tracking-tight leading-none ${light ? 'text-white' : 'text-navy-900'}`}>NR</span>
      <span className={`font-sans text-[9px] md:text-[10px] font-semibold uppercase tracking-wider leading-none mt-0.5 ${light ? 'text-slate-400' : 'text-slate-500'}`}>Ventures Pvt Ltd</span>
    </div>
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  // Disable body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Business Opportunity', path: '/business-opportunity' },
    { name: 'Training & Growth', path: '/training-growth' },
    { name: 'Our Team', path: '/our-team' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-white/90 backdrop-blur-md shadow-md border-b border-slate-100'
            : 'py-5 bg-white border-b border-slate-100/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="focus:outline-none">
              <Logo />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `font-display font-medium text-sm transition-colors relative py-1.5 focus:outline-none ${
                      isActive
                        ? 'text-accent-teal font-semibold'
                        : 'text-slate-600 hover:text-accent-teal'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}
                      {isActive && (
                        <motion.div
                          layoutId="activeNavIndicator"
                          className="absolute bottom-0 left-0 w-full h-0.5 bg-accent-teal rounded-full"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Action Button */}
            <div className="hidden lg:block">
              <Button to="/contact" variant="accent" className="flex items-center gap-2 group">
                I'm Interested
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-navy-900 hover:text-accent-teal p-1 focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-navy-950/40 backdrop-blur-md lg:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-4/5 max-w-sm bg-white shadow-2xl p-6 flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col gap-8 mt-16">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <Logo />
                  <button 
                    onClick={() => setIsOpen(false)} 
                    className="p-1 text-slate-400 hover:text-accent-teal"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link, idx) => (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <NavLink
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className={({ isActive }) =>
                          `block font-display font-medium text-lg py-2.5 px-3 rounded-xl transition-all ${
                            isActive
                              ? 'bg-slate-50 text-accent-teal font-semibold border-l-4 border-accent-teal'
                              : 'text-slate-600 hover:text-accent-teal hover:bg-slate-50'
                          }`
                        }
                      >
                        {link.name}
                      </NavLink>
                    </motion.div>
                  ))}
                </nav>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-8"
              >
                <Button
                  to="/contact"
                  variant="accent"
                  className="w-full flex items-center justify-center gap-2"
                  onClick={() => setIsOpen(false)}
                >
                  I'm Interested
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
