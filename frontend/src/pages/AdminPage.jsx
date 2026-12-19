import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { TitliButton } from "@/components/titli/TitliButton";
import { ButterflyLoader } from "@/components/titli/ButterflyLoader";
import { formatApiErrorDetail } from "@/auth/AuthContext";

// Keep admin credentials and request headers separate from coordinator sessions.
export const adminAPI = axios.create({ baseURL: `${process.env.REACT_APP_BACKEND_URL}/api/admin` });
const TOKEN_KEY = "titli_admin_token";
const emptyList = { items: [], total: 0, page_size: 25 };

export default function AdminPage() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [admin, setAdmin] = useState(null);
  const [email, setEmail] = useState("admin@titli.demo");
  const [password, setPassword] = useState("");
  const [schools, setSchools] = useState(emptyList);
  const [campaigns, setCampaigns] = useState(emptyList);
  const [schoolPage, setSchoolPage] = useState(1);
  const [campaignPage, setCampaignPage] = useState(1);
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const signOut = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setAdmin(null);
    setSchools(emptyList);
    setCampaigns(emptyList);
    setSchoolPage(1);
    setCampaignPage(1);
    setNotice("");
  };

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    const config = { headers: { Authorization: `Bearer ${token}` } };
    setLoading(true);
    setError("");
    Promise.all([
      adminAPI.get("/me", config),
      adminAPI.get(`/schools?page=${schoolPage}`, config),
      adminAPI.get(`/campaigns?page=${campaignPage}`, config),
    ]).then(([identity, schoolList, campaignList]) => {
      if (cancelled) return;
      setAdmin(identity.data);
      setSchools(schoolList.data);
      setCampaigns(campaignList.data);
    }).catch((err) => {
      if (cancelled) return;
      setError(formatApiErrorDetail(err.response?.data?.detail || "Could not load admin dashboard. Please try again."));
      if ([401, 403].includes(err.response?.status)) signOut();
    }).finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [token, schoolPage, campaignPage, revision]);

  const login = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { data } = await adminAPI.post("/login", { email, password });
      localStorage.setItem(TOKEN_KEY, data.access_token);
      setPassword("");
      setToken(data.access_token);
    } catch (err) {
      setError(formatApiErrorDetail(err.response?.data?.detail || "Could not sign in. Check your connection and try again."));
    } finally {
      setLoading(false);
    }
  };

  const changeStatus = async (kind, id, status) => {
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await adminAPI.patch(`/${kind}/${encodeURIComponent(id)}`, { status }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotice("Status updated.");
      setRevision((value) => value + 1);
    } catch (err) {
      setError(formatApiErrorDetail(err.response?.data?.detail || "Could not update status. Please try again."));
      if ([401, 403].includes(err.response?.status)) signOut();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FEF1F8] text-[#111]">
      <header className="border-b border-black/10 bg-white/70">
        <div className="titli-container flex flex-wrap items-center justify-between gap-4 py-5">
          <Link to="/" className="font-extrabold text-[#C63F78]">Titli Foundation</Link>
          <div className="flex items-center gap-4">
            <span className="text-sm">Demo admin</span>
            {token && <TitliButton variant="ghost" size="sm" onClick={signOut}>Sign out</TitliButton>}
          </div>
        </div>
      </header>
      <main className="titli-container py-10">
        {error && <p role="alert" className="mb-6 rounded-2xl border border-red-200 bg-white p-4 text-red-700">{error}</p>}
        {notice && <p role="status" className="mb-6 text-[#A93265]">{notice}</p>}
        {!token ? (
          <section className="mx-auto max-w-md rounded-[28px] bg-white p-8 shadow-soft">
            <h1 className="text-3xl font-extrabold">Admin sign in</h1>
            <p className="mt-3 text-sm text-black/60">Manage schools and student campaigns across Titli.</p>
            <form onSubmit={login} className="mt-6 space-y-5">
              <label className="block text-sm font-semibold">Email
                <input required type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-xl border p-3" />
              </label>
              <label className="block text-sm font-semibold">Password
                <input required type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-xl border p-3" />
              </label>
              <TitliButton type="submit" disabled={loading} className="w-full justify-center">{loading ? "Signing in…" : "Sign in as admin"}</TitliButton>
            </form>
            <Link to="/login" className="mt-6 inline-block text-sm text-[#A93265] underline">School coordinator sign in</Link>
          </section>
        ) : !admin ? (
          <div className="flex flex-col items-center gap-4 py-16">
            {loading ? <ButterflyLoader size={48} label="Loading admin dashboard" /> : <TitliButton onClick={() => setRevision((value) => value + 1)}>Try again</TitliButton>}
          </div>
        ) : (
          <>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div><h1 className="text-4xl font-extrabold">Admin dashboard</h1><p className="mt-2 text-sm text-black/60">{admin.email} · Changes are saved to the connected database.</p></div>
              <TitliButton variant="ghost" disabled={loading || saving} onClick={() => setRevision((value) => value + 1)}>{loading ? "Refreshing…" : "Refresh"}</TitliButton>
            </div>
            <div className="mb-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white p-6"><p className="text-sm text-black/60">All schools</p><p className="text-4xl font-extrabold">{schools.total}</p></div>
              <div className="rounded-2xl bg-white p-6"><p className="text-sm text-black/60">All campaigns</p><p className="text-4xl font-extrabold">{campaigns.total}</p></div>
            </div>
            <RecordTable title="Schools" headers={["School", "Coordinator", "City", "Status"]} list={schools} page={schoolPage} onPage={setSchoolPage} disabled={loading || saving}>
              {schools.items.map((school) => <tr key={school.id}>
                <Cell>{school.school_name}</Cell><Cell>{school.coordinator_name}<br /><span className="text-black/60">{school.coordinator_email}</span></Cell><Cell>{school.city}</Cell>
                <Cell><StatusSelect label={`Status for ${school.school_name}`} value={school.status || "pending"} options={["pending", "approved", "suspended"]} disabled={loading || saving} onChange={(status) => changeStatus("schools", school.id, status)} /></Cell>
              </tr>)}
            </RecordTable>
            <p className="mb-8 mt-3 text-sm text-black/60">Suspending a school blocks coordinator sign in and dashboard access. Pending schools retain access.</p>
            <RecordTable title="Campaigns" headers={["Student", "School", "Target", "Raised", "Status"]} list={campaigns} page={campaignPage} onPage={setCampaignPage} disabled={loading || saving}>
              {campaigns.items.map((campaign) => <tr key={campaign.id}>
                <Cell>{campaign.student_name}<br /><span className="text-black/60">{campaign.email}</span></Cell><Cell>{campaign.school}</Cell>
                <Cell>₹{Number(campaign.target_amount || 0).toLocaleString("en-IN")}</Cell><Cell>₹{Number(campaign.raised_amount || 0).toLocaleString("en-IN")}</Cell>
                <Cell><StatusSelect label={`Status for ${campaign.student_name}'s campaign`} value={campaign.status || "active"} options={["active", "paused", "completed"]} disabled={loading || saving} onChange={(status) => changeStatus("campaigns", campaign.id, status)} /></Cell>
              </tr>)}
            </RecordTable>
            <p className="mt-3 text-sm text-black/60">Campaign status tracks fundraising activity in school dashboards. Donations are collected separately.</p>
          </>
        )}
      </main>
    </div>
  );
}

function Cell({ children }) {
  return <td className="border-t border-black/5 px-5 py-4">{children}</td>;
}

function StatusSelect({ label, value, options, disabled, onChange }) {
  return <select aria-label={label} value={value} disabled={disabled} onChange={(event) => onChange(event.target.value)} className="rounded-lg border border-[#FFC5DE] bg-white p-2 capitalize disabled:opacity-50">
    {!options.includes(value) && <option value={value}>{value}</option>}
    {options.map((status) => <option key={status} value={status}>{status}</option>)}
  </select>;
}

function RecordTable({ title, headers, list, page, onPage, disabled, children }) {
  const pages = Math.max(1, Math.ceil(list.total / list.page_size));
  return <section className="overflow-hidden rounded-[24px] bg-white shadow-soft" aria-label={title} aria-busy={disabled}>
    <h2 className="p-6 text-2xl font-bold">{title}</h2>
    <div className="overflow-x-auto"><table className="w-full text-left text-sm">
      <thead className="bg-[#FEF1F8]"><tr>{headers.map((header) => <th key={header} className="px-5 py-3">{header}</th>)}</tr></thead>
      <tbody>{list.items.length ? children : <tr><Cell><span>No {title.toLowerCase()} found.</span></Cell></tr>}</tbody>
    </table></div>
    <div className="flex items-center justify-between gap-4 border-t p-4 text-sm">
      <button type="button" disabled={disabled || page <= 1} onClick={() => onPage(page - 1)} className="rounded-lg border px-4 py-2 disabled:opacity-40">Previous</button>
      <span>Page {page} of {pages} · {list.total} total</span>
      <button type="button" disabled={disabled || page >= pages} onClick={() => onPage(page + 1)} className="rounded-lg border px-4 py-2 disabled:opacity-40">Next</button>
    </div>
  </section>;
}
