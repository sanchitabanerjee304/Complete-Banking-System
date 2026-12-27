import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import api from "../services/api";

function Withdraw() {
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleWithdraw = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post(
        "/transactions/withdraw",
        {
          amount: Number(amount),
        }
      );

      setMessage(
        response.data.message || "Withdrawal successful"
      );

      setAmount("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Withdrawal failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="flex-1 p-10">
        <h1 className="text-3xl font-bold">
          Withdraw Money
        </h1>

        <p className="text-slate-400 mt-2 mb-8">
          Withdraw money from your account.
        </p>

        <div className="max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-6">
            Enter withdrawal amount
          </h2>

          <form
            onSubmit={handleWithdraw}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm text-slate-400 mb-2">
                Amount (₹)
              </label>

              <input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full p-3 rounded-lg bg-slate-800 text-white outline-none focus:ring-2 focus:ring-emerald-500"
                min="0.01"
                step="0.01"
                required
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm">
                {error}
              </p>
            )}

            {message && (
              <p className="text-emerald-400 text-sm">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold p-3 rounded-lg disabled:opacity-50"
            >
              {loading ? "Processing..." : "Withdraw Money"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default Withdraw;