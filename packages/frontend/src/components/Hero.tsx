import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

interface HeroProps {
  openModal: (type: 'login' | 'signup') => void;
}

function Hero({ openModal }: HeroProps) {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);
  return (
    <section className="flex flex-wrap items-center justify-between p-8 ml-10 bg-white mt-15">
      <div className="max-w-md" data-aos="fade-up">
        <h1 className="text-5xl font-bold text-purple-950">
          Manage your expenses, keep your mind at ease
        </h1>
        <p className="mt-4 text-xl text-gray-600">
          Track your spending and income in real time, plan your recurring expenses, and receive alerts when your budget is exceeded.
        </p>
        <button
          className="bg-purple-950 px-6 w-40 font-bold text-xl py-3 text-white rounded-xl mt-4 cursor-pointer hover:text-purple-950 hover:bg-gray-400 transition duration-300"
          onClick={() => openModal('login')}
        >
          Start
        </button>
      </div>
      <img
        src="/src/assets/photos/Accueil.png"
        alt="Illustration"
        className="max-w-md"
        data-aos="fade-up"
      />
    </section>
  );
}

export default Hero;
