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
          <h2 className="text-4xl font-bold text-purple-950">About Expense Tracker</h2>
          <p className="mt-4 text-lg text-gray-600">Smart financial management made simple</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold text-gray-800">Track every expense</h3>
              <p className="mt-2 text-gray-600">Record and categorize your expenses in just a few clicks</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-800">Budget smarter</h3>
              <p className="mt-2 text-gray-600">Set monthly budgets and receive alerts when you approach your limits</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-800">Insights Visuals</h3>
              <p className="mt-2 text-gray-600">Attractive graphics help you understand your spending habits.</p>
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