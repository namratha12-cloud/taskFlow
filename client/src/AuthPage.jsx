import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CheckSquare, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const location = useLocation();
  const registerMode = location.pathname === "/register";
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      registerMode ? await register(form) : await login(form);
      navigate("/dashboard");
    } catch (err) {
      const apiMessage = err.response?.data?.message;
      setError(apiMessage || (err.code === "ERR_NETWORK"
        ? "Cannot reach the TaskFlow server. Start the backend and make sure MongoDB is running."
        : "Unable to continue. Please check your details and try again."));
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden bg-navy p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="flex items-center gap-3 text-xl font-bold"><span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-500"><CheckSquare /></span>TaskFlow</Link>
        <div><h1 className="text-4xl font-bold leading-tight">Your work,<br />clear and in flow.</h1><p className="mt-5 max-w-md text-slate-300">A professional workspace for planning projects, tracking tasks and delivering meaningful work.</p></div>
        <p className="text-sm text-slate-400">Secure. Simple. Built for focus.</p>
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-10 flex items-center gap-3 text-xl font-bold lg:hidden"><span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-white"><CheckSquare /></span>TaskFlow</Link>
          <h2 className="text-3xl font-bold">{registerMode ? "Create your account" : "Welcome back"}</h2>
          <p className="mt-2 text-slate-500">{registerMode ? "Start organizing your work today." : "Sign in to continue to your workspace."}</p>
          {error && <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
          <form onSubmit={submit} className="mt-8 space-y-5">
            {registerMode && <div><label className="label" htmlFor="name">Full name</label><input id="name" className="field" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Alex Morgan" /></div>}
            <div><label className="label" htmlFor="email">Email address</label><input id="email" type="email" className="field" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></div>
            <div><label className="label" htmlFor="password">Password</label><div className="relative"><input id="password" type={show ? "text" : "password"} className="field pr-12" required minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="At least 8 characters" /><button type="button" onClick={() => setShow(!show)} className="absolute inset-y-0 right-0 px-4 text-slate-400" aria-label="Toggle password visibility">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></div>
            <button disabled={busy} className="btn-primary w-full">{busy ? "Please wait..." : registerMode ? "Create account" : "Sign in"}</button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">{registerMode ? "Already have an account?" : "New to TaskFlow?"} <Link to={registerMode ? "/login" : "/register"} className="font-semibold text-indigo-600">{registerMode ? "Sign in" : "Create account"}</Link></p>
        </div>
      </div>
    </div>
  );
}
