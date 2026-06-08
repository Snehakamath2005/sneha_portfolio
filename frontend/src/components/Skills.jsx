import { useScrollReveal } from '../hooks/useScrollReveal';

export const Skills = () => {
  const ref = useScrollReveal();

  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: '💻',
      skills: ['Python', 'Java', 'C/C++', 'JavaScript'],
    },
    {
      title: 'Web Technologies',
      icon: '🌐',
      skills: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    },
    {
      title: 'Frameworks & Libraries',
      icon: '⚙️',
      skills: ['React.js', 'Node.js', 'FastAPI', 'Spring Boot'],
    },
    {
      title: 'Databases',
      icon: '💾',
      skills: ['MySQL', 'PostgreSQL', 'Database Design', 'ORM'],
    },
    {
      title: 'Developer Tools',
      icon: '🛠️',
      skills: ['Git', 'GitHub', 'VS Code', 'RESTful APIs'],
    },
    {
      title: 'Design & UI/UX',
      icon: '🎨',
      skills: ['Tailwind CSS', 'Material Design', 'Figma', 'Animations'],
    }
  ];

  return (
    <section
      id="skills"
      ref={ref}
      className="scroll-fade min-h-screen flex items-center py-32 px-6 relative"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="mb-20">
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-blue-400 tracking-widest uppercase">Expertise</span>
          </div>
          <h2 className="mb-6">Technologies I Master</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-8"></div>
          <p className="text-lg text-gray-400 max-w-2xl">
            A carefully crafted toolkit built through hands-on experience and continuous learning.
            Each technology is chosen for its ability to solve specific, meaningful problems.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="glass p-8 rounded-xl hover-lift border border-gray-700/30 group cursor-pointer relative overflow-hidden"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-blue-500/5 to-purple-500/5"></div>

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl">{category.icon}</span>
                  <h3 className="text-lg font-bold text-gray-200">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-sm px-3 py-1 rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/30 group-hover:border-blue-500/60 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </div>
          ))}
        </div>

        {/* Proficiency Section */}
        <div className="glass p-12 rounded-xl border border-gray-700/30">
          <h3 className="text-2xl font-bold mb-12 text-gray-200">Proficiency Level</h3>

          <div className="space-y-8">
            {[
              { category: 'Frontend Development', level: 85 },
              { category: 'Backend Development', level: 80 },
              { category: 'Database Design', level: 75 },
              { category: 'Problem Solving', level: 90 },
              { category: 'Full Stack Integration', level: 80 }
            ].map((item, index) => (
              <div key={index}>
                <div className="flex justify-between mb-3">
                  <span className="text-gray-300 font-medium">{item.category}</span>
                  <span className="text-blue-400 font-semibold">{item.level}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-gray-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000"
                    style={{ width: `${item.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
