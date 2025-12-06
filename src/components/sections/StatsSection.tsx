 
const StatsSection = () => {
  const stats = [
    { value: '6+', label: 'Research Areas', description: 'Explainable Artificial Intelligence' },
    { value: '4+', label: 'Years Experience', description: 'Hands-on applied Deep Learning' },
    { value: '16+', label: 'Publications', description: 'Journal & Conferences' },
    { value: '500+', label: 'Citations', description: 'Research Impact' },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl shadow-lg p-6 sm:p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-500 mb-2">
                {stat.value}
              </div>
              <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2 text-gray-900 dark:text-slate-200">
                {stat.label}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-400">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsSection;