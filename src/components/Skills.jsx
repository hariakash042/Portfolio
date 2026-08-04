import {
  FaPython,
  FaJava,
  FaCode,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaDatabase,
  FaServer,
  FaDesktop,
  FaCogs
} from 'react-icons/fa';
import { SiTailwindcss, SiMysql, SiSqlite } from 'react-icons/si';

/**
 * Skills Component - Apple Store Minimalist Design
 * - Clean grid layout displaying technical capabilities on Pure White surface cards (#FFFFFF).
 * - Soft rounded corners, muted badge tags, and subtle System Blue accents.
 */
export default function Skills() {
  const skillCategories = [
    {
      category: 'Programming Languages',
      icon: <FaCode className="w-5 h-5 text-[#0066CC]" />,
      description: 'Core logic & backend development foundation',
      skills: [
        { name: 'Python', badge: 'Proficient', icon: <FaPython className="text-yellow-500" /> },
        { name: 'SQL', badge: 'Intermediate', icon: <FaDatabase className="text-blue-500" /> },
        { name: 'Java', badge: 'Basics', icon: <FaJava className="text-orange-500" /> },
        { name: 'C', badge: 'Basics', icon: <FaCode className="text-slate-500" /> },
      ],
    },
    {
      category: 'Web Technologies',
      icon: <FaReact className="w-5 h-5 text-[#0066CC]" />,
      description: 'Building modern responsive web interfaces',
      skills: [
        { name: 'HTML5', badge: 'Proficient', icon: <FaHtml5 className="text-orange-500" /> },
        { name: 'CSS3', badge: 'Proficient', icon: <FaCss3Alt className="text-blue-600" /> },
        { name: 'React', badge: 'Learning', icon: <FaReact className="text-[#0066CC]" /> },
        { name: 'Tailwind CSS', badge: 'Learning', icon: <SiTailwindcss className="text-teal-500" /> },
      ],
    },
    {
      category: 'Databases',
      icon: <FaServer className="w-5 h-5 text-[#0066CC]" />,
      description: 'Relational data modeling & efficient storage',
      skills: [
        { name: 'MySQL', badge: 'Intermediate', icon: <SiMysql className="text-blue-600" /> },
        { name: 'SQLite', badge: 'Intermediate', icon: <SiSqlite className="text-sky-500" /> },
        { name: 'DBMS Concepts', badge: 'Core', icon: <FaDatabase className="text-emerald-600" /> },
      ],
    },
    {
      category: 'CS Fundamentals',
      icon: <FaCogs className="w-5 h-5 text-[#0066CC]" />,
      description: 'Core computer science principles & engineering',
      skills: [
        { name: 'Software Engineering', badge: 'Core', icon: <FaCogs className="text-[#0066CC]" /> },
        { name: 'Operating Systems', badge: 'Core', icon: <FaDesktop className="text-purple-600" /> },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F5F5F7]">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] mb-3">
            Technical Skills
          </h2>
          <p className="text-base text-[#86868B] max-w-lg mx-auto">
            Categorized technical stack based on academic coursework, hands-on projects, and internships.
          </p>
        </div>

        {/* Categorized Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((cat, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl bg-white border border-[#E5E5EA] shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3.5 mb-3">
                <div className="p-3 rounded-2xl bg-[#F5F5F7]">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#1D1D1F]">
                    {cat.category}
                  </h3>
                  <p className="text-xs text-[#86868B]">{cat.description}</p>
                </div>
              </div>

              <div className="w-full h-px bg-[#E5E5EA] my-4" />

              {/* Skills Item List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                {cat.skills.map((skill, skillIdx) => (
                  <div
                    key={skillIdx}
                    className="flex items-center justify-between p-3 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA]/60 hover:bg-[#E8E8ED]/60 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">{skill.icon}</span>
                      <span className="text-xs font-medium text-[#1D1D1F]">
                        {skill.name}
                      </span>
                    </div>

                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white text-[#86868B] border border-[#E5E5EA]">
                      {skill.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
