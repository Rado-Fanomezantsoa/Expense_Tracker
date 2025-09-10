import React from 'react';

function FeaturesSection() {
  return (
    <section id="features" className="py-16 bg-white text-center">
      <h2 className="text-4xl font-bold text-purple-950">Fonctionnalités</h2>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="my-5 text-lg text-gray-600">
          Tout ce dont vous avez besoin pour gérer vos finances efficacement
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-slate-100 p-6 rounded-lg shadow-sm hover:shadow-black transition duration-300">
          <div className="text-purple-950 mb-4">
            <i className="fa-solid fa-dollar-sign text-5xl"></i>
          </div>
          <h3 className="text-xl font-semibold text-gray-800">Suivi des dépenses</h3>
          <p className="mt-2 text-gray-600">
            Enregistrez et catégorisez facilement toutes vos dépenses en un seul endroit
          </p>
        </div>
        <div className="bg-slate-100 p-6 rounded-lg shadow-sm hover:shadow-black transition duration-300">
          <div className="text-purple-950 mb-4">
            <i className="fa-solid fa-chart-pie text-5xl"></i>
          </div>
          <h3 className="text-xl font-semibold text-gray-800">Planification budgétaire</h3>
          <p className="mt-2 text-gray-600">
            Définissez et suivez des budgets pour différentes catégories et périodes
          </p>
        </div>
        <div className="bg-slate-100 p-6 rounded-lg shadow-sm hover:shadow-black transition duration-300">
          <div className="text-purple-950 mb-4">
            <i className="fa-solid fa-arrow-trend-up text-5xl"></i>
          </div>
          <h3 className="text-xl font-semibold text-gray-800">Rapports et analyses</h3>
          <p className="mt-2 text-gray-600">
            Visualisez vos données financières avec des rapports complets
          </p>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;