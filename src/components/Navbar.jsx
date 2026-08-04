import { useState, useEffect } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaGraduationCap } from 'react-icons/fa';

/**
 * Navbar Component - Apple Store Minimalist Design
 * - Sticky header with frosted glass backdrop blur (backdrop-filter: blur(20px)).
 * - Clean typography, subtle borders (#E5E5EA), and pill buttons.
 */
export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { name: 'Overview', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'apple-glass shadow-[0_2px_12px_rgba(0,0,0,0.04)] py-3'
          : 'bg-white/60 backdrop-blur-md border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Minimalist Logo / Brand */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group text-lg sm:text-xl font-semibold tracking-tight text-[#1D1D1F]"
          >
            <span className="p-1.5 rounded-lg bg-[#F5F5F7] text-[#1D1D1F] group-hover:text-[#0066CC] transition-colors">
              <FaGraduationCap className="w-4 h-4" />
            </span>
            <span className="font-semibold text-[#1D1D1F] tracking-tight">
              Akash Hari
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-medium text-[#1D1D1F]/80 hover:text-[#0066CC] transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            
            {/* Desktop Resume Pill Button */}
            <a
              href="/resume.pdf"
              download="Akash_Hari_Resume.pdf"
              className="px-4 py-1.5 text-xs font-medium rounded-full bg-[#0066CC] hover:bg-[#0077ED] text-white transition-all duration-200 shadow-sm"
            >
              Resume
            </a>
          </nav>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              type="button"
              className="p-2 rounded-full text-[#1D1D1F] hover:bg-[#E8E8ED] focus:outline-none transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? (
                <HiX className="w-6 h-6 text-[#1D1D1F]" />
              ) : (
                <HiMenu className="w-6 h-6 text-[#1D1D1F]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 pb-4 border-t border-[#E5E5EA] bg-white/95 backdrop-blur-2xl rounded-2xl p-4 shadow-xl animate-fade-in-up">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={handleNavLinkClick}
                  className="px-3 py-2 text-sm font-medium text-[#1D1D1F] hover:text-[#0066CC] hover:bg-[#F5F5F7] rounded-xl transition-colors"
                >
                  {link.name}
                </a>
              ))}
              
              <a
                href="/resume.pdf"
                download="Akash_Hari_Resume.pdf"
                onClick={handleNavLinkClick}
                className="mt-2 w-full text-center py-2.5 px-4 text-xs font-medium text-white bg-[#0066CC] rounded-full hover:bg-[#0077ED] transition-colors"
              >
                Download Resume
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
