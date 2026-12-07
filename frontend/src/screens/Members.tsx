// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataTable } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Label, Select, Avatar, Stat, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Search, Check, Users, Clock, AlertCircle, CheckCircle } = Icons;

const MEMBERS = [
  {
    id: "u-1042", name: "Marta Kowalczyk", email: "marta.kowalczyk@posteo.de",
    role: "Member", joined: "Joined 12 March 2024", loans: 2,
    fines: [
      { id: "f-318", book: "The Overstory", detail: "Returned 9 days late on 28 Nov 2026", amount: 4.5, paid: false },
      { id: "f-290", book: "Klara and the Sun", detail: "Returned 2 days late on 14 Sep 2026", amount: 1.0, paid: true, paidAt: "Cleared 16 Sep 2026" },
    ],
  },
  { id: "u-1051", name: "Dev Ananthan", email: "dev.ananthan@gmail.com", role: "Member", joined: "Joined 4 January 2026", loans: 1, fines: [] },
  { id: "u-0007", name: "Priya Raghunathan", email: "priya.r@jojoj.example", role: "Librarian", joined: "Joined 2 February 2023", loans: 0, fines: [] },
  {
    id: "u-1066", name: "Tomás Ferreira", email: "t.ferreira@ua.pt", role: "Member", joined: "Joined 19 August 2026", loans: 3,
    fines: [{ id: "f-277", book: "Piranesi", detail: "Returned 1 day late on 3 Jul 2026", amount: 0.5, paid: true, paidAt: "Cleared 3 Jul 2026" }],
  },
  {
    id: "u-1073", name: "Hannah Birkeland", email: "hannah.birkeland@uio.no", role: "Member", joined: "Joined 27 October 2026", loans: 0,
    fines: [{ id: "f-322", book: "Pachinko", detail: "Returned 3 days late on 1 Dec 2026", amount: 1.5, paid: false }],
  },
  { id: "u-1080", name: "Yusuf Demir", email: "yusuf.demir@outlook.com", role: "Member", joined: "Joined 5 May 2025", loans: 2, fines: [] },
  { id: "u-1012", name: "Grace Okonkwo", email: "grace.okonkwo@jojoj.example", role: "Librarian", joined: "Joined 9 November 2023", loans: 1, fines: [] },
  { id: "u-1095", name: "Lena Fischer", email: "lena.fischer@web.de", role: "Member", joined: "Joined 2 December 2026", loans: 0, fines: [] },
];

const COLUMNS = [
  { key: "name", label: "Member" },
  { key: "email", label: "Email" },
  { key: "role", label: "Role" },
  { key: "loans", label: "Loans" },
  { key: "fine", label: "Outstanding USD" },
  { key: "status", label: "Status" },
];

const owed = (m) => m.fines.filter((f) => !f.paid).reduce((s, f) => s + f.amount, 0);

export default function Screen() {
  const navigate = useNavigate();
  const FG = brand.primaryColor;
  const MUTED = "rgba(37,43,54,0.76)";
  const LINE = "rgba(36,41,46,0.14)";
  const ACCENT = brand.accentColor;
  const R = brand.radius;

  const [members, setMembers] = React.useState(MEMBERS);
  const [selectedId, setSelectedId] = React.useState("u-1042");
  const [viewAs, setViewAs] = React.useState("librarian");
  const [tableState, setTableState] = React.useState("ready");
  const [syncError, setSyncError] = React.useState(false);
  const [syncedAt, setSyncedAt] = React.useState("14:32");
  const [attempts, setAttempts] = React.useState(0);
  const [confirming, setConfirming] = React.useState(null);
  const [busy, setBusy] = React.useState(null);
  const [flash, setFlash] = React.useState(null);
  const timers = React.useRef([]);
  const confirmRef = React.useRef(null);

  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (fn) => { const t = setTimeout(fn, 600); timers.current.push(t); };

  React.useEffect(() => { if (confirming && confirmRef.current) confirmRef.current.focus(); }, [confirming]);

  const selected = members.find((m) => m.id === selectedId) || null;
  const rows = React.useMemo(
    () => members.map((m) => {
      const out = owed(m);
      return {
        id: m.id, name: m.name, email: m.email, role: m.role,
        loans: String(m.loans), fine: out.toFixed(2),
        status: m.role === "Librarian" ? "Librarian" : out > 0 ? "Blocked by fine" : "Can borrow",
      };
    }),
    [members]
  );

  const totals = React.useMemo(() => ({
    members: members.filter((m) => m.role === "Member").length,
    librarians: members.filter((m) => m.role === "Librarian").length,
    blocked: members.filter((m) => m.role === "Member" && owed(m) > 0).length,
    owed: members.reduce((s, m) => s + owed(m), 0),
  }), [members]);

  const refresh = () => {
    setSyncError(false); setTableState("loading");
    later(() => {
      setTableState("ready");
      if (attempts === 0) setSyncError(true); else setSyncedAt("15:04");
      setAttempts((a) => a + 1);
    });
  };

  const payFine = (fineId) => {
    setBusy("fine:" + fineId); setConfirming(null);
    later(() => {
      setBusy(null);
      setMembers((list) => list.map((m) => m.id !== selectedId ? m : {
        ...m, fines: m.fines.map((f) => f.id !== fineId ? f : { ...f, paid: true, paidAt: "Cleared 7 Dec 2026" }),
      }));
      const after = selected ? owed(selected) - (selected.fines.find((f) => f.id === fineId)?.amount || 0) : 0;
      setFlash({
        tone: "ok",
        text: after <= 0.001
          ? `Fine cleared. ${selected.name} can borrow again.`
          : `Fine cleared. ${selected.name} still owes ${after.toFixed(2)} USD and stays blocked.`,
      });
    });
  };

  const promote = () => {
    setBusy("promote"); setConfirming(null);
    later(() => {
      setBusy(null);
      setMembers((list) => list.map((m) => (m.id === selectedId ? { ...m, role: "Librarian" } : m)));
      setFlash({ tone: "ok", text: `${selected.name} is a librarian from their next sign-in.` });
    });
  };

  const btn = "inline-flex min-h-[44px] items-center justify-center gap-2 px-4 text-sm font-semibold transition-colors duration-150 ease-in-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const primaryBtn = { backgroundColor: ACCENT, color: "#ffffff", borderRadius: R, outlineColor: ACCENT };
  const quietBtn = { border: `1px solid ${LINE}`, color: FG, backgroundColor: "transparent", borderRadius: R, outlineColor: ACCENT };

  const Chip = ({ children, filled }) => (
    <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold"
      style={filled
        ? { backgroundColor: FG, color: "#ffffff" }
        : { border: `1px solid ${LINE}`, color: MUTED }}>
      {children}
    </span>
  );

  return (
    <div className="mx-auto w-full max-w-[1320px] px-4 py-8" style={{ backgroundColor: brand.backgroundColor, fontFamily: brand.fontBody, color: FG }}>
      <style>{`
        @keyframes jj-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
        .jj-in { animation: jj-in 200ms ease-in-out both; }
        @media (prefers-reduced-motion: reduce) { .jj-in { animation: none; } }
      `}</style>

      <header className="flex flex-col gap-4 border-b pb-6 lg:flex-row lg:items-end lg:justify-between" style={{ borderColor: LINE }}>
        <div>
          <h1 className="text-[32px] font-semibold leading-tight" style={{ fontFamily: brand.fontHeading }}>Members and fines</h1>
          <p className="mt-2 max-w-[62ch] text-base" style={{ color: MUTED }}>
            Find an account, clear a fine that was settled at the desk, and give staff librarian access. Fines are paid in person, jojoj takes no payments online.
          </p>
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <Label htmlFor="view-as" className="mb-1 block text-xs font-semibold" style={{ color: MUTED }}>Preview access as</Label>
            <Select id="view-as" value={viewAs} onChange={(e) => setViewAs(e.target.value)} className="min-h-[44px]" style={{ borderRadius: R }}>
              <option value="librarian">Librarian (you)</option>
              <option value="member">Member</option>
            </Select>
          </div>
          <Button type="button" className={btn} style={quietBtn} onClick={() => navigate("overdue-report")}>
            <Clock className="h-4 w-4" aria-hidden="true" />Overdue loans
          </Button>
        </div>
      </header>

      {viewAs === "member" ? (
        <section className="mt-8 border p-8" style={{ borderColor: LINE, borderRadius: R }} aria-labelledby="denied-h">
          <AlertCircle className="h-6 w-6" style={{ color: ACCENT }} aria-hidden="true" />
          <h2 id="denied-h" className="mt-3 text-2xl font-semibold" style={{ fontFamily: brand.fontHeading }}>Librarian access required</h2>
          <p className="mt-2 max-w-[60ch] text-base" style={{ color: MUTED }}>
            Clearing fines and changing roles is limited to library staff. Ask any librarian at the front desk to clear a fine you have settled, or write to staff@jojoj.example to request librarian access for your account.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button type="button" className={btn} style={primaryBtn} onClick={() => navigate("dashboard")}>Go to my loans</Button>
            <Button type="button" className={btn} style={quietBtn} onClick={() => navigate("catalogue")}>Search the catalogue</Button>
          </div>
        </section>
      ) : (
        <>
          <h2 className="sr-only">Account totals</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4" style={{ fontVariantNumeric: "tabular-nums" }}>
            <Stat label="Member accounts" value={String(totals.members)} hint="Self-registered" className="border p-4" />
            <Stat label="Blocked by a fine" value={String(totals.blocked)} hint="Cannot borrow" className="border p-4" />
            <Stat label="Outstanding fines" value={`${totals.owed.toFixed(2)} USD`} hint="Settled at the desk" className="border p-4" />
            <Stat label="Librarians" value={String(totals.librarians)} hint="Full access" className="border p-4" />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm" style={{ color: MUTED }}>
              Balances read at {syncedAt} today.{" "}
              <span style={{ fontVariantNumeric: "tabular-nums" }}>{totals.blocked} of {totals.members}</span> members are blocked.
            </p>
            <Button type="button" className={btn} style={quietBtn} onClick={refresh} disabled={tableState === "loading"}>
              {tableState === "loading" ? "Reading balances…" : "Refresh balances"}
            </Button>
          </div>

          {syncError && (
            <p className="jj-in mt-3 flex items-start gap-2 border p-3 text-sm" role="status"
              style={{ borderColor: ACCENT, borderRadius: R, color: FG }}>
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} aria-hidden="true" />
              <span>The loans service did not answer, so these figures are still the {syncedAt} reading. Nothing was changed. Try the refresh again.</span>
            </p>
          )}

          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
            <section aria-labelledby="list-h" className="min-w-0">
              <h2 id="list-h" className="mb-3 text-xl font-semibold" style={{ fontFamily: brand.fontHeading }}>Accounts</h2>
              <div style={{ fontVariantNumeric: "tabular-nums" }}>
                <DataTable
                  columns={COLUMNS}
                  rows={rows}
                  searchKeys={["name", "email"]}
                  filterKey="status"
                  pageSize={8}
                  state={tableState}
                  emptyText="No account matches that name or email. Check the spelling, or ask the member which address they registered with."
                  onRowClick={(r) => { setSelectedId(r.id); setConfirming(null); setFlash(null); }}
                />
              </div>
            </section>

            <aside aria-labelledby="panel-h" className="min-w-0">
              <h2 id="panel-h" className="mb-3 text-xl font-semibold" style={{ fontFamily: brand.fontHeading }}>Account actions</h2>
              {!selected ? (
                <Empty title="No account open" description="Choose a member from the list to clear a settled fine or give them librarian access." />
              ) : (
                <div className="border" style={{ borderColor: LINE, borderRadius: R }}>
                  <div className="flex items-center gap-3 border-b p-4" style={{ borderColor: LINE }}>
                    <Avatar name={selected.name} />
                    <div className="min-w-0">
                      <h3 className="truncate text-base font-semibold">{selected.name}</h3>
                      <p className="truncate text-sm" style={{ color: MUTED }}>{selected.email}</p>
                    </div>
                  </div>

                  <div className="space-y-1 border-b p-4 text-sm" style={{ borderColor: LINE, color: MUTED }}>
                    <p>{selected.joined}</p>
                    <p style={{ fontVariantNumeric: "tabular-nums" }}>Account {selected.id}, {selected.loans} active {selected.loans === 1 ? "loan" : "loans"}</p>
                  </div>

                  <div aria-live="polite">
                    {flash && (
                      <p className="jj-in flex items-start gap-2 border-b p-4 text-sm font-medium" style={{ borderColor: LINE }}>
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} aria-hidden="true" />
                        <span>{flash.text}</span>
                      </p>
                    )}
                  </div>

                  <div className="border-b p-4" style={{ borderColor: LINE }}>
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-sm font-semibold">Role</h4>
                      <Chip filled={selected.role === "Librarian"}>{selected.role}</Chip>
                    </div>
                    {selected.role === "Librarian" ? (
                      <p className="mt-2 text-sm" style={{ color: MUTED }}>Already has librarian access: catalogue editing, fines and roles.</p>
                    ) : confirming === "promote" ? (
                      <div className="jj-in mt-3" role="group" aria-label="Confirm promotion" onKeyDown={(e) => { if (e.key === "Escape") setConfirming(null); }}>
                        <p className="text-sm" style={{ color: MUTED }}>
                          Promote {selected.name} to librarian? They will be able to edit the catalogue, clear fines and change other roles.
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <Button ref={confirmRef} type="button" className={btn} style={primaryBtn} onClick={promote}>Yes, promote</Button>
                          <Button type="button" className={btn} style={quietBtn} onClick={() => setConfirming(null)}>Keep as member</Button>
                        </div>
                      </div>
                    ) : (
                      <Button type="button" className={btn + " mt-3 w-full"} style={quietBtn} disabled={busy === "promote"} onClick={() => { setFlash(null); setConfirming("promote"); }}>
                        <Users className="h-4 w-4" aria-hidden="true" />
                        {busy === "promote" ? "Updating role…" : "Promote to librarian"}
                      </Button>
                    )}
                  </div>

                  <div className="p-4">
                    <h4 className="text-sm font-semibold">Fines</h4>
                    {selected.fines.length === 0 ? (
                      <p className="mt-2 text-sm" style={{ color: MUTED }}>No fine has ever been raised on this account.</p>
                    ) : (
                      <ul className="mt-3 divide-y" style={{ borderColor: LINE, fontVariantNumeric: "tabular-nums" }}>
                        {selected.fines.map((f) => (
                          <li key={f.id} className="py-3 first:pt-0" style={{ borderColor: LINE }}>
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="truncate text-sm font-medium">{f.book}</p>
                                <p className="text-xs" style={{ color: MUTED }}>{f.detail}</p>
                              </div>
                              <p className="shrink-0 text-sm font-semibold">{f.amount.toFixed(2)} USD</p>
                            </div>
                            {f.paid ? (
                              <p className="mt-2 flex items-center gap-1 text-xs" style={{ color: MUTED }}>
                                <Check className="h-3 w-3" aria-hidden="true" />Paid. {f.paidAt}
                              </p>
                            ) : confirming === f.id ? (
                              <div className="jj-in mt-2" role="group" aria-label={`Confirm payment of fine ${f.id}`} onKeyDown={(e) => { if (e.key === "Escape") setConfirming(null); }}>
                                <p className="text-sm" style={{ color: MUTED }}>Collected {f.amount.toFixed(2)} USD from {selected.name} at the desk?</p>
                                <div className="mt-2 flex flex-wrap gap-2">
                                  <Button ref={confirmRef} type="button" className={btn} style={primaryBtn} onClick={() => payFine(f.id)}>Mark as settled</Button>
                                  <Button type="button" className={btn} style={quietBtn} onClick={() => setConfirming(null)}>Cancel</Button>
                                </div>
                              </div>
                            ) : (
                              <div className="mt-2 flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold" style={{ color: ACCENT }}>Unpaid</span>
                                <Button type="button" className={btn} style={quietBtn} disabled={busy === "fine:" + f.id} onClick={() => { setFlash(null); setConfirming(f.id); }}>
                                  {busy === "fine:" + f.id ? "Clearing…" : "Mark as paid"}
                                </Button>
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-4 border-l-2 pl-3" style={{ borderColor: owed(selected) > 0 ? ACCENT : LINE }}>
                      <p className="text-sm font-semibold" style={{ fontVariantNumeric: "tabular-nums" }}>
                        Outstanding {owed(selected).toFixed(2)} USD
                      </p>
                      <p className="mt-1 text-sm" style={{ color: MUTED }}>
                        {owed(selected) > 0
                          ? "Borrowing stays blocked until this is cleared at the desk."
                          : "Nothing owed. Borrowing is open, up to 3 books at a time."}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
