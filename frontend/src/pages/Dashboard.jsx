import {
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  Send,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar.jsx";
import api from "../services/api";

function Dashboard() {
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [createError, setCreateError] = useState("");

  const fetchAccount = async () => {
    try {
      setError("");

      const res = await api.get("/accounts");

      console.log("Account response:", res.data);

      setAccount(res.data.account);
    } catch (err) {
      console.log(
        "Account error:",
        err.response?.data
      );

      setError(
        err.response?.data?.message ||
          "Failed to fetch account"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccount();
  }, []);

  const handleCreateAccount = async () => {
    try {
      setCreating(true);
      setCreateError("");

      const res = await api.post("/accounts", {
        accountType: "SAVINGS",
      });

      console.log("Account created:", res.data);

      await fetchAccount();
    } catch (err) {
      console.log(
        "Account creation error:",
        JSON.stringify(err.response?.data, null, 2)
      );

      setCreateError(
        err.response?.data?.message ||
          "Failed to create account"
      );
    } finally {
      setCreating(false);
    }
  };

  const actions = [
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
  ];

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="flex-1 p-10">
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="text-slate-400 mt-2">
          Welcome to VaultIQ.
        </p>

        {/* Account balance */}
        <div className="mt-8 p-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-cyan-700 max-w-xl">
          <Wallet size={32} />

          <p className="mt-6 text-emerald-100">
            Available Balance
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {loading
              ? "Loading..."
              : account?.balance == null
              ? "Unavailable"
              : `₹${Number(account.balance).toLocaleString(
                  "en-IN",
                  {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  }
                )}`}
          </h2>

          <p className="mt-6 text-sm">
            VaultIQ Savings Account
          </p>

          {account?.accountNumber && (
            <p className="mt-2 text-sm">
              Account No: {account.accountNumber}
            </p>
          )}

          {error && (
            <p className="mt-2 text-sm text-red-200">
              {error}
            </p>
          )}

          {createError && (
            <p className="mt-2 text-sm text-red-200">
              {createError}
            </p>
          )}

          {!loading &&
            !account &&
            error === "Account not found" && (
              <button
                type="button"
                onClick={handleCreateAccount}
                disabled={creating}
                className="mt-4 bg-white text-emerald-700 font-semibold px-5 py-2 rounded-lg hover:bg-emerald-100 transition disabled:opacity-50"
              >
                {creating
                  ? "Creating..."
                  : "Create Account"}
              </button>
            )}
        </div>

        {/* Quick actions */}
        <h2 className="text-xl font-semibold mt-10 mb-4">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {actions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.name}
                to={action.path}
                className="bg-slate-900 border border-slate-800 p-6 rounded-xl hover:border-emerald-500 transition"
              >
                <Icon
                  size={30}
                  className="text-emerald-400 mb-4"
                />

                <h3 className="font-semibold">
                  {action.name}
                </h3>
              </Link>
            );
          })}
        </div>

        {/* Recent transactions */}
        <h2 className="text-xl font-semibold mt-10">
          Recent Transactions
        </h2>

        <div className="mt-4 bg-slate-900 p-6 rounded-xl text-slate-400">
          No transactions to display.
        </div>
      </main>
    </div>
  );
}

export default Dashboard;