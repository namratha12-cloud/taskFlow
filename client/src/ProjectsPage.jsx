import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Edit3, FolderKanban, Plus, Trash2 } from "lucide-react";
import api from "../services/api";
import Modal from "../components/Modal";

const empty = { name: "", description: "", status: "Planning" };
export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const load = () => api.get("/projects").then(({ data }) => setProjects(data.projects)).catch(() => setError("Could not load projects."));
  useEffect(() => {
    load();
  }, []);
  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      if (editing) await api.put(`/projects/${editing}`, form); else await api.post("/projects", form);
      setOpen(false); setForm(empty); setEditing(null); load();
    } catch (err) { setError(err.response?.data?.message || "Could not save project."); }
  };
  const edit = (project) => { setEditing(project._id); setForm({ name: project.name, description: project.description, status: project.status }); setOpen(true); };
  const remove = async (project) => { if (window.confirm(`Delete "${project.name}" and all of its tasks?`)) { await api.delete(`/projects/${project._id}`); load(); } };
  return (
    <div>
      <div className="mb-7 flex items-end justify-between gap-4"><div><h1 className="page-title">Projects</h1><p className="mt-2 text-slate-500">Organize your work into clear, measurable projects.</p></div><button onClick={() => { setEditing(null); setForm(empty); setOpen(true); }} className="btn-primary"><Plus size={18} />New project</button></div>
      {error && <div className="mb-5 rounded-xl bg-red-50 p-4 text-red-700">{error}</div>}
      {projects.length ? <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{projects.map((project) => {
        const progress = project.taskCount ? Math.round(project.completedTaskCount / project.taskCount * 100) : 0;
        return <div key={project._id} className="card p-6"><div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-indigo-50 text-indigo-600"><FolderKanban /></span><div className="flex gap-1"><button onClick={() => edit(project)} className="rounded-lg p-2 hover:bg-slate-100" aria-label="Edit project"><Edit3 size={17} /></button><button onClick={() => remove(project)} className="rounded-lg p-2 text-red-500 hover:bg-red-50" aria-label="Delete project"><Trash2 size={17} /></button></div></div><h2 className="mt-5 text-xl font-bold">{project.name}</h2><p className="mt-2 line-clamp-2 min-h-12 text-sm text-slate-500">{project.description || "No description yet."}</p><div className="mt-5 flex items-center justify-between text-sm"><span className="rounded-full bg-slate-100 px-3 py-1 font-medium">{project.status}</span><span className="text-slate-500">{project.taskCount} tasks</span></div><div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-indigo-600" style={{ width: `${progress}%` }} /></div><div className="mt-5 flex items-center justify-between"><span className="text-sm font-semibold">{progress}% complete</span><Link to={`/projects/${project._id}`} className="flex items-center gap-1 text-sm font-semibold text-indigo-600">View <ArrowRight size={15} /></Link></div></div>;
      })}</div> : <div className="card p-12 text-center"><FolderKanban className="mx-auto text-slate-300" size={48} /><h2 className="mt-4 text-xl font-bold">No projects yet</h2><p className="mt-2 text-slate-500">Create your first project to start organizing tasks.</p></div>}
      {open && <Modal title={editing ? "Edit project" : "Create project"} onClose={() => setOpen(false)}><form onSubmit={submit} className="space-y-4"><div><label className="label">Project name</label><input className="field" required maxLength={120} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div><div><label className="label">Description</label><textarea className="field" rows="3" maxLength={1000} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div><div><label className="label">Status</label><select className="field" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>{["Planning","In Progress","On Hold","Completed"].map((x) => <option key={x}>{x}</option>)}</select></div><div className="flex justify-end gap-3 pt-2"><button type="button" onClick={() => setOpen(false)} className="btn-secondary">Cancel</button><button className="btn-primary">Save project</button></div></form></Modal>}
    </div>
  );
}
