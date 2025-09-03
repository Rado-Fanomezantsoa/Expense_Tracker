import React from 'react';
interface HeroProps {
    openModal: (type: 'login' | 'signup') => void;
}

function Hero({ openModal }: HeroProps) {
  return (
    <section className="flex flex-wrap items-center justify-between p-8 ml-10 bg-white mt-15">
      <div className="max-w-md">
        <h1 className="text-5xl font-bold text-purple-950">Gérez vos dépenses, gardez l'esprit léger</h1>
        <p className="mt-4 text-xl text-gray-600">
          Suivez vos dépenses et revenus en temps réel, planifiez vos dépenses récurrentes et recevez des alertes quand votre budget déborde.
        </p>
        <button
          className="bg-purple-950 px-6 w-40 font-bold text-xl py-3 text-white rounded-xl mt-4 cursor-pointer"
          onClick={() => openModal("login")}
        >Start
        </button>
      </div>
      <img src="/src/assets/photos/Accueil.png" alt="Illustration" className="max-w-md" />
    </section>
  );
}

export default Hero;