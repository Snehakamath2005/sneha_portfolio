import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const Contact = () => {
  const ref = useScrollReveal();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitted(false);
    }, 3000);
  };

  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/snehakamathm',
      icon: '💼'
    },
    {
      name: 'GitHub',
      url: 'https://github.com/Snehakamath2005',
      icon: '🐙'
    },
    {
      name: 'Email',
      url: 'mailto:snehakamath0102@gmail.com',
      icon: '✉️'
    }
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="scroll-fade min-h-screen flex items-center py-32 px-6 relative"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="mb-20">
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-blue-400 tracking-widest uppercase">Let's Talk</span>
          </div>
          <h2 className="mb-6">Get In Touch</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-8"></div>
          <p className="text-lg text-gray-400 max-w-2xl">
            Have an interesting opportunity or just want to connect? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Contact Info & Social */}
          <div className="space-y-8">
            {/* Email Card */}
            <div className="glass rounded-2xl p-10 hover-lift border border-gray-700/30 group">
              <div className="flex items-start gap-6 mb-6">
                <div className="text-4xl">📧</div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">Email</p>
                  <a 
                    href="mailto:snehakamath0102@gmail.com"
                    className="text-2xl font-bold text-gray-200 hover:text-blue-400 transition-colors break-all"
                  >
                    snehakamath0102@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="glass rounded-2xl p-10 hover-lift border border-gray-700/30 group">
              <div className="flex items-start gap-6">
                <div className="text-4xl">📍</div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">Location</p>
                  <p className="text-xl font-bold text-gray-200">Udupi, Karnataka, India</p>
                  <p className="text-gray-400 mt-2">Available for remote and on-site opportunities</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-lg font-bold text-gray-200 mb-4">Follow My Work</h3>
              <div className="grid grid-cols-3 gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass rounded-xl p-6 flex flex-col items-center justify-center hover-lift border border-gray-700/30 group"
                  >
                    <div className="text-3xl mb-3 group-hover:scale-125 transition-transform">
                      {social.icon}
                    </div>
                    <span className="text-sm font-semibold text-gray-300 text-center">
                      {social.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div>
            <div className="glass rounded-2xl p-10 border border-gray-700/30">
              <h3 className="text-2xl font-bold text-gray-200 mb-8">
                Send Me a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full px-4 py-3 bg-gray-900/30 border border-gray-700/50 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="w-full px-4 py-3 bg-gray-900/30 border border-gray-700/50 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
                  />
                </div>

                {/* Subject Field */}
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    required
                    className="w-full px-4 py-3 bg-gray-900/30 border border-gray-700/50 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me more..."
                    required
                    rows="4"
                    className="w-full px-4 py-3 bg-gray-900/30 border border-gray-700/50 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/30 hover:scale-105 transition-all duration-300"
                  disabled={isSubmitted}
                >
                  {isSubmitted ? '✓ Message Sent!' : 'Send Message'}
                </button>

                {isSubmitted && (
                  <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-300 text-sm text-center">
                    Thank you! I'll get back to you soon.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 glass rounded-2xl p-12 border border-gray-700/30 text-center">
          <h3 className="text-2xl font-bold text-gray-200 mb-4">
            Let's Build Something Great
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            I'm always interested in hearing about new projects and opportunities. 
            Feel free to reach out if you have any questions or just want to say hello!
          </p>
          <p className="text-sm text-gray-500">
            Expected response time: Within 24-48 hours
          </p>
        </div>
      </div>
    </section>
  );
};
