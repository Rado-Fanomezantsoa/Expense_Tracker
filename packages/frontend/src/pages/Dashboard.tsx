import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import ComparisonPieChart from "../components/ComparisonPieChart";
import EvolutionLineChart from "../components/EvolutionLineChart";

const API = "http://localhost:4000/api";

function Dashboard() {
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);
  const [balance, setBalance] = useState(0);
  const [evolution, setEvolution] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const fetchData = async () => {
      try {
        
        const resMonthly = await fetch(`${API}/summary/monthly`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const monthlyData = await resMonthly.json();
        setIncome(monthlyData.income || 0);
        setExpense(monthlyData.expense || 0);
        setBalance(monthlyData.balance || 0);

        
        const now = new Date();
        const start = `${now.getFullYear()}-${String(
          now.getMonth() + 1
        ).padStart(2, "0")}-01`;
        const end = new Date(now.getFullYear(), now.getMonth() + 1, 0)
          .toISOString()
          .split("T")[0];

        const resEvolution = await fetch(
          `${API}/summary?start=${start}&end=${end}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const evolutionData = await resEvolution.json();

        setEvolution([
          { date: start, income: evolutionData.income, expense: evolutionData.expense },
          { date: end, income: evolutionData.income / 2, expense: evolutionData.expense / 2 },
        ]);

        
        const resAlert = await fetch(`${API}/summary/alerts`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const alertData = await resAlert.json();
        if (alertData.alert) {
          toast.error(alertData.message, {
            position: "top-right",
            autoClose: 5000,
            theme: "colored",
          });
        }
      } catch (error) {
        toast.error("Erreur lors du chargement du dashboard", {
          position: "top-right",
          autoClose: 5000,
          theme: "colored",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p className="text-center text-purple-950">Chargement...</p>;

  return (
    <div className="flex min-h-screen">
      
      <Sidebar />

      
      <div className="flex-1 ml-72 p-6 space-y-10">
        <ToastContainer />

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Balance" value={balance} color="text-orange-400" bg="bg-purple-900" />
          <StatCard title="Income" value={income} color="text-green-400" bg="bg-purple-900" />
          <StatCard title="Expense" value={expense} color="text-red-400" bg="bg-purple-900" />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <ComparisonPieChart income={income} expense={expense} />
          <EvolutionLineChart data={evolution} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
