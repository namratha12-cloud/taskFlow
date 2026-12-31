import { useState } from "react";
import { ShieldCheck, UserRound } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const [profile, setProfile] = useState({ name: user?.name || "", jobTitle: user?.jobTitle || "", bio: user?.bio || "" });
  const [password, setPassword] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const saveProfile = async (event) => {
    event.preventDefault(); setError(""); setMessage("");
    try { const { data } = await api.put("/users/profile", profile); setUser(data.user); localStorage.setItem("taskflow_user", JSON.stringify(data.user)); setMessage("Profile updated."); }
    catch (err) { setError(err.response?.data?.message || "Could not update profile."); }
  };
  const changePassword = async (event) => {
    event.preventDefault(); setError(""); setMessage("");
    if (password.newPassword !== password.confirmPassword) return setError("New passwords do not match.");
    try { await api.put("/users/change-password", password); setPassword({ currentPassword: "", newPassword: "", confirmPassword: "" }); setMessage("Password changed successfully."); }
    catch (err) { setError(err.response?.data?.message || "Could not change password."); }
  };
  return (
    <div>
      <div className="mb-7"><h1 className="page-title">Profile</h1><p className="mt-2 text-slate-500">Manage your account details and security.</p></div>
      {message && <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-700">{message}</div>}
      {error && <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>}
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="card p-6"><div className="mb-6 flex items-center gap-4"><span className="grid h-14 w-14 place-items-center rounded-full bg-indigo-100 text-indigo-700"><UserRound /></span><div><h2 className="text-xl font-bold">Personal information</h2><p className="text-sm text-slate-500">{user?.email}</p></div></div><form onSubmit={saveProfile} className="space-y-4"><div><label className="label">Name</label><input className="field" required value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} /></div><div><label className="label">Job title</label><input className="field" value={profile.jobTitle} onChange={(e) => setProfile({ ...profile, jobTitle: e.target.value })} /></div><div><label className="label">Bio</label><textarea className="field" rows="4" maxLength={300} value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} /></div><button className="btn-primary">Save changes</button></form></div>
        <div className="card p-6"><div className="mb-6 flex items-center gap-4"><span className="grid h-14 w-14 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><ShieldCheck /></span><div><h2 className="text-xl font-bold">Change password</h2><p className="text-sm text-slate-500">Use a strong password to protect your account.</p></div></div><form onSubmit={changePassword} className="space-y-4"><div><label className="label">Current password</label><input type="password" className="field" required value={password.currentPassword} onChange={(e) => setPassword({ ...password, currentPassword: e.target.value })} /></div><div><label className="label">New password</label><input type="password" className="field" required minLength={8} value={password.newPassword} onChange={(e) => setPassword({ ...password, newPassword: e.target.value })} /></div><div><label className="label">Confirm new password</label><input type="password" className="field" required minLength={8} value={password.confirmPassword} onChange={(e) => setPassword({ ...password, confirmPassword: e.target.value })} /></div><button className="btn-primary">Update password</button></form></div>
      </div>
    </div>
  );
}
