import { useScrollReveal } from '../hooks/useScrollReveal';

export const Projects = () => {
  const ref = useScrollReveal();

  const projects = [
    {
      title: 'Job Portal with Event Reminder System',
      period: 'September - October 2025',
      description: 'Developed a comprehensive web-based job portal enabling job seekers to search, apply, and track job applications. Employers can manage job postings and candidates efficiently.',
      highlights: [
        'Role-based access control (Admin, Employer, Job Seeker)',
        'Advanced job search and filtering',
        'Application tracking system',
        'Email notification system',
        'Real-time updates',
        'Scalable architecture'
      ],
      technologies: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Data JPA', 'MySQL', 'Thymeleaf'],
      icon: '💼'
    },
    {
      title: 'Doctor Appointment System',
      period: 'February - April 2025',
      description: 'Full-stack web application for scheduling and managing doctor appointments. Built with Flask and MySQL for robust appointment management and tracking.',
      highlights: [
        'Doctor availability management',
        'Patient appointment booking',
        'Appointment tracking and history',
        'Automated email confirmations',
        'Admin dashboard',
        'Responsive design'
      ],
      technologies: ['Flask', 'Python', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      icon: '🏥'
    },
    {
      title: 'E-Commerce & Content Management Platform',
      period: 'Optimum Codes LLP - Ongoing',
      description: 'Architecting and maintaining RESTful APIs for e-commerce platform. Designing relational data models, implementing role-based access control, and building responsive React interfaces.',
      highlights: [
        'RESTful API architecture',
        'Schema validation',
        'Role-based access control',
        'PostgreSQL optimization',
        'React components library',
        'Tailwind CSS styling'
      ],
      technologies: ['Python', 'FastAPI', 'PostgreSQL', 'React.js', 'Tailwind CSS', 'Git'],
      icon: '🛒'
    }
  ];

  return (
    <section
      id="projects"
      ref={ref}
      className="scroll-fade min-h-screen flex items-center py-32 px-6 relative"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="mb-20">
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-blue-400 tracking-widest uppercase">Portfolio</span>
          </div>
          <h2 className="mb-6">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-8"></div>
          <p className="text-lg text-gray-400 max-w-2xl">
            A curated selection of projects demonstrating full-stack architecture, scalable design, 
            and production-ready implementation.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass rounded-2xl overflow-hidden hover-lift group border border-gray-700/30"
            >
              <div className="grid md:grid-cols-3 gap-8 p-10">
                {/* Left: Project Info */}
                <div className="md:col-span-2 space-y-6">
                  <div className="flex items-start gap-4">
                    <span className="text-4xl">{project.icon}</span>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-200 mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm text-blue-400 font-semibold">
                        {project.period}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-400 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div>
                    <p className="text-xs font-semibold text-blue-400 mb-3 uppercase tracking-wider">
                      Key Achievements
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {project.highlights.map((highlight, idx) => (
                        <div key={idx} className="text-sm text-gray-400 flex items-start">
                          <span className="text-blue-400 mr-2 flex-shrink-0 mt-0.5">✓</span>
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Tech Stack */}
                <div>
                  <div className="h-full rounded-xl bg-gradient-to-br from-blue-500/5 to-purple-500/5 p-6 border border-gray-700/20 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-gray-300 mb-4 uppercase tracking-wider">
                        Technologies
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="text-xs px-2 py-1 rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button className="mt-6 w-full py-2 rounded-lg font-semibold text-sm text-blue-300 border border-blue-500/30 hover:border-blue-500/60 hover:bg-blue-500/5 transition-all">
                      Learn More →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
