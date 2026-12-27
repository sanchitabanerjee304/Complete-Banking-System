import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Wallet } from "lucide-react";
import api from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit phone number");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post(
        "/auth/register",
        form
      );

      setMessage(
        response.data.message || "Registration successful"
      );

      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full p-3 rounded-lg bg-slate-800 text-white outline-none focus:ring-2 focus:ring-emerald-500";

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8">

        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <Wallet className="text-emerald-400" size={32} />

          <h1 className="text-3xl font-bold text-white">
            VaultIQ
          </h1>
        </div>

        <h2 className="text-2xl font-semibold text-white">
          Create an account
        </h2>

        <p className="text-slate-400 mt-2 mb-6">
          Start managing your money smarter.
        </p>

        <form
          onSubmit={handleRegister}
          className="space-y-4"
        >
          {/* Full Name */}
          <input
            type="text"
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
            className={inputStyle}
            required
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
            className={inputStyle}
            required
          />

          {/* Phone Number */}
          <input
            type="tel"
            name="phone"
            placeholder="10-digit phone number"
            value={form.phone}
            onChange={handleChange}
            className={inputStyle}
            maxLength={10}
            pattern="[6-9][0-9]{9}"
            inputMode="numeric"
            required
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className={inputStyle}
            minLength={6}
            required
          />

          {/* Error Message */}
          {error && (
            <p className="text-red-400 text-sm">
              {error}
            </p>
          )}

          {/* Success Message */}
          {message && (
            <p className="text-emerald-400 text-sm">
              {message}
            </p>
          )}

          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold p-3 rounded-lg disabled:opacity-50"
          >
            {loading
              ? "Creating account..."
              : "Register"}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-slate-400 mt-6 text-center">
          Already have an account?{" "}
          <Link
            to="/"
            className="text-emerald-400 hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;