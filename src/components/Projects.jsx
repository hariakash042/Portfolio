import { FaGithub, FaExternalLinkAlt, FaLaptopCode } from 'react-icons/fa';

/**
 * Projects Component - Apple Store Minimalist Design
 * - Clean card grid displaying featured applications on Pure White surfaces (#FFFFFF).
 * - Soft rounded corners (rounded-3xl), muted tech tags, and clean pill buttons.
 */
export default function Projects() {
  const projectData = [
    {
      title: 'AI-Powered Personal Finance Query System',
      badge: 'Backend & AI Integration',
      description:
        'Flask-based backend using Python and OpenAI APIs enabling natural language querying of financial transactions with automated text-based insights; SQLite database with modular data-seeding scripts for efficient storage and retrieval of transaction history.',
      tags: ['Python', 'Flask', 'OpenAI API', 'SQLite', 'Data Seeding'],
      githubLink: 'https://github.com/Akash-Hari',
      demoLink: '#',
    },
    {
      title: 'Sentimetra: AI Sentiment Analysis Interface',
      badge: 'Frontend Web App',
      description:
        'Responsive, dark-themed web interface built with HTML5 and CSS Flexbox for a text-based analysis tool; JavaScript event listeners and form validation for real-time feedback without page reloads.',
      tags: ['HTML5', 'CSS Flexbox', 'JavaScript', 'Form Validation', 'AI Interface'],
      githubLink: 'https://github.com/Akash-Hari',
      demoLink: '#',
    },
    {
      title: 'E-Commerce Web Application',
      badge: 'Webandcrafts Internship',
      description:
        'React, Tailwind CSS, Django REST Framework, PostgreSQL, JWT (simplejwt); core modules include JWT authentication, product catalog with filtering/pagination, shopping cart via Context API + useReducer, and checkout with atomic PostgreSQL transactions.',
      tags: ['React', 'Tailwind CSS', 'Django REST', 'PostgreSQL', 'JWT', 'Context API'],
      githubLink: 'https://github.com/Akash-Hari',
      demoLink: '#',
    },
  ];

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F5F5F7]">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] mb-3">
            Featured Projects
          </h2>
          <p className="text-base text-[#86868B] max-w-lg mx-auto">
            Real-world applications showcasing full-stack capabilities, API integrations, and modern UI engineering.
          </p>
        </div>

        {/* Projects Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectData.map((project, index) => (
            <div
              key={index}
              className="flex flex-col justify-between p-8 rounded-3xl bg-white border border-[#E5E5EA] shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 group"
            >
              <div>
                {/* Project Badge Header */}
                <div className="mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#F5F5F7] text-[#0066CC] border border-[#E5E5EA]">
                    <FaLaptopCode className="w-3.5 h-3.5" />
                    {project.badge}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-xl font-semibold text-[#1D1D1F] mb-3 group-hover:text-[#0066CC] transition-colors">
                  {project.title}
                </h3>

                {/* Project Description */}
                <p className="text-sm text-[#1D1D1F]/75 leading-relaxed mb-6 font-normal">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-[#F5F5F7] text-[#86868B] border border-[#E5E5EA]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Pill Buttons */}
              <div className="pt-4 border-t border-[#E5E5EA] flex items-center justify-between gap-3">
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-full text-xs font-medium text-[#1D1D1F] bg-[#F5F5F7] border border-[#E5E5EA] hover:bg-[#E8E8ED] transition-colors"
                >
                  <FaGithub className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>

                <a
                  href={project.demoLink}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-full text-xs font-medium text-white bg-[#0066CC] hover:bg-[#0077ED] transition-colors shadow-sm"
                >
                  <FaExternalLinkAlt className="w-3 h-3" />
                  <span>Live Demo</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
