import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, CheckCircle2, CheckSquare, Clock3, FolderKanban, ListTodo, TrendingUp } from "lucide-react";
import api from "../services/api";
import StatCard from "../components/StatCard";

export default function DashboardPage() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([api.get("/projects"), api.get("/tasks")]).then(([p, t]) => { setProjects(p.data.projects); setTasks(t.data.tasks); }).catch(() => setError("Could not load dashboard data."));
  }, []);
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const pending = tasks.filter((t) => t.status === "To Do").length;
  const active = tasks.filter((t) => t.status === "In Progress").length;
  const overdue = tasks.filter((t) => t.dueDate && t.status !== "Completed" && new Date(t.dueDate) < new Date()).length;
  const percent = tasks.length ? Math.round(completed / tasks.length * 100) : 0;
  const upcoming = tasks.filter((t) => t.dueDate && t.status !== "Completed").sort((a,b) => new Date(a.dueDate)-new Date(b.dueDate)).slice(0,5);
  const recent = [...tasks].sort((a,b) => new Date(b.createdAt)-new Date(a.createdAt)).slice(0,5);
  return (
    <div>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-medium text-indigo-600">Workspace overview</p><h1 className="page-title mt-1">Dashboard</h1><p className="mt-2 text-slate-500">Here is what is happening across your work.</p></div><Link to="/tasks" className="btn-primary">View all tasks</Link></div>
      {error && <div className="mb-6 rounded-xl bg-red-50 p-4 text-red-700">{error}</div>}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total projects" value={projects.length} icon={FolderKanban} /><StatCard label="Total tasks" value={tasks.length} icon={ListTodo} /><StatCard label="In progress" value={active} icon={Clock3} tone="amber" /><StatCard label="Completed" value={completed} icon={CheckCircle2} tone="emerald" />
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        <StatCard label="Pending" value={pending} icon={CheckSquare} tone="slate" /><StatCard label="Overdue" value={overdue} icon={AlertCircle} tone="red" /><StatCard label="Completion" value={`${percent}%`} icon={TrendingUp} tone="indigo" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="card p-6 xl:col-span-2"><div className="flex items-center justify-between"><h2 className="text-lg font-bold">Task progress</h2><span className="text-sm font-semibold text-indigo-600">{percent}% complete</span></div><div className="mt-6 h-4 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-indigo-600 transition-all" style={{ width: `${percent}%` }} /></div><div className="mt-5 grid grid-cols-3 gap-4 text-center"><div><p className="text-xl font-bold">{pending}</p><p className="text-xs text-slate-500">To do</p></div><div><p className="text-xl font-bold">{active}</p><p className="text-xs text-slate-500">In progress</p></div><div><p className="text-xl font-bold">{completed}</p><p className="text-xs text-slate-500">Completed</p></div></div></div>
        <div className="card p-6"><h2 className="text-lg font-bold">Upcoming deadlines</h2><div className="mt-4 space-y-4">{upcoming.length ? upcoming.map((task) => <div key={task._id} className="flex gap-3"><span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-indigo-500" /><div className="min-w-0"><p className="truncate text-sm font-semibold">{task.title}</p><p className="text-xs text-slate-500">{new Date(task.dueDate).toLocaleDateString()}</p></div></div>) : <p className="text-sm text-slate-500">No upcoming deadlines.</p>}</div></div>
      </div>
      <div className="card mt-6 overflow-hidden"><div className="border-b p-6"><h2 className="text-lg font-bold">Recent tasks</h2></div>{recent.length ? <div className="divide-y">{recent.map((task) => <div key={task._id} className="flex items-center gap-4 px-6 py-4"><span className={`h-3 w-3 rounded-full ${task.status === "Completed" ? "bg-emerald-500" : task.status === "In Progress" ? "bg-amber-500" : "bg-slate-300"}`} /><div className="min-w-0 flex-1"><p className="truncate font-semibold">{task.title}</p><p className="text-xs text-slate-500">{task.projectId?.name || "Personal task"}</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium">{task.status}</span></div>)}</div> : <p className="p-6 text-sm text-slate-500">No tasks yet.</p>}</div>
    </div>
  );
}
