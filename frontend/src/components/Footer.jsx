export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass border-t border-gray-700/30 py-12 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <div className="inline-block">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-3">
                SK.
              </h3>
              <p className="text-sm text-gray-500">Software Engineer</p>
            </div>
            <p className="text-gray-400 text-sm mt-6 leading-relaxed">
              Building elegant digital solutions through innovative code and thoughtful design. Passionate about creating impact through technology.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-gray-200 font-bold mb-6 uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '#hero' },
                { name: 'About', href: '#about' },
                { name: 'Projects', href: '#projects' },
                { name: 'Skills', href: '#skills' },
                { name: 'Contact', href: '#contact' }
              ].map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-medium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-gray-200 font-bold mb-6 uppercase tracking-widest text-sm">Connect</h4>
            <ul className="space-y-3">
              {[
                { name: 'LinkedIn', url: 'https://linkedin.com/in/snehakamathm' },
                { name: 'GitHub', url: 'https://github.com/Snehakamath2005' },
                { name: 'Email', url: 'mailto:snehakamath0102@gmail.com' }
              ].map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.url}
                    target={link.url.startsWith('http') ? '_blank' : undefined}
                    rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-medium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-700/30 to-transparent mb-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>
            © {currentYear} Sneha Kamath M. All rights reserved.
          </p>
          <p className="mt-4 md:mt-0">
            Designed & Built with <span className="text-blue-400">✨</span> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};
