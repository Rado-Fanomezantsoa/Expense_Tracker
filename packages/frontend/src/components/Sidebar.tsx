import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Wallet, Receipt, Shapes, User, LogOut } from "lucide-react";
import Logo from "../assets/photos/Logo.png";
import { useEffect } from 'react';
import AOS from 'aos';


const Sidebar = () => {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to log out?");

    if (confirmLogout) {
      localStorage.removeItem("token");
      console.log("User logged out");
      navigate("/");
    } else {
      console.log("Logout cancelled");
    }
      
  };

  return (
    <div className="h-screen w-70 bg-[#3B1B4C] flex flex-col p-4 fixed">
      {/* Partie haute : logo + menu (scrollable) */}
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
      <div className="p-2">
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex items-center gap-2 px-3 py-2 rounded-full font-medium mb-3 ${
              isActive
                ? "bg-[#B899D9] text-black"
                : "bg-[#B899D9]/70 text-black hover:bg-[#B899D9]"
            }`
          }
        >
          <User size={18} /> Profile
        </NavLink>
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

export default Sidebar;
