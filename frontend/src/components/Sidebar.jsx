import {
  Wallet,
  LayoutDashboard,
  ArrowDownCircle,
  ArrowUpCircle,
  Send,
  History,
  LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import api from "../services/api";

function Sidebar() {
  const navigate = useNavigate();

  const menus = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
    },
    {
      name: "Deposit",
      icon: ArrowDownCircle,
      path: "/deposit",
    },
    {
      name: "Withdraw",
      icon: ArrowUpCircle,
      path: "/withdraw",
    },
    {
      name: "Transfer",
      icon: Send,
      path: "/transfer",
    },
    {
      name: "Transactions",
      icon: History,
      path: "/transactions",
    },
  ];

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
      navigate("/");
    } catch (error) {
      alert("Logout failed");
    }
  };

  return (
    <aside className="w-64 min-h-screen bg-slate-900 p-6 border-r border-slate-800 flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-12">
        <Wallet className="text-emerald-400" size={28} />
        <h1 className="text-2xl font-bold text-white">
          VaultIQ
        </h1>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 flex-1">
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <NavLink
              key={menu.name}
              to={menu.path}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-lg transition ${
                  isActive
                    ? "bg-emerald-500 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              <Icon size={20} />
              <span>{menu.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <button
        type="button"
        onClick={handleLogout}
        className="flex items-center gap-3 text-red-400 p-3 rounded-lg hover:bg-slate-800"
      >
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </aside>
  );
}

export default Sidebar;