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
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();


  useEffect(() => {
    if (!isOpen) {
      setEmail("");
      setPassword("");
      setError("");
    }
  }, [isOpen]);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    })
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      const endpoint =
        authType === "login" ? `${API}/api/auth/login` : `${API}/api/auth/signup`;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Erreur réseau");
      }


      if (data.token) {
        localStorage.setItem("token", data.token);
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
        className="bg-gray-200 p-8 rounded-lg shadow-lg max-w-md mx-auto mt-20"
        overlayClassName="fixed inset-0 backdrop-blur bg-opacity-50 flex items-center justify-center"
      >
        <h2 className="text-2xl font-bold text-orange-500 mb-4" data-aos="fade-left">
          {authType === "login" ? "Login" : "Signup"}
        </h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 mb-4 border rounded"
            data-aos="fade-up"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 mb-4 border rounded"
            data-aos="fade-up"
            required
          />
          {error && <p className="text-red-500 mb-4">{error}</p>}
          <button
            type="submit"
            className="w-full bg-orange-500 text-white p-2 rounded"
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
      </Modal>
    </div>
  );
}

export default AuthModal;
