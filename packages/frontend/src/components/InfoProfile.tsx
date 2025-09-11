import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from 'lucide-react';
import AOS from 'aos';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  totalExpenses: number;
  totalIncomes: number;
}

const InfoProfile: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError("Token non trouvé");
          return;
        }

        const response = await fetch('http://localhost:4000/api/user/profile', {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (response.ok) {
          const data = await response.json();
          setProfile(data);

        } else if (response.status === 401 || response.status === 403) {
          localStorage.removeItem('token');
          navigate('/');
        } else {
          setError("Impossible de charger le profil.");
        }
      } catch (err) {
        console.error("Erreur lors de la récupération du profil:", err);
        setError("Erreur de connexion au serveur.");
      }
    };

    fetchProfile();
  }, [navigate]);


  if (error || !profile) {
    return (
      <div className="p-8 min-h-screen flex items-center justify-center bg-red-50">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-red-700 mb-2">Erreur</h2>
          <p className="text-red-600 mb-4">{error || 'Profil introuvable.'}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  const balance = profile.totalIncomes - profile.totalExpenses;

  return (
    <div className="p-8 min-h-screen bg-slate-100">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-gray-800">User Profile</h1>

        <div className="shadow rounded-xl bg-white" data-aos="fade-up">
          <div className="p-6 text-center">
            <div className="w-28 h-28 mx-auto rounded-full bg-indigo-200 flex items-center justify-center mb-4">
              <User size={48} className="text-indigo-700" />
            </div>
            <h2 className="text-2xl font-bold">{profile.name}</h2>
            <p className="text-gray-500">{profile.email}</p>
            <p className="text-sm text-gray-600 mt-2">
              Phone: {profile.phone || 'Not provided'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-aos="fade-up">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Incomes</h3>
            <p className="text-3xl font-bold text-green-600">
              {profile.totalIncomes.toLocaleString()} MGA
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Expenses</h3>
            <p className="text-3xl font-bold text-red-600">
              {profile.totalExpenses.toLocaleString()}  MGA
            </p>
          </div>
        </div>

        <div className="shadow rounded-xl bg-white p-6" data-aos="fade-up">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Current Balance</h3>
          <p className={`text-3xl font-bold ${balance >= 0 ? 'text-green-700' : 'text-red-700'}`}>
            {balance.toLocaleString()}  MGA
          </p>
        </div>
      </div>
    </div>
  );
}

  export default InfoProfile;
