import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_BACKEND_HOST || "http://localhost:4000";

function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/");
        return;
      }

      try {
        const res = await fetch(`${API}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();

        if (!res.ok) {
          handleLogout();
          return;
        }

        setUser(data);
      } catch (error) {
        console.error(error);
        handleLogout();
      }
    };

    fetchUser();
  }, [navigate]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      {user ? (
        <div className="mt-4">
          <p>Bienvenue, {user.email}</p>
          <button
            onClick={handleLogout}
            className="mt-3 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Déconnexion
          </button>
        </div>
      ) : (
        <p>Chargement...</p>
      )}
    </div>
  );
}

export default Dashboard;
