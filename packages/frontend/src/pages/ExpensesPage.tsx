import { useEffect, useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { Pencil, Trash2, Plus, Search, DollarSign, Calendar, Tag, Loader, CheckCircle, LayoutDashboard, Wallet, Receipt, Shapes, LogOut } from "lucide-react";
import Logo from "../assets/photos/Logo.png";

interface Expense {
  id: string;
  amount: number;
  date: string;
  categoryId: string;
  description: string | null;
  type: "ONE_TIME" | "RECURRING";
  receiptUrl: string | null;
  createdAt: string;
  startDate: string | null;
  endDate: string | null;
  userId: string;
  category: {
    id: string;
    name: string;
  } | null;
}

const API_URL = "http://localhost:4000/api/expenses";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:4000/api/logout", {
        method: "POST",
        credentials: "include",
      });
      navigate("/");
    } catch (error) {
      console.error("Error during logout:", error);
      navigate("/");
    }
  };

  return (
    <div className="h-screen w-70 bg-[#3B1B4C] flex flex-col p-4 fixed">
      {/* Upper part: logo + menu (scrollable) */}
      <div className="flex-1 overflow-y-auto pr-2">
        {/* Logo */}
        <div className="flex items-center gap-2 px-2 mb-8">
          <img src={Logo} alt="Logo" className="w-19 h-10" />
          <h1 className="text-white font-semibold text-sm">Expense Tracker</h1>
        </div>

        {/* Menu */}
        <nav className="flex flex-col gap-3">
          <NavLink
            to="/Dashboard"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-full font-medium ${
                isActive
                  ? "bg-[#B899D9] text-black"
                  : "bg-[#B899D9]/70 text-black hover:bg-[#B899D9]"
              }`
            }
          >
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>

          <NavLink
            to="/incomes"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-full font-medium ${
                isActive
                  ? "bg-[#B899D9] text-black"
                  : "bg-[#B899D9]/70 text-black hover:bg-[#B899D9]"
              }`
            }
          >
            <Wallet size={18} /> Incomes
          </NavLink>

          <NavLink
            to="/expenses"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-full font-medium ${
                isActive
                  ? "bg-[#B899D9] text-black"
                  : "bg-[#B899D9]/70 text-black hover:bg-[#B899D9]"
              }`
            }
          >
            <Receipt size={18} /> Expenses
          </NavLink>

          <NavLink
            to="/categories"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-full font-medium ${
                isActive
                  ? "bg-[#B899D9] text-black"
                  : "bg-[#B899D9]/70 text-black hover:bg-[#B899D9]"
              }`
            }
          >
            <Shapes size={18} /> Categories
          </NavLink>
        </nav>
      </div>

      {/* Logout button */}
      <div className="p-2">
        <button
          className="flex items-center gap-2 px-3 py-2 rounded-full font-medium bg-[#B899D9]/70 text-black hover:bg-[#B899D9] w-full"
          onClick={handleLogout}
        >
          <LogOut size={18} /> Log out
        </button>
      </div>
    </div>
  );
};

const ExpensesPage = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const getMessageColor = () => {
    return "bg-green-100 border-green-400 text-green-700";
  };

  const loadExpenses = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(API_URL, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Error loading expenses: ${res.status} - ${errorText}`);
      }
      
      const data = await res.json();
      setExpenses(data);
      setError(null);
    } catch (error: any) {
      setError(error.message || "Unable to load expenses");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const initialize = async () => {
      try {
        await loadExpenses();
      } catch (error: any) {
        setError("Initialization error: " + (error.message || "Unknown error"));
      }
    };
    initialize();
  }, []);

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-GB"); // Use en-GB for DD/MM/YYYY format
    } catch {
      return "Invalid date";
    }
  };

  const totalExpenses = expenses.reduce((total, expense) => total + (expense.amount || 0), 0);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) {
      return;
    }

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      
      if (!res.ok && res.status !== 204) {
        throw new Error("Error deleting expense");
      }

      setSuccessMessage("Expense deleted successfully");
      setTimeout(() => setSuccessMessage(null), 3000);
      await loadExpenses();
    } catch (error: any) {
      setError("Unable to delete expense: " + (error.message || "Unknown error"));
    }
  };

  const handleNewExpense = () => {
    navigate("/expenses/new");
  };

  const handleEdit = (expense: Expense) => {
    navigate(`/expenses/${expense.id}/edit`);
  };

  const filteredExpenses = expenses.filter(expense => 
    (expense.description?.toLowerCase().includes(searchTerm.toLowerCase()) || false) ||
    (expense.category?.name.toLowerCase().includes(searchTerm.toLowerCase()) || false)
  );

  if (isLoading) {
    return (
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="p-6 ml-0 lg:ml-64 transition-all duration-300 min-h-screen bg-gray-50 w-full flex justify-center items-center">
          <div className="flex flex-col items-center">
            <Loader className="animate-spin h-8 w-8 text-purple-600 mb-4" />
            <p className="text-gray-500">Loading expenses...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      {/* Main content */}
      <div className="p-6 ml-0 lg:ml-64 transition-all duration-300 min-h-screen bg-gray-50 w-full">
        <div className="max-w-7xl mx-auto">
          {/* Success message */}
          {successMessage && (
            <div className={`mb-6 p-4 border rounded-lg flex items-center ${getMessageColor()}`}>
              <CheckCircle size={20} className="mr-3" />
              {successMessage}
            </div>
          )}

          {/* Error message */}
          {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          {/* Header with counter */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-3 text-gray-800">Expenses</h1>
            <p className="text-gray-600 mb-6">Manage all your transactions</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-4xl font-bold text-purple-600 flex items-center">
                  <DollarSign size={28} className="mr-2" /> {totalExpenses.toFixed(2)} MGA
                </div>
                <div className="text-gray-600 mt-2">Total Expenses</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-4xl font-bold">{expenses.length}</div>
                <div className="text-gray-600 mt-2">Transactions</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-4xl font-bold">
                  {new Set(expenses.map(e => e.categoryId)).size}
                </div>
                <div className="text-gray-600 mt-2">Categories Used</div>
              </div>
            </div>
          </div>

          {/* Add button and search bar */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
            <button
              onClick={handleNewExpense}
              className="flex items-center gap-2 bg-purple-600 text-white px-5 py-3 rounded-lg hover:bg-purple-700 transition shadow-md"
            >
              <Plus size={18} /> New Expense
            </button>
            
            <div className="relative w-full lg:w-80">
              <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search expenses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border border-gray-300 p-3 pl-12 rounded-lg w-full focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="border-t border-gray-200 my-8"></div>

          {/* Expenses list */}
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">Expense List</h2>
            
            {expenses.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                <p className="text-gray-500">No expenses recorded</p>
                <button
                  onClick={handleNewExpense}
                  className="mt-4 flex items-center gap-2 bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition mx-auto"
                >
                  <Plus size={16} /> Add your first expense
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="p-4 font-medium text-left text-gray-700">Description</th>
                      <th className="p-4 font-medium text-left text-gray-700">Category</th>
                      <th className="p-4 font-medium text-left text-gray-700">Amount</th>
                      <th className="p-4 font-medium text-left text-gray-700">Date</th>
                      <th className="p-4 font-medium text-left text-gray-700">Type</th>
                      <th className="p-4 font-medium text-right text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredExpenses.map((expense) => (
                      <tr key={expense.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-4 font-medium text-gray-800">
                          {expense.description || "No description"}
                        </td>
                        <td className="p-4">
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 flex items-center w-fit">
                            <Tag size={12} className="mr-1" /> {expense.category?.name || "Unknown category"}
                          </span>
                        </td>
                        <td className="p-4 font-bold text-gray-800">{(expense.amount || 0).toFixed(2)} MGA</td>
                        <td className="p-4 text-gray-600">
                          <span className="flex items-center">
                            <Calendar size={14} className="mr-1" /> {formatDate(expense.date)}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            expense.type === "ONE_TIME" 
                              ? "bg-blue-100 text-blue-800" 
                              : "bg-green-100 text-green-800"
                          }`}>
                            {expense.type === "ONE_TIME" ? "One-time" : "Recurring"}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={() => handleEdit(expense)}
                              className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition"
                              title="Edit"
                            >
                              <Pencil size={18} />
                            </button>
                            <button
                              onClick={() => handleDelete(expense.id)}
                              className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition"
                              title="Delete"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredExpenses.length === 0 && searchTerm && (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-gray-500">
                          No expenses match your search
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpensesPage;