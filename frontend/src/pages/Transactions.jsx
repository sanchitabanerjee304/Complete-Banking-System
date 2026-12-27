import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import api from "../services/api";

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await api.get(
          "/transactions/history"
        );

        setTransactions(
          response.data.transactions || []
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to fetch transactions"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="flex-1 p-10">
        <h1 className="text-3xl font-bold">
          Transaction History
        </h1>

        <p className="text-slate-400 mt-2 mb-8">
          View your banking transactions.
        </p>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          {loading && (
            <p className="text-slate-400">
              Loading transactions...
            </p>
          )}

          {error && (
            <p className="text-red-400">{error}</p>
          )}

          {!loading && !error &&
            transactions.length === 0 && (
              <p className="text-slate-400">
                No transactions found.
              </p>
            )}

          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div
                key={transaction._id}
                className="flex items-center justify-between gap-4 bg-slate-800 p-4 rounded-lg"
              >
                <div>
                  <p className="font-semibold capitalize">
                    {transaction.type}
                  </p>

                  <p className="text-sm text-slate-400">
                    {transaction.createdAt
                      ? new Date(
                          transaction.createdAt
                        ).toLocaleString("en-IN")
                      : ""}
                  </p>
                </div>

                <p className="font-semibold text-emerald-400">
                  ₹{Number(transaction.amount).toLocaleString(
                    "en-IN"
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Transactions;