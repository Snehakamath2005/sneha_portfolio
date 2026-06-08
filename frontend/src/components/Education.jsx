import { useScrollReveal } from '../hooks/useScrollReveal';

export const Education = () => {
  const ref = useScrollReveal();

  const educationData = [
    {
      degree: 'Bachelor of Technology',
      field: 'Computer Science & Engineering',
      institution: 'NMAM Institute of Technology, Karnataka',
      period: '2023 - Present',
      performance: '8.89/10 CGPA',
      status: 'ongoing'
    },
    {
      degree: 'Pre-University (PCMC)',
      field: 'Science Stream',
      institution: 'Little Rock Indian School, Brahmavar',
      period: 'June 2021 - March 2023',
      performance: '88.8% Percentage',
      status: 'completed'
    }
  ];

  return (
    <section
      id="education"
      ref={ref}
      className="scroll-fade min-h-screen flex items-center py-32 px-6 relative"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="mb-20">
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-blue-400 tracking-widest uppercase">Education</span>
          </div>
          <h2 className="mb-6">Academic Foundation</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-8"></div>
          <p className="text-lg text-gray-400 max-w-2xl">
            Building a strong foundation in computer science through rigorous academic training.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="space-y-8 mb-20">
          {educationData.map((edu, index) => (
            <div key={index} className="relative">
              <div className="absolute left-0 top-0 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full ring-4 ring-gray-900 transform -translate-x-1/2"></div>

              <div className="glass rounded-2xl p-10 ml-8 hover-lift border border-gray-700/30">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="inline-block mb-3">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        edu.status === 'ongoing'
                          ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                          : 'bg-green-500/20 text-green-300 border border-green-500/30'
                      }`}>
                        {edu.status === 'ongoing' ? '🔄 Pursuing' : '✓ Completed'}
                      </span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-200 mb-2">
                      {edu.degree}
                    </h3>
                    <p className="text-lg font-semibold text-blue-400 mb-2">
                      {edu.field}
                    </p>
                    <p className="text-gray-400 text-lg mb-2">{edu.institution}</p>
                    <p className="text-sm text-gray-500">{edu.period}</p>
                  </div>
                  <span className="text-4xl">📚</span>
                </div>

                <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full my-6"></div>

                <div className="bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-lg p-4 border border-blue-500/20">
                  <div className="text-3xl font-bold gradient-text mb-1">
                    {edu.performance}
                  </div>
                  <span className="text-xs text-gray-500">Academic Performance</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Coursework */}
        <div className="glass rounded-2xl p-12 border border-gray-700/30">
          <h3 className="text-2xl font-bold mb-8 text-gray-200">Relevant Coursework</h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Data Structures & Algorithms',
              'Object-Oriented Programming',
              'Database Management Systems',
              'Web Development',
              'Software Engineering',
              'Computer Networks',
              'Operating Systems',
              'System Design',
              'UI/UX Principles'
            ].map((course, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg glass-sm border border-gray-700/30 hover:border-blue-500/30 transition-colors group"
              >
                <div className="flex items-center">
                  <span className="text-blue-400 mr-3 group-hover:scale-125 transition-transform">
                    ◆
                  </span>
                  <span className="text-gray-300 font-medium">{course}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
