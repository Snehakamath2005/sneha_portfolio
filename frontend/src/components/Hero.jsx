import { useScrollReveal } from '../hooks/useScrollReveal';

export const Hero = ({ setActiveSection }) => {
  const ref = useScrollReveal();

  return (
    <section
      id="hero"
      ref={ref}
      className="scroll-fade min-h-screen flex items-center justify-center px-6 pt-32 pb-20 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-5xl w-full text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full glass border border-blue-500/20">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-400">
            Software Engineer Intern @ Optimum Codes LLP
          </span>
        </div>

        {/* Heading */}
        <h1 className="mb-6 leading-tight">
          <span className="block text-gray-300 text-3xl md:text-4xl mb-2">
            Hi, I'm
          </span>

          <span className="gradient-text block">
            Sneha Kamath
          </span>

          <span className="block text-gray-200 text-2xl md:text-4xl mt-2">
            Computer Science Undergraduate
          </span>
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          Passionate Full-Stack Developer with experience in
          FastAPI, React, PostgreSQL, and modern web technologies.
          I enjoy building scalable software solutions and solving
          real-world problems through clean, efficient code.
        </p>

        {/* Quick Stats */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="glass px-6 py-4 rounded-xl">
            <h3 className="text-2xl font-bold gradient-text">8.89</h3>
            <p className="text-sm text-gray-400">CGPA</p>
          </div>

          <div className="glass px-6 py-4 rounded-xl">
            <h3 className="text-2xl font-bold gradient-text">2+</h3>
            <p className="text-sm text-gray-400">Projects</p>
          </div>

          <div className="glass px-6 py-4 rounded-xl">
            <h3 className="text-2xl font-bold gradient-text">2025</h3>
            <p className="text-sm text-gray-400">Internship</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => {
              setActiveSection('projects');
              document
                .getElementById('projects')
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary"
          >
            View Projects
          </button>

          <button
            onClick={() => {
              setActiveSection('contact');
              document
                .getElementById('contact')
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-secondary"
          >
            Contact Me
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-16">
          <div className="animate-bounce">
            <svg
              className="w-6 h-6 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};