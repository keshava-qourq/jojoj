// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataTable, DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, Badge, Separator, Tabs, Stat, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Search, X, Clock, AlertCircle, CheckCircle } = Icons;

const MEMBER = { name: "Priya Raghunathan", card: "LIB-10428", branch: "Central Library" };
const TODAY = "2026-12-07";
const DAY = 86400000;

const ACTIVE = [
  { id: "L-2411", title: "The Overstory", author: "Richard Powers", isbn: "9780393635522", borrowed_at: "2026-11-26", due_date: "2026-12-10" },
  { id: "L-2436", title: "Piranesi", author: "Susanna Clarke", isbn: "9781635575637", borrowed_at: "2026-11-21", due_date: "2026-12-05" },
  { id: "L-2448", title: "Small Things Like These", author: "Claire Keegan", isbn: "9780802158741", borrowed_at: "2026-12-03", due_date: "2026-12-17" },
];

const HISTORY = [
  { id: "L-2302", title: "Klara and the Sun", author: "Kazuo Ishiguro", due_date: "2026-11-04", returned_at: "2026-11-10", fine: 3, paid: false },
  { id: "L-2255", title: "The Wager", author: "David Grann", due_date: "2026-10-14", returned_at: "2026-10-12", fine: 0, paid: true },
  { id: "L-2190", title: "Braiding Sweetgrass", author: "Robin Wall Kimmerer", due_date: "2026-09-18", returned_at: "2026-09-18", fine: 0, paid: true },
  { id: "L-2118", title: "Demon Copperhead", author: "Barbara Kingsolver", due_date: "2026-08-22", returned_at: "2026-08-25", fine: 1.5, paid: true },
  { id: "L-2044", title: "Project Hail Mary", author: "Andy Weir", due_date: "2026-07-30", returned_at: "2026-07-26", fine: 0, paid: true },
];

const HISTORY_COLS = [
  { key: "title", label: "Book" },
  { key: "due", label: "Due" },
  { key: "returned", label: "Returned" },
  { key: "status", label: "Status" },
  { key: "fine", label: "Fine" },
];

const toDate = (s) => new Date(s + "T00:00:00");
const daysFromToday = (s) => Math.round((toDate(s) - toDate(TODAY)) / DAY);
const fmt = (s) => toDate(s).toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short" });
const fmtShort = (s) => toDate(s).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
const money = (n) => n.toFixed(2) + " USD";

export default function Screen() {
  const navigate = useNavigate();
  const line = "rgba(37,43,54,0.14)";
  const muted = "rgba(37,43,54,0.78)";
  const tint = "rgba(37,43,54,0.04)";
  const num = { fontVariantNumeric: "tabular-nums" };

  const [active, setActive] = React.useState(ACTIVE);
  const [history, setHistory] = React.useState(HISTORY);
  const [tab, setTab] = React.useState("active");
  const [confirmId, setConfirmId] = React.useState(null);
  const [busy, setBusy] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  const [listState, setListState] = React.useState("ready");
  const [synced, setSynced] = React.useState("8:42 AM");
  const tries = React.useRef(0);
  const timers = React.useRef([]);
  const confirmBtn = React.useRef(null);

  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);
  React.useEffect(() => { if (confirmId && confirmBtn.current) confirmBtn.current.focus(); }, [confirmId]);
  const after = (ms, fn) => timers.current.push(setTimeout(fn, ms));

  const outstanding = history.reduce((t, h) => t + (h.paid ? 0 : h.fine), 0);
  const overdueCount = active.filter((l) => daysFromToday(l.due_date) < 0).length;
  const nextDue = active.slice().sort((a, b) => toDate(a.due_date) - toDate(b.due_date))[0];
  const loanBeingReturned = active.find((l) => l.id === confirmId);

  const doReturn = (loan) => {
    setBusy(true);
    after(600, () => {
      const late = Math.max(0, -daysFromToday(loan.due_date));
      setActive((a) => a.filter((l) => l.id !== loan.id));
      setHistory((h) => [{ ...loan, returned_at: TODAY, fine: late * 0.5, paid: false, fresh: true }, ...h]);
      setToast({ title: loan.title, late });
      setBusy(false);
      setConfirmId(null);
    });
  };

  const refresh = () => {
    setListState("loading");
    tries.current += 1;
    const willFail = tries.current % 2 === 0;
    after(600, () => {
      setListState(willFail ? "error" : "ready");
      if (!willFail) setSynced("just now");
    });
  };

  const items = active.map((l) => {
    const d = daysFromToday(l.due_date);
    return {
      id: l.id,
      title: l.title,
      subtitle: l.author,
      meta:
        d < 0
          ? "Due " + fmt(l.due_date) + ", " + -d + " days late, " + money(-d * 0.5) + " will be added on return"
          : "Due " + fmt(l.due_date) + ", " + (d === 0 ? "due back today" : d + " days left"),
      badge: d < 0 ? "Overdue " + -d + " days" : d <= 3 ? "Due soon" : "On loan",
    };
  });

  const rows = history.map((h) => ({
    id: h.id,
    title: h.title + ", " + h.author,
    due: fmtShort(h.due_date),
    returned: fmtShort(h.returned_at),
    status: h.fine === 0 ? "On time" : h.paid ? "Late, fine paid" : "Late, fine unpaid",
    fine: h.fine === 0 ? "None" : money(h.fine),
  }));

  return (
    <div className="min-h-full" style={{ backgroundColor: brand.backgroundColor, color: brand.neutralColor, fontFamily: brand.fontBody }}>
      <style>{`
        @keyframes jj-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
        .jj-in { animation: jj-in 200ms ease-in-out; }
        .jj-focus:focus-visible { outline: 2px solid ${brand.accentColor}; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) { .jj-in { animation: none; } }
      `}</style>

      <div className="mx-auto w-full px-4 py-6" style={{ maxWidth: 1320 }}>
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-[32px] font-semibold leading-tight" style={{ fontFamily: brand.fontHeading, color: brand.primaryColor }}>My loans</h1>
            <p className="mt-1 text-sm" style={{ color: muted, ...num }}>
              {MEMBER.name}, member card {MEMBER.card}, {MEMBER.branch}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs" style={{ color: muted }}>Updated {synced}</span>
            <Button variant="outline" className="jj-focus rounded-full" onClick={refresh} disabled={listState === "loading"}>
              <Clock size={14} aria-hidden="true" /> {listState === "loading" ? "Checking..." : "Refresh"}
            </Button>
            <Button className="jj-focus" style={{ backgroundColor: brand.accentColor, color: "#ffffff" }} onClick={() => navigate("catalogue")}>
              <Search size={14} aria-hidden="true" /> Browse catalogue
            </Button>
          </div>
        </header>

        {toast ? (
          <div className="jj-in mt-4 flex items-start gap-3 border p-4" role="status" style={{ borderColor: brand.accentColor, borderRadius: 6, backgroundColor: tint }}>
            <CheckCircle size={18} aria-hidden="true" style={{ color: brand.accentColor, marginTop: 2 }} />
            <p className="flex-1 text-sm" style={num}>
              <strong style={{ color: brand.primaryColor }}>{toast.title} is back with the library.</strong>{" "}
              {toast.late > 0
                ? "It was " + toast.late + " days late, so " + money(toast.late * 0.5) + " was added to your fines."
                : "It came back on time, so no fine was added."}
            </p>
            <button type="button" aria-label="Dismiss this message" className="jj-focus" style={{ borderRadius: 50, padding: 4 }} onClick={() => setToast(null)}>
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        ) : null}

        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" style={num}>
          <Stat label="Books on loan" value={active.length + " of 3"} hint={active.length >= 3 ? "You have reached the 3 book limit" : 3 - active.length + " more allowed"} />
          <Stat label="Next due back" value={nextDue ? fmt(nextDue.due_date) : "Nothing due"} hint={nextDue ? nextDue.title : "No active loans"} />
          <Stat label="Overdue now" value={overdueCount === 0 ? "None" : overdueCount + " book"} hint={overdueCount ? "Fines grow 0.50 USD a day" : "Everything is within its 14 days"} />
          <Stat label="Outstanding fine" value={money(outstanding)} hint={outstanding > 0 ? "Pay at the lending desk" : "Nothing owed"} />
        </div>

        {outstanding > 0 ? (
          <section aria-labelledby="block-head" className="mt-4 border p-4" style={{ borderColor: line, borderRadius: 6, borderLeft: "4px solid " + brand.accentColor }}>
            <div className="flex items-start gap-3">
              <AlertCircle size={18} aria-hidden="true" style={{ color: brand.accentColor, marginTop: 2 }} />
              <div>
                <h2 id="block-head" className="text-base font-semibold" style={{ fontFamily: brand.fontHeading, color: brand.primaryColor }}>
                  Borrowing is paused until your fine is cleared
                </h2>
                <p className="mt-1 max-w-[70ch] text-sm" style={{ color: muted, ...num }}>
                  You owe {money(outstanding)} for late returns. Fines are settled in person, so bring the amount to the lending desk at {MEMBER.branch}. A librarian marks it paid and you can borrow again straight away. You can still return books and search the catalogue in the meantime.
                </p>
              </div>
            </div>
          </section>
        ) : null}

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <section className="lg:col-span-2" aria-labelledby="loans-head">
            <h2 id="loans-head" className="text-xl font-semibold" style={{ fontFamily: brand.fontHeading, color: brand.primaryColor }}>Books you have out</h2>
            <p className="mb-3 mt-1 text-sm" style={{ color: muted }}>Every loan runs 14 days. Return a book here and the copy goes back on the shelf.</p>

            <Tabs
              tabs={[{ key: "active", label: "On loan (" + active.length + ")" }, { key: "history", label: "Returned (" + history.length + ")" }]}
              active={tab}
              onChange={setTab}
            />

            <div className="mt-4">
              {listState === "error" ? (
                <div className="jj-in mb-4 flex flex-wrap items-center gap-3 border p-4" role="alert" style={{ borderColor: line, borderRadius: 6, backgroundColor: tint }}>
                  <AlertCircle size={18} aria-hidden="true" style={{ color: brand.primaryColor }} />
                  <p className="flex-1 text-sm" style={{ color: muted }}>
                    The lending desk did not answer. Your loans below are as of {synced} and may be out of date.
                  </p>
                  <Button variant="outline" className="jj-focus rounded-full" onClick={refresh}>Try again</Button>
                </div>
              ) : null}

              {tab === "active" ? (
                <>
                  {loanBeingReturned ? (
                    <div
                      className="jj-in mb-4 border p-4"
                      role="region"
                      aria-label={"Confirm return of " + loanBeingReturned.title}
                      onKeyDown={(e) => { if (e.key === "Escape" && !busy) setConfirmId(null); }}
                      style={{ borderColor: brand.primaryColor, borderRadius: 6 }}
                    >
                      <h3 className="text-base font-semibold" style={{ fontFamily: brand.fontHeading, color: brand.primaryColor }}>
                        Return {loanBeingReturned.title}?
                      </h3>
                      <p className="mt-1 text-sm" style={{ color: muted, ...num }}>
                        {daysFromToday(loanBeingReturned.due_date) < 0
                          ? "It was due " + fmt(loanBeingReturned.due_date) + ". Returning it today adds " + money(-daysFromToday(loanBeingReturned.due_date) * 0.5) + " to your fines, at 0.50 USD a day."
                          : "It is due " + fmt(loanBeingReturned.due_date) + ", so no fine is added. The copy goes back to the shelf right away."}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Button ref={confirmBtn} className="jj-focus" disabled={busy} style={{ backgroundColor: brand.accentColor, color: "#ffffff" }} onClick={() => doReturn(loanBeingReturned)}>
                          {busy ? "Returning..." : "Yes, return it"}
                        </Button>
                        <Button variant="outline" className="jj-focus" disabled={busy} onClick={() => setConfirmId(null)}>Keep it for now</Button>
                      </div>
                    </div>
                  ) : null}

                  {active.length === 0 ? (
                    <Empty
                      title="Nothing on loan right now"
                      description="You have returned everything you borrowed. Search the catalogue by title, author or ISBN and borrow up to 3 books at a time."
                      action={<Button className="jj-focus" style={{ backgroundColor: brand.accentColor, color: "#ffffff" }} onClick={() => navigate("catalogue")}>Find a book to borrow</Button>}
                    />
                  ) : (
                    <DataList
                      items={items}
                      layout="rows"
                      searchable
                      state={listState === "loading" ? "loading" : "ready"}
                      emptyText="No loan of yours matches that. Try the author's surname."
                      actions={[{ key: "return", label: "Return" }]}
                      onAction={(key, item) => { if (key === "return") setConfirmId(item.id); }}
                      onItemClick={() => navigate("book-detail")}
                    />
                  )}
                </>
              ) : (
                <div style={num}>
                  <DataTable
                    columns={HISTORY_COLS}
                    rows={rows}
                    searchKeys={["title"]}
                    filterKey="status"
                    pageSize={6}
                    state={listState === "loading" ? "loading" : "ready"}
                    emptyText="You have not returned a book yet this year."
                    onRowClick={() => navigate("book-detail")}
                  />
                </div>
              )}
            </div>
          </section>

          <aside className="space-y-6">
            <Card style={{ borderColor: line, borderRadius: 6 }}>
              <CardHeader>
                <CardTitle style={{ fontFamily: brand.fontHeading }}>Date due</CardTitle>
                <CardDescription>Stamped when you borrowed</CardDescription>
              </CardHeader>
              <CardContent>
                {active.length === 0 ? (
                  <p className="py-4 text-sm" style={{ color: muted }}>No stamps on your card this month.</p>
                ) : (
                  <ul className="divide-y" style={{ borderColor: line }}>
                    {active.map((l) => {
                      const d = daysFromToday(l.due_date);
                      return (
                        <li key={l.id} className="flex items-center justify-between gap-3 py-3">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium" style={{ color: brand.primaryColor }}>{l.title}</p>
                            <p className="truncate text-xs" style={{ color: muted }}>{l.author}</p>
                            <p className="mt-1 text-xs" style={{ color: d < 0 ? brand.accentColor : muted, ...num }}>
                              {d < 0 ? "Overdue " + -d + " days" : d === 0 ? "Due back today" : d + " days left"}
                            </p>
                          </div>
                          <div
                            className="shrink-0 border px-3 py-1 text-center"
                            style={{ borderColor: d < 0 ? brand.accentColor : line, borderRadius: 4, borderStyle: "dashed", ...num }}
                          >
                            <span className="block text-xl font-semibold leading-tight" style={{ color: brand.primaryColor }}>
                              {toDate(l.due_date).getDate()}
                            </span>
                            <span className="block text-xs tracking-widest" style={{ color: muted }}>
                              {toDate(l.due_date).toLocaleDateString("en-US", { month: "short" }).toUpperCase()}
                            </span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </CardContent>
            </Card>

            <Card style={{ borderColor: line, borderRadius: 6 }}>
              <CardHeader>
                <CardTitle style={{ fontFamily: brand.fontHeading }}>Fines</CardTitle>
                <CardDescription>0.50 USD for each day a book is late</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3" style={num}>
                <p className="text-[24px] font-semibold leading-none" style={{ color: outstanding > 0 ? brand.accentColor : brand.primaryColor }}>
                  {money(outstanding)}
                </p>
                <p className="text-xs" style={{ color: muted }}>{outstanding > 0 ? "Outstanding, unpaid" : "Nothing outstanding"}</p>
                <Separator />
                <ul className="space-y-2 text-sm">
                  {history.filter((h) => h.fine > 0).slice(0, 4).map((h) => (
                    <li key={h.id} className="flex items-start justify-between gap-3">
                      <span className="min-w-0">
                        <span className="block truncate" style={{ color: brand.primaryColor }}>{h.title}</span>
                        <span className="block text-xs" style={{ color: muted }}>Returned {fmtShort(h.returned_at)}</span>
                      </span>
                      <span className="shrink-0 text-right">
                        <span className="block">{money(h.fine)}</span>
                        <Badge className="mt-1 rounded-full" style={{ borderColor: line, color: h.paid ? muted : brand.accentColor }}>
                          {h.paid ? "Paid" : "Unpaid"}
                        </Badge>
                      </span>
                    </li>
                  ))}
                  {history.filter((h) => h.fine > 0).length === 0 ? (
                    <li className="text-sm" style={{ color: muted }}>You have never returned a book late. Keep it up.</li>
                  ) : null}
                </ul>
                <p className="text-xs" style={{ color: muted }}>
                  There is no online payment. Only a librarian can mark a fine paid, at the lending desk, once you have settled it.
                </p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
