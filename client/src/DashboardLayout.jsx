import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { CheckSquare, FolderKanban, LayoutDashboard, LogOut, Menu, UserRound, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/projects", label: "Projects", icon: FolderKanban },
  { to: "/tasks", label: "Tasks", icon: CheckSquare },
  { to: "/profile", label: "Profile", icon: UserRound }
];

export default function DashboardLayout() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const leave = () => { logout(); navigate("/"); };
  return (
    <div className="min-h-screen bg-slate-50">
      {open && <button className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" onClick={() => setOpen(false)} aria-label="Close sidebar" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-navy text-white transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-20 items-center justify-between px-6">
          <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-500"><CheckSquare /></div><span className="text-xl font-bold">TaskFlow</span></div>
          <button onClick={() => setOpen(false)} className="lg:hidden"><X /></button>
        </div>
        <nav className="mt-5 space-y-2 px-4">
          {links.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition ${isActive ? "bg-indigo-600 text-white" : "text-slate-300 hover:bg-slate-800"}`}><Icon size={20} />{label}</NavLink>)}
        </nav>
        <div className="mt-auto border-t border-slate-700 p-4">
          <div className="mb-4 flex items-center gap-3 px-2"><div className="grid h-10 w-10 place-items-center rounded-full bg-indigo-500 font-bold">{user?.name?.charAt(0)}</div><div className="min-w-0"><p className="truncate text-sm font-semibold">{user?.name}</p><p className="truncate text-xs text-slate-400">{user?.email}</p></div></div>
          <button onClick={leave} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-slate-300 hover:bg-slate-800"><LogOut size={20} />Logout</button>
        </div>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8">
          <button onClick={() => setOpen(true)} className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"><Menu /></button>
          <p className="hidden text-sm text-slate-500 sm:block">Keep moving. Your work is in good flow.</p>
          <div className="flex items-center gap-3"><span className="hidden text-sm font-semibold sm:block">{user?.name}</span><div className="grid h-10 w-10 place-items-center rounded-full bg-indigo-100 font-bold text-indigo-700">{user?.name?.charAt(0)}</div></div>
        </header>
        <main className="p-4 sm:p-6 lg:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
