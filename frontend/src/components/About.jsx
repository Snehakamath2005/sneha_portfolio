import { useScrollReveal } from '../hooks/useScrollReveal';

export const About = () => {
  const ref = useScrollReveal();

  const highlights = [
    { number: '8.89', label: 'CGPA', description: 'BTech CS' },
    { number: '88.8%', label: 'Pre-University', description: 'Academic Excellence' },
    { number: '3+', label: 'Years', description: 'in Tech' },
    { number: '5+', label: 'Projects', description: 'Delivered' }
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="scroll-fade min-h-screen flex items-center py-32 px-6 relative"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="mb-20">
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-blue-400 tracking-widest uppercase">About</span>
          </div>
          <h2 className="mb-6">Passionate about elegant code</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <p className="text-lg leading-relaxed">
              I'm a Computer Science undergraduate at NMAM Institute of Technology with an insatiable 
              passion for building elegant digital solutions. My technical journey combines theoretical 
              knowledge with hands-on experience in full-stack development.
            </p>

            <p className="text-lg leading-relaxed">
              Currently working as a Software Engineer Intern at Optimum Codes LLP, where I develop 
              RESTful APIs, architect databases, and craft responsive interfaces. I'm driven by the 
              challenge of solving complex problems with clean, maintainable code.
            </p>

            <p className="text-lg leading-relaxed">
              Beyond code, I'm fascinated by ethical hacking, generative AI applications, and how 
              technology can create meaningful impact. I believe the best solutions come from clear 
              thinking, collaboration, and relentless attention to detail.
            </p>

            {/* Quick Facts Grid */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              {highlights.map((item, index) => (
                <div key={index} className="glass p-6 rounded-xl hover-lift group border border-gray-700/30">
                  <div className="text-4xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform">
                    {item.number}
                  </div>
                  <div className="text-sm text-gray-400 font-semibold">{item.label}</div>
                  <div className="text-xs text-gray-500">{item.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Current Role */}
            <div className="glass p-6 rounded-xl border border-blue-500/20 bg-blue-500/5 hover-lift">
              <div className="text-3xl mb-3">💼</div>
              <h3 className="font-bold text-gray-200 mb-1">Software Engineer</h3>
              <p className="text-sm text-gray-400 mb-3">Optimum Codes LLP</p>
              <p className="text-xs text-gray-500">June 2025 - Present</p>
            </div>

            {/* Education */}
            <div className="glass p-6 rounded-xl border border-purple-500/20 bg-purple-500/5 hover-lift">
              <div className="text-3xl mb-3">🎓</div>
              <h3 className="font-bold text-gray-200 mb-1">BTech CS</h3>
              <p className="text-sm text-gray-400 mb-3">NMAM Institute of Technology</p>
              <p className="text-xs text-gray-500">CGPA: 8.89/10 • 2023-Present</p>
            </div>

            {/* Skills Highlight */}
            <div className="glass p-6 rounded-xl border border-gray-700/30 hover-lift">
              <h3 className="text-sm font-semibold text-gray-200 mb-3">Core Strengths</h3>
              <ul className="space-y-2">
                {['Full-Stack Development', 'API Design', 'Database Architecture', 'UI/UX'].map((skill, i) => (
                  <li key={i} className="text-sm text-gray-400 flex items-center">
                    <span className="text-blue-400 mr-2">→</span>{skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
