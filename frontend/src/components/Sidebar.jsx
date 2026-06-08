export const Sidebar = ({
  activePage,
  setActivePage,
}) => {
  const menuItems = [
    { id: "home", label: "Dashboard" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    {id: "certifications",label: "Certifications"},
    { id: "contact", label: "Contact" },
  ];

  return (
    <aside className="w-72 min-h-screen bg-slate-900 border-r border-slate-800 p-6">

      {/* Profile */}
      <div className="text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-3xl font-bold">
          SK
        </div>

        <h2 className="mt-4 text-xl font-bold">
          Sneha Kamath
        </h2>

        <p className="text-slate-400 text-sm mt-2">
          Software Engineer
        </p>
      </div>

      {/* Menu */}
      <div className="mt-10 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`w-full text-left px-4 py-3 rounded-xl transition-all ${
              activePage === item.id
                ? "bg-blue-600 text-white"
                : "hover:bg-slate-800 text-slate-300"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Contact */}
      <div className="mt-12 text-sm text-slate-400 space-y-2">
        <p>📧 snehakamath0102@gmail.com</p>
        <p>💻 GitHub</p>
        <p>🔗 LinkedIn</p>
      </div>
    </aside>
  );
};