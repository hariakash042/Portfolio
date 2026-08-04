import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa';

/**
 * Footer Component - Apple Store Minimalist Design
 * - Minimalist footer on Apple Light Gray (#F5F5F7) with soft border line (#E5E5EA).
 */
export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-[#F5F5F7] border-t border-[#E5E5EA] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand signature */}
        <div className="text-center md:text-left">
          <span className="text-base font-semibold text-[#1D1D1F]">
            Akash Hari
          </span>
          <p className="text-xs text-[#86868B] mt-0.5 font-normal">
            BCA Honours Student | Python, SQL and AI Solutions
          </p>
          <p className="text-[11px] text-[#86868B]/70 mt-2">
            © {new Date().getFullYear()} Akash Hari. All rights reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-6 text-xs text-[#86868B] font-medium">
          <a href="#hero" className="hover:text-[#0066CC] transition-colors">
            Overview
          </a>
          <a href="#about" className="hover:text-[#0066CC] transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-[#0066CC] transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-[#0066CC] transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-[#0066CC] transition-colors">
            Contact
          </a>
        </div>

        {/* Circular Social Links & Back To Top */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Akash-Hari"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-full bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:text-[#0066CC] transition-colors shadow-sm"
          >
            <FaGithub className="w-4 h-4" />
          </a>

          <a
            href="https://linkedin.com/in/Akash-Hari"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-full bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:text-[#0066CC] transition-colors shadow-sm"
          >
            <FaLinkedin className="w-4 h-4" />
          </a>

          <a
            href="mailto:your.email@example.com"
            aria-label="Email"
            className="p-2.5 rounded-full bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:text-[#0066CC] transition-colors shadow-sm"
          >
            <FaEnvelope className="w-4 h-4" />
          </a>

          {/* Back To Top */}
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="p-2.5 rounded-full bg-[#E8E8ED] text-[#1D1D1F] hover:bg-[#E5E5EA] hover:text-[#0066CC] transition-all duration-200"
          >
            <FaArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
