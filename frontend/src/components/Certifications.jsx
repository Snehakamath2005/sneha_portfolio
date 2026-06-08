import { useScrollReveal } from '../hooks/useScrollReveal';

export const Certifications = () => {
  const ref = useScrollReveal();

  const certifications = [
    {
      title: 'Programming with Generative AI',
      issuer: 'Infosys & Coursera',
      date: 'Issued in 2024',
      description: 'Advanced training in leveraging generative AI for modern software development'
    },
    {
      title: 'Ethical Hacking & Cybersecurity',
      issuer: 'CEH (Certified Ethical Hacker)',
      date: 'Issued in 2024',
      description: 'Comprehensive cybersecurity fundamentals and ethical hacking methodologies'
    }
  ];

  const languages = [
    { language: 'English', proficiency: 'Fluent', level: 95 },
    { language: 'Hindi', proficiency: 'Fluent', level: 90 },
    { language: 'Konkani', proficiency: 'Native', level: 95 }
  ];

  return (
    <section
      id="certifications"
      ref={ref}
      className="scroll-fade min-h-screen flex items-center py-32 px-6 relative"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="mb-20">
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-blue-400 tracking-widest uppercase">Credentials</span>
          </div>
          <h2 className="mb-6">Certifications & Languages</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-8"></div>
          <p className="text-lg text-gray-400 max-w-2xl">
            Professional certifications and multilingual capabilities.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="glass rounded-2xl p-10 hover-lift border border-gray-700/30 group relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-blue-500/5 to-purple-500/5"></div>

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="inline-block text-sm font-semibold text-blue-400 mb-3 uppercase tracking-widest">
                      Certification
                    </span>
                    <h3 className="text-2xl font-bold text-gray-200">
                      {cert.title}
                    </h3>
                  </div>
                  <span className="text-3xl">🏆</span>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wide">Issuer</p>
                    <p className="text-gray-300 font-semibold">{cert.issuer}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wide">Date</p>
                    <p className="text-gray-300">{cert.date}</p>
                  </div>
                </div>

                <p className="text-gray-400 leading-relaxed">
                  {cert.description}
                </p>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Languages Section */}
        <div className="glass rounded-2xl p-12 border border-gray-700/30">
          <h3 className="text-2xl font-bold mb-10 text-gray-200">
            Language Proficiency
          </h3>

          <div className="space-y-8">
            {languages.map((lang, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <h4 className="text-lg font-bold text-gray-200">
                      {lang.language}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {lang.proficiency}
                    </p>
                  </div>
                  <span className="text-lg font-bold text-blue-400">
                    {lang.level}%
                  </span>
                </div>

                <div className="h-3 rounded-full bg-gray-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000"
                    style={{ width: `${lang.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-12 pt-12 border-t border-gray-700/30">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-bold text-gray-200 mb-3">
                  Communication Skills
                </h4>
                <p className="text-gray-400">
                  Comfortable communicating in multiple languages across diverse technical and professional contexts. Strong written and verbal communication abilities.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-200 mb-3">
                  Cultural Awareness
                </h4>
                <p className="text-gray-400">
                  Experienced in cross-cultural collaboration and communication. Ability to work effectively in diverse, multicultural teams.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
