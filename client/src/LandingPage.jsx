import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, CheckSquare, FolderKanban, Gauge, LayoutDashboard } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-slate-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link to="/" className="flex items-center gap-3 text-xl font-bold text-slate-900"><span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-white"><CheckSquare /></span>TaskFlow</Link>
          <div className="flex gap-3"><Link to="/login" className="btn-secondary">Login</Link><Link to="/register" className="btn-primary">Get started</Link></div>
        </div>
      </header>
      <main>
        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
          <div>
            <span className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">Plan clearly. Deliver confidently.</span>
            <h1 className="mt-6 text-5xl font-extrabold leading-tight tracking-tight text-slate-900 lg:text-6xl">Turn ambitious plans into <span className="text-indigo-600">completed work.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">TaskFlow brings projects, tasks and progress into one focused workspace, so every team member knows what matters next.</p>
            <div className="mt-8 flex flex-wrap gap-4"><Link to="/register" className="btn-primary px-6 py-3">Start for free <ArrowRight size={18} /></Link><Link to="/login" className="btn-secondary px-6 py-3">Sign in</Link></div>
            <div className="mt-8 flex gap-6 text-sm text-slate-500"><span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-indigo-600" />No setup fees</span><span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-indigo-600" />Secure workspace</span></div>
          </div>
          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-indigo-100 blur-3xl" />
            <div className="relative card p-6">
              <div className="mb-6 flex items-center justify-between"><div><p className="text-sm text-slate-500">Weekly overview</p><p className="text-2xl font-bold">Great progress!</p></div><span className="rounded-xl bg-emerald-50 p-3 text-emerald-600"><Gauge /></span></div>
              <div className="grid grid-cols-3 gap-3">{[["Tasks",24],["Done",18],["Projects",5]].map(([label,value]) => <div key={label} className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-500">{label}</p><p className="mt-1 text-2xl font-bold">{value}</p></div>)}</div>
              <div className="mt-6 space-y-3">{["Website redesign","Mobile experience","Launch checklist"].map((task,i) => <div key={task} className="flex items-center gap-3 rounded-xl border p-3"><span className={`h-3 w-3 rounded-full ${i === 0 ? "bg-indigo-500" : "bg-slate-300"}`} /><span className="flex-1 text-sm font-medium">{task}</span><span className="text-xs text-slate-400">{i === 0 ? "Today" : "Upcoming"}</span></div>)}</div>
            </div>
          </div>
        </section>
        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center"><h2 className="text-3xl font-bold">Everything work needs, all in one place</h2><p className="mt-4 text-slate-600">Simple tools that help you focus on execution instead of administration.</p></div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">{[[FolderKanban,"Projects","Structure work into clear, measurable projects."],[CheckSquare,"Tasks","Create, prioritize and complete tasks with confidence."],[LayoutDashboard,"Insights","Understand progress and deadlines at a glance."]].map(([Icon,title,text]) => <div key={title} className="card p-7"><span className="grid h-12 w-12 place-items-center rounded-xl bg-indigo-50 text-indigo-600"><Icon /></span><h3 className="mt-5 text-xl font-bold">{title}</h3><p className="mt-2 leading-relaxed text-slate-600">{text}</p></div>)}</div>
          </div>
        </section>
      </main>
      <footer className="border-t py-8"><div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} TaskFlow. Built for focused teams.</p><p>Secure task and project management</p></div></footer>
    </div>
  );
}
