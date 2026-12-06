import React, { useState } from "react";
import { useConvexAuth, useQuery, useMutation } from "convex/react";
import { useAuthActions } from "@convex-dev/auth/react";
import { api } from "../../convex/_generated/api";

import StatusSelect from "./StatusSelect";

function SignIn() {
  const { signIn } = useAuthActions();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setMessage("Signing in…");
    try {
      await signIn("password", { ...values, flow: "signIn" });
    } catch {
      setMessage("Sign-in failed. Check your staff email and password.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="signin">
      <h1>Staff sign-in</h1>
      <p>Sign in to manage consultation requests.</p>
      <form onSubmit={submit}>
        <label>
          Staff email
          <input type="email" name="email" autoComplete="username" required />
        </label>
        <label>
          Password
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            required
          />
        </label>
        <button className="button" disabled={busy}>
          Sign in
        </button>
        <output aria-live="polite">{message}</output>
      </form>
    </section>
  );
}
const states = ["New", "Contacted", "Closed"];
const contactMethods = { email: ["Email", "mailto:"], text: ["Text", "sms:"], phone: ["Phone call", "tel:"] };

function ConsultationDetail({ record, back }) {
  const change = useMutation(api.requests.change);
  const [status, setStatus] = useState(record.status);
  const [feedback, setFeedback] = useState("");
  const [saving, setSaving] = useState(false);
  const method = contactMethods[record.preferredContact];
  const address = record.preferredContact === "email" ? record.email : record.phone;
  async function save(event) {
    event.preventDefault();
    setSaving(true);
    setFeedback("");
    try {
      await change({ id: record._id, status });
      setFeedback("Status saved.");
    } catch {
      setFeedback("Could not save. Please try again.");
    } finally {
      setSaving(false);
    }
  }
  return <section className="detail">
    <button className="ghost back-list" onClick={back}>Back to consultations</button>
    <h2>{record.name}</h2>
    <p className="topic-name">{record.topic}</p>
    <h3>Client narrative</h3>
    <p className="narrative-text">{record.summary || "No narrative provided."}</p>
    <h3>Contact information</h3>
    <dl>
      <dt>Preferred contact</dt><dd>{method?.[0] || "Unspecified"}</dd>
      <dt>Email</dt><dd>{record.email ? <a href={"mailto:" + record.email}>{record.email}</a> : "Not provided"}</dd>
      <dt>Phone</dt><dd>{record.phone ? <a href={"tel:" + record.phone}>{record.phone}</a> : "Not provided"}</dd>
      <dt>Received</dt><dd>{new Date(record._creationTime).toLocaleString()}</dd>
      <dt>Reference</dt><dd>{record._id}</dd>
    </dl>
    {method && address && <a className="ghost contact-action" href={method[1] + address}>{({email:"Email client",text:"Text client",phone:"Call client"})[record.preferredContact]}</a>}
    <form className="status-form" onSubmit={save}>
      <StatusSelect label="Consultation status" value={status} onChange={value => { setStatus(value); setFeedback(""); }} options={states}/>
      <button className="button" disabled={saving || status === record.status}>{saving ? "Saving…" : "Save status"}</button>
      <output aria-live="polite">{feedback}</output>
    </form>
  </section>;
}
function Inbox() {
  const rows = useQuery(api.requests.inbox);
  const [search,setSearch] = useState("");
  const [filter,setFilter] = useState("All statuses");
  const [id,select] = useState(null);
  const needle = search.trim().toLowerCase();
  const filtered = rows?.filter(r => (filter === "All statuses" || filter === r.status) &&
    [r.name,r.email,r.phone,r.topic,r._id].some(value => value?.toLowerCase().includes(needle)));
  const record = filtered?.find(r => r._id === id);
  return <section id="consultations">
    <h1>Consultations</h1>
    <div className="filters">
      <label>Search consultations<input type="search" value={search} placeholder="Name, email, phone, topic or reference" onChange={e=>setSearch(e.target.value)}/></label>
      <StatusSelect label="Filter by status" options={["All statuses",...states]} value={filter} onChange={setFilter}/>
    </div>
    <div className="inbox" data-detail={Boolean(record)}>
      <section className="queue" aria-label="Consultation list">
        <h2>Consultation requests {filtered && <span>{filtered.length}</span>}</h2>
        {!filtered ? <p>Loading consultations…</p> : !filtered.length ? <p>No consultations found.</p> : filtered.map(r =>
          <button className="record" key={r._id} aria-pressed={r._id === id} onClick={()=>select(r._id)}>
            <strong>{r.name}</strong><span className="status-pill">{r.status}</span><span>{r.topic}</span><small>{new Date(r._creationTime).toLocaleDateString()}</small>
          </button>)}
      </section>
      {record ? <ConsultationDetail key={record._id} record={record} back={()=>select(null)}/> :
        <div className="empty-detail">Select a consultation to read the client’s story and contact details.</div>}
    </div>
  </section>;
}
class InboxBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <p role="alert">
        The inbox could not be loaded. Reload the page or sign in again.
      </p>
    ) : (
      this.props.children
    );
  }
}
export default function App() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const { signOut } = useAuthActions();
  return (
    <>
      <header className="portal-head">
        <a href="../">
          <img src="../assets/logo.png" alt="Ollennu & Associates" />
        </a>
        {isAuthenticated && (
          <button className="ghost signout" onClick={() => signOut()}>
            Sign out
          </button>
        )}
      </header>
      {isAuthenticated && <nav className="portal-nav" aria-label="Staff navigation"><a href="#consultations" aria-current="page">Consultations</a></nav>}
      <main className="portal-main">
        {isLoading ? (
          <p>Loading staff portal…</p>
        ) : isAuthenticated ? (
          <InboxBoundary>
            <Inbox />
          </InboxBoundary>
        ) : (
          <SignIn />
        )}
      </main>
    </>
  );
}
