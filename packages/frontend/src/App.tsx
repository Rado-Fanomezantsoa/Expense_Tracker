import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import FeaturesSection from './components/FeaturesSection';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal.tsx';

function App() {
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

export default App;






// import { toast, ToastOptions } from "react-toastify";
//
// const toastOptions: ToastOptions = {
//   position: "top-right",
//   autoClose: 3000,
//   hideProgressBar: false,
//   closeOnClick: true,
//   pauseOnHover: true,
//   draggable: true,
//   progress: undefined,
//   theme: "colored",
// };
//
// const handleLogin = async (): Promise<void> => {
//   try {
//     const res = await fetch("http://localhost:5000/auth/login", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, password }),
//     });
//
//     if (!res.ok) {
//       const err: { message: string } = await res.json();
//       toast.error(err.message || "Login failed", toastOptions);
//       return;
//     }
//
//     const data: { token: string } = await res.json();
//     toast.success("Login successful 🎉", toastOptions);
//     localStorage.setItem("token", data.token);
//
//   } catch (e) {
//     toast.error("Server error 🚨", toastOptions);
//   }
// };
