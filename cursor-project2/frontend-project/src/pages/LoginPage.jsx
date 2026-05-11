import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../api/usersApi";

function LoginPage({ onLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [mode, setMode] = useState("login");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (mode === "register") {
        await registerUser(form);
        setMessage("Account created. You can now login.");
      } else {
        await loginUser(form);
        onLogin(true);
        navigate("/employee");
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Request failed");
    }
  };

  return (
    <div className="mx-auto mt-16 max-w-md rounded-lg bg-white p-6 shadow">
      <h2 className="mb-4 text-2xl font-bold text-brand-700">EPMS {mode === "login" ? "Login" : "Register"}</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          className="w-full rounded border p-2 focus:border-brand-600 focus:outline-none"
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          required
        />
        <input
          className="w-full rounded border p-2 focus:border-brand-600 focus:outline-none"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button className="w-full rounded bg-brand-700 py-2 text-white hover:bg-brand-600" type="submit">
          {mode === "login" ? "Login" : "Create Account"}
        </button>
      </form>
      {message && <p className="mt-3 text-sm text-slate-600">{message}</p>}
      <button
        className="mt-3 text-sm text-brand-700 underline"
        onClick={() => setMode(mode === "login" ? "register" : "login")}
        type="button"
      >
        {mode === "login" ? "Create new account" : "Back to login"}
      </button>
    </div>
  );
}

export default LoginPage;
