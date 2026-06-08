import { useScrollReveal } from '../hooks/useScrollReveal';

export const Experience = () => {
  const ref = useScrollReveal();

  return (
    <section
      id="experience"
      ref={ref}
      className="scroll-fade py-10 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <p className="text-blue-400 text-sm uppercase tracking-widest mb-2">
            Experience
          </p>

          <h2 className="text-4xl font-bold text-white mb-3">
            Software Engineering Internship
          </h2>

          <p className="text-slate-400">
            Practical experience building modern web applications.
          </p>
        </div>

        {/* Main Experience Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-blue-500/30 transition-all duration-300">

          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-6">

            <div>
              <h3 className="text-2xl font-bold text-white">
                Software Engineer Intern
              </h3>

              <p className="text-blue-400 font-medium">
                Optimum Codes LLP
              </p>

              <p className="text-slate-500 text-sm mt-1">
                June 2025 – August 2025
              </p>
            </div>

            <div className="text-5xl">
              💼
            </div>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-8">
            {[
              "FastAPI",
              "React",
              "PostgreSQL",
              "Python",
              "Git"
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-sm bg-blue-500/10 text-blue-400 border border-blue-500/20"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Work Done */}
          <h4 className="text-lg font-semibold text-white mb-4">
            What I Worked On
          </h4>

          <div className="grid md:grid-cols-2 gap-4">

            <div className="bg-slate-800 rounded-xl p-4 hover:bg-slate-700 transition">
              <p className="text-slate-300">
                Developed RESTful APIs using FastAPI and Python.
              </p>
            </div>

            <div className="bg-slate-800 rounded-xl p-4 hover:bg-slate-700 transition">
              <p className="text-slate-300">
                Implemented schema validation and role-based access control.
              </p>
            </div>

            <div className="bg-slate-800 rounded-xl p-4 hover:bg-slate-700 transition">
              <p className="text-slate-300">
                Designed PostgreSQL database models and queries.
              </p>
            </div>

            <div className="bg-slate-800 rounded-xl p-4 hover:bg-slate-700 transition">
              <p className="text-slate-300">
                Built responsive React interfaces using Tailwind CSS.
              </p>
            </div>

            <div className="bg-slate-800 rounded-xl p-4 hover:bg-slate-700 transition">
              <p className="text-slate-300">
                Followed Git workflows and modular coding practices.
              </p>
            </div>

            <div className="bg-slate-800 rounded-xl p-4 hover:bg-slate-700 transition">
              <p className="text-slate-300">
                Assisted in testing, debugging and feature development.
              </p>
            </div>

          </div>
        </div>

        {/* Skills Gained */}
        <div className="grid md:grid-cols-3 gap-4 mt-8">

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-center hover:border-blue-500/30 transition">
            <div className="text-3xl mb-2">⚡</div>
            <h4 className="font-semibold text-white">
              Backend Development
            </h4>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-center hover:border-blue-500/30 transition">
            <div className="text-3xl mb-2">🗄️</div>
            <h4 className="font-semibold text-white">
              Database Design
            </h4>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-center hover:border-blue-500/30 transition">
            <div className="text-3xl mb-2">🎨</div>
            <h4 className="font-semibold text-white">
              Frontend Development
            </h4>
          </div>

        </div>

      </div>
    </section>
  );
};
