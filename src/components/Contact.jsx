import { useState } from 'react';
import { FaEnvelope, FaGithub, FaLinkedin, FaPaperPlane, FaDownload, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

/**
 * Contact Component - Apple Store Minimalist Design
 * - Clean form with client-side validation using React hooks.
 * - Pure White surface (#FFFFFF), soft input borders (#E5E5EA), and pill buttons.
 */
export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState({
    type: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        type: 'error',
        message: 'Please fill in all fields before submitting.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    setStatus({
      type: 'success',
      message: 'Thank you! Your message has been sent successfully. I will get back to you soon.',
    });

    setFormData({
      name: '',
      email: '',
      message: '',
    });
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F5F5F7]">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] mb-3">
            Get In Touch
          </h2>
          <p className="text-base text-[#86868B] max-w-lg mx-auto">
            Have a question, an opportunity, or want to work together? Send me a message!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Direct Contact Details & Resume Download */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-white border border-[#E5E5EA] shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-6">
              <h3 className="text-xl font-semibold text-[#1D1D1F]">
                Contact Information
              </h3>
              <p className="text-[#86868B] text-xs leading-relaxed">
                Feel free to reach out directly via email or connect with me on social platforms.
              </p>

              {/* Email */}
              <div className="flex items-center gap-4 group">
                <div className="p-3 rounded-2xl bg-[#F5F5F7] text-[#0066CC] group-hover:scale-105 transition-transform">
                  <FaEnvelope className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#86868B]">Email Address</span>
                  <a
                    href="mailto:your.email@example.com"
                    className="text-sm font-semibold text-[#1D1D1F] hover:text-[#0066CC] transition-colors"
                  >
                    your.email@example.com
                  </a>
                </div>
              </div>

              {/* GitHub */}
              <div className="flex items-center gap-4 group">
                <div className="p-3 rounded-2xl bg-[#F5F5F7] text-[#1D1D1F] group-hover:scale-105 transition-transform">
                  <FaGithub className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#86868B]">GitHub</span>
                  <a
                    href="https://github.com/Akash-Hari"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#1D1D1F] hover:text-[#0066CC] transition-colors"
                  >
                    github.com/Akash-Hari
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center gap-4 group">
                <div className="p-3 rounded-2xl bg-[#F5F5F7] text-[#0066CC] group-hover:scale-105 transition-transform">
                  <FaLinkedin className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-[#86868B]">LinkedIn</span>
                  <a
                    href="https://linkedin.com/in/Akash-Hari"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#1D1D1F] hover:text-[#0066CC] transition-colors"
                  >
                    linkedin.com/in/Akash-Hari
                  </a>
                </div>
              </div>

              {/* Resume Download Pill CTA */}
              <div className="pt-6 border-t border-[#E5E5EA]">
                <span className="block text-xs font-medium text-[#86868B] mb-3">
                  Need a copy of my CV/Resume?
                </span>
                <a
                  href="/resume.pdf"
                  download="Akash_Hari_Resume.pdf"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full text-xs font-medium text-white bg-[#0066CC] hover:bg-[#0077ED] transition-all duration-200 shadow-sm"
                >
                  <FaDownload className="w-3.5 h-3.5" />
                  <span>Download Resume PDF</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-3xl bg-white border border-[#E5E5EA] shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-6"
            >
              <h3 className="text-xl font-semibold text-[#1D1D1F] mb-2">
                Send a Message
              </h3>

              {/* Status Alert Banner */}
              {status.message && (
                <div
                  className={`p-4 rounded-2xl flex items-start gap-3 border ${
                    status.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      : 'bg-rose-50 border-rose-200 text-rose-700'
                  }`}
                >
                  {status.type === 'success' ? (
                    <FaCheckCircle className="w-5 h-5 mt-0.5 shrink-0 text-emerald-600" />
                  ) : (
                    <FaExclamationCircle className="w-5 h-5 mt-0.5 shrink-0 text-rose-600" />
                  )}
                  <p className="text-xs font-medium leading-relaxed">{status.message}</p>
                </div>
              )}

              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-xs font-semibold text-[#1D1D1F] mb-2">
                  Your Name <span className="text-[#0066CC]">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g., John Doe"
                  className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-[#1D1D1F] placeholder-[#86868B] focus:outline-none focus:border-[#0066CC] focus:ring-1 focus:ring-[#0066CC] transition-all text-sm"
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-[#1D1D1F] mb-2">
                  Your Email Address <span className="text-[#0066CC]">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g., john@example.com"
                  className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-[#1D1D1F] placeholder-[#86868B] focus:outline-none focus:border-[#0066CC] focus:ring-1 focus:ring-[#0066CC] transition-all text-sm"
                />
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-[#1D1D1F] mb-2">
                  Your Message <span className="text-[#0066CC]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message or inquiry here..."
                  className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-[#1D1D1F] placeholder-[#86868B] focus:outline-none focus:border-[#0066CC] focus:ring-1 focus:ring-[#0066CC] transition-all text-sm resize-none"
                />
              </div>

              {/* Submit Pill Button */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-xs font-medium text-white bg-[#0066CC] hover:bg-[#0077ED] transition-all duration-200 shadow-sm active:scale-[0.99]"
              >
                <FaPaperPlane className="w-3.5 h-3.5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
