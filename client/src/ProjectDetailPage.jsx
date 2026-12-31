import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import TasksPage from "./TasksPage";

export default function ProjectDetailPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  useEffect(() => { api.get(`/projects/${id}`).then(({ data }) => setProject(data.project)); }, [id]);
  if (!project) return <div className="py-20 text-center text-slate-500">Loading project...</div>;
  return <div><div className="card mb-7 p-6"><p className="text-sm font-semibold text-indigo-600">{project.status}</p><h1 className="page-title mt-1">{project.name}</h1><p className="mt-2 text-slate-500">{project.description || "No description provided."}</p></div><TasksPage projectId={id} /></div>;
}
