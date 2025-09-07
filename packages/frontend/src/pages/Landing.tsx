import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import FeaturesSection from '../components/FeaturesSection';
import Footer from '../components/Footer';
import AuthModal from '../components/AuthModal.tsx';

function Landing() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [authType, setAuthType] = useState<'login' | 'signup'>('login');

  const openModal = (type: 'login' | 'signup') => {
    setAuthType(type);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const switchAuthType = () => {
    setAuthType(authType === 'login' ? 'signup' : 'login');
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar openModal={openModal} />
      <Hero openModal={openModal} />
      <AboutSection />
      <FeaturesSection />
      <Footer />
      <AuthModal
        isOpen={isModalOpen}
        onClose={closeModal}
        authType={authType}
        switchAuthType={switchAuthType}
      />
    </div>
  );
}

export default Landing;