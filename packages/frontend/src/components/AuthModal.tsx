import React, { useState, useEffect } from "react";
import Modal from "react-modal";
import { useNavigate } from "react-router-dom";
import AOS from 'aos';

const API = import.meta.env.VITE_BACKEND_HOST || "http://localhost:4000";


Modal.setAppElement("#root");

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  authType: "login" | "signup";
  switchAuthType: () => void;
}

function AuthModal({ isOpen, onClose, authType, switchAuthType }: AuthModalProps) {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();


  useEffect(() => {
    if (!isOpen) {
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setError("");
    }
  }, [isOpen]);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (authType === "signup" && password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    try {
      const endpoint =
        authType === "login" ? `${API}/api/auth/login` : `${API}/api/auth/signup`;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // ✅ envoi/stockage cookie
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Erreur réseau");
      }

      if (authType === "login") {
        // ✅ plus de localStorage
        onClose();
        navigate("/dashboard");
      } else {
        onClose();
        switchAuthType();
      }
    } catch (err: any) {
      setError(err.message || "Erreur lors de la connexion/inscription");
    }
  };

  return (
    <div>
      <Modal
        isOpen={isOpen}
        onRequestClose={onClose}
        className="bg-gray-200 p-8 rounded-lg shadow-lg mx-100 h-90 mt-20 rounded-2xl"
        overlayClassName="fixed inset-0 backdrop-blur bg-opacity-50 flex items-center justify-center"
      >
        <div className="flex flex-row">
          <div className="flex flex-col">
        <h2 className="text-2xl font-bold text-orange-500 mb-4" data-aos="fade-left">
          {authType === "login" ? "Login" : "Signup"}
        </h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 mb-4 border rounded-xl"
            data-aos="fade-up"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 mb-4 border rounded-xl"
            data-aos="fade-up"
            required
          />
          {authType === "signup" && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full p-2 mb-4 border rounded-xl"
              data-aos="fade-up"
              required
            />
          )}
          {error && <p className="text-red-500 mb-4">{error}</p>}
          <button
            type="submit"
            className="w-full bg-orange-500 text-white p-2 rounded-xl"
            data-aos="fade-up"
          >
            {authType === "login" ? "Login" : "Signup"}
          </button>
        </form>
        <p className="mt-4 text-center text-sm" data-aos="fade-right">
          {authType === "login"
            ? "I don't have account. "
            : "I already have account. "}
          <span
            onClick={switchAuthType}
            className="text-orange-500 cursor-pointer underline"
          >
            {authType === "login" ? "Signup" : "Login"}
          </span>
        </p>
          </div>
        <div data-aos="fade-left">
          {authType === "login"
          ? <img src="src/assets/photos/login.png" alt="Expense tracking"
               className="w-150 h-auto ml-5 "/>
            : <img src="src/assets/photos/signup.png" alt="Expense tracking"
                   className="w-150 h-auto ml-6 mt-10"/> }
         </div>
        </div>
      </Modal>
    </div>
  );
}

export default AuthModal;
