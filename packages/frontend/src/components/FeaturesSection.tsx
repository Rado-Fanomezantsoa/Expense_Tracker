import React from 'react';

function FeaturesSection() {
  return (
    <section id="features" className="py-16 bg-white text-center">
      <h2 className="text-4xl font-bold text-purple-950">Features</h2>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="my-5 text-lg text-gray-600">
          Everything you need to manage your finances effectively
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-slate-100 p-6 rounded-lg shadow-sm hover:shadow-black transition duration-300">
          <div className="text-purple-950 mb-4">
            <i className="fa-solid fa-dollar-sign text-5xl"></i>
          </div>
          <h3 className="text-xl font-semibold text-gray-800">Expense tracking</h3>
          <p className="mt-2 text-gray-600">
            Easily record and categorize all your expenses in one place
          </p>
        </div>
        <div className="bg-slate-100 p-6 rounded-lg shadow-sm hover:shadow-black transition duration-300">
          <div className="text-purple-950 mb-4">
            <i className="fa-solid fa-chart-pie text-5xl"></i>
          </div>
          <h3 className="text-xl font-semibold text-gray-800">Budget planning</h3>
          <p className="mt-2 text-gray-600">
            Set and track budgets for different categories and periods
          </p>
        </div>
        <div className="bg-slate-100 p-6 rounded-lg shadow-sm hover:shadow-black transition duration-300">
          <div className="text-purple-950 mb-4">
            <i className="fa-solid fa-arrow-trend-up text-5xl"></i>
          </div>
          <h3 className="text-xl font-semibold text-gray-800">Reports and analyses</h3>
          <p className="mt-2 text-gray-600">
            Visualize your financial data with comprehensive reports
          </p>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;