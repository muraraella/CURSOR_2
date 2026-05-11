import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const { data } = await api.post(endpoint, form);
      onLogin(data.username);
      navigate("/spare-part");
    } catch (error) {
      setMessage(error.response?.data?.message || "Authentication failed");
    }
  };

  return (
    <div className="mx-auto mt-12 max-w-md rounded-lg bg-white p-6 shadow">
      <h2 className="mb-4 text-xl font-semibold text-blue-800">
        {mode === "login" ? "Login" : "Create Account"}
      </h2>
      <form onSubmit={submit} className="space-y-4">
        <input
          name="username"
          value={form.username}
          onChange={onChange}
          className="w-full rounded border p-2"
          placeholder="Username"
          required
        />
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={onChange}
          className="w-full rounded border p-2"
          placeholder="Password (min 8 chars)"
          required
          minLength={8}
        />
        <button
          type="submit"
          className="w-full rounded bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800"
        >
          {mode === "login" ? "Login" : "Register"}
        </button>
      </form>
      {message ? <p className="mt-3 text-sm text-red-600">{message}</p> : null}
      <button
        type="button"
        onClick={() => setMode((m) => (m === "login" ? "register" : "login"))}
        className="mt-4 text-sm text-blue-700 underline"
      >
        {mode === "login" ? "Need an account? Register" : "Have an account? Login"}
      </button>
    </div>
  );
}

export default LoginPage;
