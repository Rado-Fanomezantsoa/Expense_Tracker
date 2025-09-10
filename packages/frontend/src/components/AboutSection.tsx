import React, { useEffect } from 'react';
import AOS from 'aos';

function AboutSection() {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    })
  }, []);
  return (
    <section id="about" className="py-16 bg-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-purple-950">A propos de Expense Tracker</h2>
          <p className="mt-4 text-lg text-gray-600">Gestion financiere intelligente simplifiee</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold text-gray-800">Suivez chaque depense</h3>
              <p className="mt-2 text-gray-600">Enregistrez et catégorisez vos dépenses en quelques clics</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-800">Budgétez plus intelligemment</h3>
              <p className="mt-2 text-gray-600">Définissez des budgets mensuels et recevez des alertes lorsque vous approchez des limites</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-800">Insights Visuels</h3>
              <p className="mt-2 text-gray-600">Des graphiques attrayants vous aident à comprendre vos habitudes de dépenses.</p>
            </div>
          </div>
          <div className="">
            <img src="src/assets/photos/tracker.png" alt="Expense tracking"
                 className="w-55 h-auto rotate-20 rounded-lg ml-25"/>
          </div>
        </div>
      </div>
    </section>
);
}

export default AboutSection;