import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown, FaDownload } from 'react-icons/fa';

/**
 * Hero Component - Apple Store Minimalist Design
 * - Clean, spacious layout on Apple Light Gray (#F5F5F7).
 * - High-contrast typography (#1D1D1F), muted secondary text (#86868B), and soft rounded pill buttons.
 */
export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-[#F5F5F7]"
    >
      <div className="max-w-4xl mx-auto text-center relative z-10 animate-fade-in-up">
        
        {/* Status Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E5E5EA] text-xs font-medium text-[#1D1D1F] mb-8 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#34C759]" />
          <span>Open to Python, Backend & AI/ML Opportunities</span>
        </div>

        {/* Hero Headline */}
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[#1D1D1F] mb-4">
          Akash Hari.
        </h1>

        {/* Tagline */}
        <p className="text-xl sm:text-2xl lg:text-3xl font-medium text-[#86868B] mb-8 tracking-tight">
          BCA Student <span className="text-[#0066CC] font-light">|</span> Python, SQL & AI Solutions
        </p>

        {/* Intro Paragraph */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#1D1D1F]/80 mb-10 leading-relaxed font-normal">
          Passionate about building scalable web applications, solving complex algorithmic problems, and crafting clean, user-centric digital experiences using Python, React, and modern databases.
        </p>

        {/* Rounded Pill CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          
          {/* CTA 1: View Projects */}
          <a
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-sm font-medium text-white bg-[#0066CC] hover:bg-[#0077ED] transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
          >
            <span>View Projects</span>
            <FaArrowDown className="w-3.5 h-3.5" />
          </a>

          {/* CTA 2: Download Resume */}
          <a
            href="/resume.pdf"
            download="Akash_Hari_Resume.pdf"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-sm font-medium text-[#1D1D1F] bg-white border border-[#E5E5EA] hover:bg-[#F5F5F7] transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
          >
            <FaDownload className="w-3.5 h-3.5 text-[#0066CC]" />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Circular Social Links */}
        <div className="flex items-center justify-center gap-4">
          <a
            href="https://github.com/Akash-Hari"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-3 rounded-full bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:text-[#0066CC] hover:border-[#0066CC]/40 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <FaGithub className="w-5 h-5" />
          </a>

          <a
            href="https://linkedin.com/in/Akash-Hari"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="p-3 rounded-full bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:text-[#0066CC] hover:border-[#0066CC]/40 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <FaLinkedin className="w-5 h-5" />
          </a>

          <a
            href="mailto:your.email@example.com"
            aria-label="Email Contact"
            className="p-3 rounded-full bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:text-[#0066CC] hover:border-[#0066CC]/40 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <FaEnvelope className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
