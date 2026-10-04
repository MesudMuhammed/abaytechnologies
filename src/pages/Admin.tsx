import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

type Tab = "contact_submissions" | "project_requests" | "job_applications";
const TABS: { key: Tab; label: string }[] = [
  { key: "project_requests", label: "Project requests" },
  { key: "contact_submissions", label: "Contact messages" },
  { key: "job_applications", label: "Job applications" },
];

const fmt = (d: string) => new Date(d).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });

const Field = ({ label, value }: { label: string; value?: string | null }) =>
  value ? (
    <div>
      <span className="text-xs uppercase tracking-wider text-foreground/50">{label}</span>
      <p className="text-sm whitespace-pre-wrap break-words">{value}</p>
    </div>
  ) : null;

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"in" | "up">("in");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } =
      mode === "in"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/admin` } });
    setLoading(false);
    if (error) return toast.error(error.message);
    if (mode === "up") toast.success("Check your email to confirm your account, then sign in.");
  };

  return (
    <form onSubmit={submit} className="max-w-sm mx-auto bg-card rounded-2xl p-8 space-y-4">
      <h1 className="font-heading text-2xl font-bold">Admin {mode === "in" ? "sign in" : "account setup"}</h1>
      <input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm" />
      <input type="password" required minLength={8} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm" />
      <Button type="submit" disabled={loading} className="w-full">{loading ? "Please wait..." : mode === "in" ? "Sign in" : "Create account"}</Button>
      <button type="button" onClick={() => setMode(mode === "in" ? "up" : "in")} className="text-sm text-foreground/60 underline w-full">
        {mode === "in" ? "First time? Create the admin account" : "Already have an account? Sign in"}
      </button>
    </form>
  );
};

const Admin = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [tab, setTab] = useState<Tab>("project_requests");
  const [rows, setRows] = useState<Record<string, any>[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) { setIsAdmin(null); return; }
    supabase.from("user_roles").select("role").eq("user_id", session.user.id).eq("role", "admin").maybeSingle()
      .then(({ data }) => setIsAdmin(!!data));
  }, [session]);

  const load = async () => {
    const { data, error } = await supabase.from(tab).select("*").order("created_at", { ascending: false });
    if (error) return toast.error("Could not load data");
    setRows(data ?? []);
    const c: Record<string, number> = {};
    await Promise.all(TABS.map(async (t) => {
      const { count } = await supabase.from(t.key).select("*", { count: "exact", head: true });
      c[t.key] = count ?? 0;
    }));
    setCounts(c);
  };

  useEffect(() => { if (isAdmin) load(); }, [isAdmin, tab]);

  const remove = async (id: string) => {
    if (!confirm("Delete this entry?")) return;
    const { error } = await supabase.from(tab).delete().eq("id", id);
    if (error) return toast.error("Could not delete");
    toast.success("Deleted");
    load();
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-12 px-4">
      <Helmet><title>Admin | Abay Technologies</title><meta name="robots" content="noindex,nofollow" /></Helmet>
      {!ready ? null : !session ? <Login /> : isAdmin === false ? (
        <div className="max-w-md mx-auto text-center space-y-4">
          <p>This account does not have admin access.</p>
          <Button variant="outline" onClick={() => supabase.auth.signOut()}>Sign out</Button>
        </div>
      ) : isAdmin ? (
        <div className="container mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h1 className="font-heading text-3xl font-bold">Admin dashboard</h1>
            <div className="flex gap-2">
              <Button variant="outline" onClick={load}>Refresh</Button>
              <Button variant="outline" onClick={() => supabase.auth.signOut()}>Sign out</Button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-6">
            {TABS.map((t) => (
              <button key={t.key} onClick={() => setTab(t.key)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition ${tab === t.key ? "bg-primary text-primary-foreground" : "bg-card text-foreground/70 hover:text-foreground"}`}>
                {t.label} ({counts[t.key] ?? 0})
              </button>
            ))}
          </div>
          {rows.length === 0 ? <p className="text-foreground/60">Nothing here yet.</p> : (
            <div className="space-y-4">
              {rows.map((r) => (
                <div key={r.id} className="bg-card rounded-xl p-5 border border-border space-y-3">
                  <div className="flex flex-wrap justify-between gap-2">
                    <div>
                      <p className="font-semibold">{r.name}</p>
                      <p className="text-xs text-foreground/50">{fmt(r.created_at)}</p>
                    </div>
                    <button onClick={() => remove(r.id)} className="text-xs text-destructive hover:underline">Delete</button>
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
                    <a href={`mailto:${r.email}`} className="text-primary hover:underline break-all">{r.email}</a>
                    {r.phone && <a href={`tel:${r.phone}`} className="text-primary hover:underline">{r.phone}</a>}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Field label="Service" value={r.service} />
                    <Field label="Budget" value={r.budget} />
                    <Field label="Company" value={r.company} />
                    <Field label="Position" value={r.position_title} />
                    <Field label="Portfolio" value={r.portfolio_url} />
                    {"offers_opt_in" in r && <Field label="Email offers" value={r.offers_opt_in ? "Yes" : "No"} />}
                  </div>
                  <Field label="Details" value={r.details} />
                  <Field label="Message" value={r.message} />
                  <Field label="Cover note" value={r.cover_note} />
                </div>
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};

export default Admin;
