import { useEffect, useState } from "react";
import { CalendarDays, Edit3, Plus, Search, Trash2 } from "lucide-react";
import api from "../services/api";
import Modal from "../components/Modal";

const empty = { title: "", description: "", priority: "Medium", status: "To Do", startDate: "", dueDate: "", projectId: "" };
export default function TasksPage({ projectId = "" }) {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [sort, setSort] = useState("dueDate");
  const [error, setError] = useState("");
  const load = async () => {
    try {
      const params = { sort };
      if (status) params.status = status;
      if (priority) params.priority = priority;
      if (projectId) params.projectId = projectId;
      const [{ data: taskData }, { data: projectData }] = await Promise.all([api.get("/tasks", { params }), api.get("/projects")]);
      setTasks(taskData.tasks); setProjects(projectData.projects);
    } catch { setError("Could not load tasks."); }
  };
  useEffect(() => { load(); }, [status, priority, sort, projectId]);
  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const payload = { ...form, projectId: form.projectId || null };
      if (editing) await api.put(`/tasks/${editing}`, payload); else await api.post("/tasks", payload);
      setOpen(false); setForm(empty); setEditing(null); load();
    } catch (err) { setError(err.response?.data?.message || "Could not save task."); }
  };
  const edit = (task) => {
    setEditing(task._id);
    setForm({ title: task.title, description: task.description || "", priority: task.priority, status: task.status, startDate: task.startDate?.slice(0,10) || "", dueDate: task.dueDate?.slice(0,10) || "", projectId: task.projectId?._id || task.projectId || "" });
    setOpen(true);
  };
  const remove = async (task) => { if (window.confirm(`Delete "${task.title}"?`)) { await api.delete(`/tasks/${task._id}`); load(); } };
  const visible = tasks.filter((task) => task.title.toLowerCase().includes(search.toLowerCase()));
  return (
    <div>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><h1 className="page-title">{projectId ? "Project tasks" : "Tasks"}</h1><p className="mt-2 text-slate-500">Search, organize and keep every task moving.</p></div><button onClick={() => { setEditing(null); setForm({ ...empty, projectId }); setOpen(true); }} className="btn-primary"><Plus size={18} />New task</button></div>
      {error && <div className="mb-5 rounded-xl bg-red-50 p-4 text-red-700">{error}</div>}
      <div className="card mb-5 grid gap-3 p-4 md:grid-cols-4">
        <label className="relative md:col-span-2"><Search size={18} className="absolute left-3 top-3 text-slate-400" /><input className="field pl-10" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tasks..." /></label>
        <select className="field" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option>{["To Do","In Progress","Completed"].map((x) => <option key={x}>{x}</option>)}</select>
        <select className="field" value={priority} onChange={(e) => setPriority(e.target.value)}><option value="">All priorities</option>{["High","Medium","Low"].map((x) => <option key={x}>{x}</option>)}</select>
        <select className="field md:col-start-4" value={sort} onChange={(e) => setSort(e.target.value)}><option value="dueDate">Sort by due date</option><option value="createdAt">Sort by creation date</option></select>
      </div>
      <div className="card overflow-hidden">
        {visible.length ? <div className="divide-y">{visible.map((task) => <div key={task._id} className="p-5 transition hover:bg-slate-50 sm:flex sm:items-center sm:gap-5"><span className={`mb-3 block h-3 w-3 shrink-0 rounded-full sm:mb-0 ${task.status === "Completed" ? "bg-emerald-500" : task.status === "In Progress" ? "bg-amber-500" : "bg-slate-300"}`} /><div className="min-w-0 flex-1"><h3 className="font-semibold">{task.title}</h3><p className="mt-1 truncate text-sm text-slate-500">{task.description || "No description"}</p><div className="mt-2 flex flex-wrap gap-2 text-xs"><span className="rounded-full bg-slate-100 px-2 py-1">{task.projectId?.name || "Personal"}</span><span className={`rounded-full px-2 py-1 ${task.priority === "High" ? "bg-red-50 text-red-700" : task.priority === "Medium" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}>{task.priority}</span><span className="rounded-full bg-indigo-50 px-2 py-1 text-indigo-700">{task.status}</span></div></div><div className="mt-4 flex items-center gap-4 sm:mt-0"><span className="flex items-center gap-1 text-xs text-slate-500"><CalendarDays size={15} />{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No due date"}</span><button onClick={() => edit(task)} className="rounded-lg p-2 hover:bg-slate-100" aria-label="Edit task"><Edit3 size={17} /></button><button onClick={() => remove(task)} className="rounded-lg p-2 text-red-500 hover:bg-red-50" aria-label="Delete task"><Trash2 size={17} /></button></div></div>)}</div> : <div className="p-12 text-center text-slate-500">No tasks match your filters.</div>}
      </div>
      {open && <Modal title={editing ? "Edit task" : "Create task"} onClose={() => setOpen(false)}><form onSubmit={submit} className="space-y-4"><div><label className="label">Title</label><input className="field" required maxLength={160} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div><div><label className="label">Description</label><textarea className="field" rows="3" maxLength={2000} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div><div className="grid grid-cols-2 gap-4"><div><label className="label">Priority</label><select className="field" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>{["High","Medium","Low"].map((x) => <option key={x}>{x}</option>)}</select></div><div><label className="label">Status</label><select className="field" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>{["To Do","In Progress","Completed"].map((x) => <option key={x}>{x}</option>)}</select></div></div><div><label className="label">Project</label><select className="field" value={form.projectId} onChange={(e) => setForm({ ...form, projectId: e.target.value })}><option value="">Personal task</option>{projects.map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}</select></div><div className="grid grid-cols-2 gap-4"><div><label className="label">Start date</label><input type="date" className="field" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} /></div><div><label className="label">Due date</label><input type="date" className="field" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} /></div></div><div className="flex justify-end gap-3 pt-2"><button type="button" onClick={() => setOpen(false)} className="btn-secondary">Cancel</button><button className="btn-primary">Save task</button></div></form></Modal>}
    </div>
  );
}
