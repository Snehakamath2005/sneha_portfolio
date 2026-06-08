export const StatsCards = () => {
  const stats = [
    { title: "CGPA", value: "8.89" },
    { title: "PUC", value: "88.8%" },
    { title: "Projects", value: "2+" },
    { title: "Internship", value: "1" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
      {stats.map((item) => (
        <div
          key={item.title}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg"
        >
          <p className="text-slate-400 text-sm">
            {item.title}
          </p>

          <h2 className="text-3xl font-bold mt-2 text-white">
            {item.value}
          </h2>
        </div>
      ))}
    </div>
  );
};