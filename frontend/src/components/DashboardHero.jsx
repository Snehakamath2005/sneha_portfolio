export const DashboardHero = () => {
  return (
    <section className="relative overflow-hidden bg-slate-900 rounded-2xl p-8 border border-slate-800 shadow-xl hover:shadow-blue-500/20 hover:shadow-2xl transition-all duration-500">

      {/* Background Glow Effects */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/10 blur-3xl rounded-full"></div>

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">

        {/* Left Content */}
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800 text-green-400 text-sm mb-6 border border-slate-700">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            Available for Opportunities
          </div>

          

          <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-4">
            Hi, I'm{" "}
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Sneha Kamath
            </span>
          </h1>

          <h2 className="text-2xl text-slate-300 mb-5">
            Computer Science Undergraduate
          </h2>

          <p className="text-slate-400 max-w-2xl leading-8">
            Passionate Full-Stack Developer with experience in FastAPI,
            React, PostgreSQL and modern web technologies. I enjoy
            building scalable applications and solving real-world
            problems through clean and maintainable code.
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-3 mt-6">
            {["FastAPI", "React", "PostgreSQL", "Python", "Java"].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-sm bg-blue-500/10 text-blue-400 border border-blue-500/20 hover:bg-blue-500/20 transition"
                >
                  {tech}
                </span>
              )
            )}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">
            <button className="bg-blue-600 hover:bg-blue-700 hover:scale-105 px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-blue-500/20">
              Download Resume
            </button>

            <a href="mailto:snehakamath0102@gmail.com"
  className="border border-slate-700 hover:border-blue-500 hover:bg-slate-800 px-6 py-3 rounded-xl font-medium transition-all duration-300"
>
  Contact Me
</a>
          </div>
        </div>

        {/* Right Side Stats */}
        <div className="grid grid-cols-2 gap-4 min-w-[300px]">

          <div className="bg-slate-800/70 backdrop-blur-sm rounded-xl p-5 border border-slate-700 hover:border-blue-500/50 hover:-translate-y-1 transition-all duration-300">
            <p className="text-slate-400 text-sm">CGPA</p>
            <h3 className="text-3xl font-bold mt-2 text-white">8.89</h3>
          </div>

          <div className="bg-slate-800/70 backdrop-blur-sm rounded-xl p-5 border border-slate-700 hover:border-blue-500/50 hover:-translate-y-1 transition-all duration-300">
            <p className="text-slate-400 text-sm">PUC</p>
            <h3 className="text-3xl font-bold mt-2 text-white">88.8%</h3>
          </div>

          <div className="bg-slate-800/70 backdrop-blur-sm rounded-xl p-5 border border-slate-700 hover:border-blue-500/50 hover:-translate-y-1 transition-all duration-300">
            <p className="text-slate-400 text-sm">Projects</p>
            <h3 className="text-3xl font-bold mt-2 text-white">2+</h3>
          </div>

          <div className="bg-slate-800/70 backdrop-blur-sm rounded-xl p-5 border border-slate-700 hover:border-blue-500/50 hover:-translate-y-1 transition-all duration-300">
            <p className="text-slate-400 text-sm">Internship</p>
            <h3 className="text-3xl font-bold mt-2 text-white">1</h3>
          </div>

        </div>
      </div>
    </section>
  );
};