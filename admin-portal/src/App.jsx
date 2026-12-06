import React, { useState } from "react";
import { useConvexAuth, useQuery, useMutation } from "convex/react";
import { useAuthActions } from "@convex-dev/auth/react";
import { api } from "../../convex/_generated/api";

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
function Inbox() {
  const rows = useQuery(api.requests.inbox);
  const change = useMutation(api.requests.change);
  const [search, setSearch] = useState(""),
    [filter, setFilter] = useState("All"),
    [id, select] = useState(null),
    [feedback, setFeedback] = useState(""),
    [busy, setBusy] = useState(false);
  const filtered = rows?.filter(
    (r) =>
      (filter === "All" || filter === r.status) &&
      [r.name, r.topic, r.email, r._id].some((v) =>
        v.toLowerCase().includes(search.trim().toLowerCase()),
      ),
  );
  const record = rows?.find((r) => r._id === id);
  async function update(e) {
    e.preventDefault();
    const status = new FormData(e.currentTarget).get("status");
    setBusy(true);
    setFeedback("Saving…");
    try {
      await change({ id: record._id, status });
      setFeedback("Status saved.");
    } catch {
      setFeedback("Could not save. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <h1>Consultation requests</h1>
      <div className="filters">
        <label>
          Search requests
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Name, email, topic or reference"
          />
        </label>
        <label>
          Filter by status
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            {["All", ...states].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="inbox">
        <section aria-label="Requests">
          {!rows ? (
            <p>Loading requests…</p>
          ) : filtered.length === 0 ? (
            <p>No matching requests.</p>
          ) : (
            filtered.map((r) => (
              <button
                key={r._id}
                className="record"
                aria-pressed={r._id === id}
                onClick={() => {
                  select(r._id);
                  setFeedback("");
                }}
              >
                <strong>{r.name}</strong>
                <span>{r.topic}</span>
                <small>
                  {new Date(r._creationTime).toLocaleDateString()} · {r.status}
                </small>
              </button>
            ))
          )}
        </section>
        {record ? (
          <section className="detail">
            <h2>{record.name}</h2>
            <p>
              {record.topic}
              <br />
              {record.preferredContact && (
                <>
                  <strong>Preferred contact</strong> ·{" "}
                  {
                    { email: "Email", text: "Text", phone: "Phone call" }[
                      record.preferredContact
                    ]
                  }
                  <br />
                </>
              )}
              {record.email && (
                <a href={"mailto:" + record.email}>{record.email}</a>
              )}
              {record.phone && (
                <>
                  <br />
                  {record.phone}
                </>
              )}
            </p>
            {record.summary && (
              <section aria-label="Client narrative">
                <h3>Client narrative</h3>
                <p className="narrative-text">{record.summary}</p>
              </section>
            )}
            <p>
              Reference
              <br />
              <code>{record._id}</code>
            </p>
            <form onSubmit={update}>
              <label>
                Status
                <select
                  key={record._id + record.status}
                  name="status"
                  aria-label="Status"
                  defaultValue={record.status}
                >
                  {states.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <button className="button" disabled={busy}>
                Save status
              </button>
              <output aria-live="polite">{feedback}</output>
            </form>
          </section>
        ) : (
          <p>Select a request to see its details.</p>
        )}
      </div>
    </>
  );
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
          <button className="outline" onClick={() => signOut()}>
            Sign out
          </button>
        )}
      </header>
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
