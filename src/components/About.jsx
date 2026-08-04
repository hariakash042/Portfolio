import { FaGraduationCap, FaTrophy, FaUserCheck } from 'react-icons/fa';

/**
 * About Component - Apple Store Minimalist Design
 * - Pure White surface cards (#FFFFFF) on Apple Light Gray (#F5F5F7) background.
 * - Soft rounded corners (rounded-3xl), soft ambient shadows, and spacious layout.
 */
export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F5F5F7]">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] mb-3">
            About Me
          </h2>
          <p className="text-base text-[#86868B] max-w-lg mx-auto">
            A glance into my academic background, technical passions, and leadership experience.
          </p>
        </div>

        {/* Content Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Profile Photo Placeholder Container */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl bg-white border border-[#E5E5EA] p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col items-center justify-center text-center">
              <div className="w-full h-full rounded-2xl bg-[#F5F5F7] flex flex-col items-center justify-center text-[#1D1D1F] p-6 border border-[#E5E5EA]">
                <div className="w-20 h-20 rounded-full bg-white border border-[#E5E5EA] flex items-center justify-center text-[#0066CC] mb-3 shadow-sm">
                  <FaUserCheck className="w-9 h-9" />
                </div>
                <span className="text-sm font-semibold text-[#1D1D1F]">Akash Hari</span>
                <span className="text-xs text-[#86868B] mt-1">Profile Photo Placeholder</span>
                <span className="text-[11px] text-[#0066CC] mt-2 font-medium">(Replace in src/assets)</span>
              </div>
            </div>
          </div>

          {/* Bio & Credentials Cards */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Bio Card */}
            <div className="p-8 rounded-3xl bg-white border border-[#E5E5EA] shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300">
              <h3 className="text-xl font-semibold text-[#1D1D1F] mb-3">
                A Driven Developer Journey
              </h3>
              <p className="text-[#1D1D1F]/80 leading-relaxed font-normal text-base">
                I am a dedicated BCA (Honours) student at Depaul Institute of Science and Technology, Angamaly, with a strong passion for software engineering and full-stack web development. I focus on bridging complex backend logic with clean, responsive user interfaces—striving to write clean, modular, and maintainable code.
              </p>
            </div>

            {/* Credentials Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Education Card */}
              <div className="p-6 rounded-3xl bg-white border border-[#E5E5EA] shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-2xl bg-[#F5F5F7] text-[#0066CC]">
                    <FaGraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-[#1D1D1F]">Education</h4>
                    <span className="text-xs text-[#86868B]">June 2024 – Present</span>
                  </div>
                </div>
                <h5 className="font-medium text-[#1D1D1F] text-sm">
                  Bachelor of Computer Applications (BCA) Honours
                </h5>
                <p className="text-xs text-[#86868B] mt-1">
                  Depaul Institute of Science and Technology (DiST), Angamaly, Kochi
                </p>
                <div className="mt-4 inline-block px-3 py-1 rounded-full bg-[#F5F5F7] text-[#0066CC] font-semibold text-xs border border-[#E5E5EA]">
                  CGPA: 7.34
                </div>
              </div>

              {/* Leadership Card */}
              <div className="p-6 rounded-3xl bg-white border border-[#E5E5EA] shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-2xl bg-[#F5F5F7] text-[#34C759]">
                    <FaTrophy className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-[#1D1D1F]">Leadership</h4>
                    <span className="text-xs text-[#86868B]">Oct 2025</span>
                  </div>
                </div>
                <h5 className="font-medium text-[#1D1D1F] text-sm">
                  Event Co-Host & Coordinator — "Battle Royale Bash"
                </h5>
                <p className="text-xs text-[#86868B] mt-1">
                  Depaul Institute of Science and Technology (DiST)
                </p>
                <p className="text-xs text-[#1D1D1F]/70 mt-2 leading-relaxed">
                  Managed logistics, team registrations, and rule enforcement for an inter-collegiate competitive gaming tournament.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
