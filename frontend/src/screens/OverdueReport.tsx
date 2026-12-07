// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataTable } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Stat } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Search, X, ChevronRight, Users, Clock, Download, AlertCircle, CheckCircle } = Icons;

const TODAY = "7 Dec 2026";

const OVERDUE = [
  { id: "L-2187", book: "The Overstory, Richard Powers", member: "Amara Okafor", due: "21 Nov 2026", late: "16 days", fine: "$8.00", ageing: "15 days or more" },
  { id: "L-2203", book: "Normal People, Sally Rooney", member: "Tomas Lindqvist", due: "28 Nov 2026", late: "9 days", fine: "$4.50", ageing: "8 to 14 days" },
  { id: "L-2211", book: "Klara and the Sun, Kazuo Ishiguro", member: "Priya Nandakumar", due: "30 Nov 2026", late: "7 days", fine: "$3.50", ageing: "1 to 7 days" },
  { id: "L-2216", book: "A Brief History of Time, Stephen Hawking", member: "Daniel Weiss", due: "1 Dec 2026", late: "6 days", fine: "$3.00", ageing: "1 to 7 days" },
  { id: "L-2220", book: "Pachinko, Min Jin Lee", member: "Grace Mutheu", due: "2 Dec 2026", late: "5 days", fine: "$2.50", ageing: "1 to 7 days" },
  { id: "L-2228", book: "The Vanishing Half, Brit Bennett", member: "Hugo Marchetti", due: "4 Dec 2026", late: "3 days", fine: "$1.50", ageing: "1 to 7 days" },
  { id: "L-2231", book: "Educated, Tara Westover", member: "Lena Novak", due: "5 Dec 2026", late: "2 days", fine: "$1.00", ageing: "1 to 7 days" },
  { id: "L-2234", book: "Dune, Frank Herbert", member: "Samuel Adeyemi", due: "6 Dec 2026", late: "1 day", fine: "$0.50", ageing: "1 to 7 days" },
];

const COLUMNS = [
  { key: "book", label: "Book" },
  { key: "member", label: "Member" },
  { key: "due", label: "Due date" },
  { key: "late", label: "Days late" },
  { key: "fine", label: "Fine to date" },
  { key: "ageing", label: "Ageing" },
];

const AGEING = [
  { label: "1 to 7 days", count: 6, fine: "$12.00", weight: 0.3 },
  { label: "8 to 14 days", count: 1, fine: "$4.50", weight: 0.62 },
  { label: "15 days or more", count: 1, fine: "$8.00", weight: 1 },
];

const STAMPS = ["09:40", "10:05", "10:31", "11:18"];

export default function Screen() {
  const navigate = useNavigate();
  const [role, setRole] = React.useState("librarian");
  const [status, setStatus] = React.useState("ready");
  const [stamp, setStamp] = React.useState("09:12");
  const [toast, setToast] = React.useState(null);
  const attempts = React.useRef(0);
  const timer = React.useRef(null);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const fg = brand.neutralColor;
  const muted = "rgba(37, 43, 54, 0.75)";
  const hair = "rgba(37, 43, 54, 0.14)";
  const accent = brand.accentColor;
  const surface = "rgba(0, 92, 197, 0.06)";

  const refresh = () => {
    if (status === "loading") return;
    setToast(null);
    setStatus("loading");
    timer.current = setTimeout(() => {
      const n = attempts.current + 1;
      attempts.current = n;
      if (n === 2) {
        setStatus("error");
      } else {
        setStatus("ready");
        setStamp(STAMPS[Math.min(n, STAMPS.length - 1)]);
        setToast("Report refreshed. 8 loans are overdue, $24.50 in fines accrued.");
      }
    }, 800);
  };

  const exportList = () => {
    setToast("Saved overdue-loans-2026-12-07.csv with 8 rows for the front-desk callback sheet.");
  };

  const outline = {
    border: "1px solid " + hair,
    borderRadius: brand.radius,
    backgroundColor: brand.backgroundColor,
  };

  return (
    <div className="mx-auto w-full max-w-[1320px] px-4 py-6 sm:px-6" style={{ fontFamily: brand.fontBody, color: fg, backgroundColor: brand.backgroundColor }}>
      <style>{`
        @keyframes jojojRise { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
        .jojoj-rise { animation: jojojRise 200ms ease-in-out both; }
        .jojoj-focus:focus-visible { outline: 2px solid ${accent}; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) { .jojoj-rise { animation: none; } }
      `}</style>

      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1 text-[14px]" style={{ color: muted }}>
        <button type="button" className="jojoj-focus rounded-[4px] underline underline-offset-2" onClick={() => navigate("catalogue")}>jojoj catalogue</button>
        <ChevronRight size={12} aria-hidden="true" />
        <span aria-current="page" style={{ color: fg }}>Overdue loans</span>
      </nav>

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-[62ch]">
          <h1 className="text-[32px] font-semibold leading-tight" style={{ fontFamily: brand.fontHeading }}>Overdue loans</h1>
          <p className="mt-2 text-[16px] leading-relaxed" style={{ color: muted }}>
            Every loan past its due date as of {TODAY}. Fines keep accruing at 0.50 USD per day until the book comes back to the desk.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex min-h-[44px] items-center gap-1.5 text-[14px] tabular-nums" style={{ color: muted }}>
            <Clock size={14} aria-hidden="true" />
            {status === "loading" ? "Refreshing" : "Updated " + stamp}
          </span>
          <Button variant="secondary" className="jojoj-focus min-h-[44px]" onClick={refresh} disabled={status === "loading"}>
            {status === "loading" ? "Refreshing" : "Refresh"}
          </Button>
          <Button className="jojoj-focus min-h-[44px]" style={{ backgroundColor: accent, color: "#ffffff", borderColor: accent }} onClick={exportList}>
            <Download size={14} aria-hidden="true" /> Export for follow-up
          </Button>
        </div>
      </header>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-[14px]">
        <button
          type="button"
          aria-pressed={role === "member"}
          onClick={() => { setRole(role === "member" ? "librarian" : "member"); setToast(null); }}
          className="jojoj-focus inline-flex min-h-[44px] items-center gap-2 px-3 text-[14px] transition-colors duration-150 ease-in-out"
          style={{ ...outline, color: role === "member" ? accent : fg, backgroundColor: role === "member" ? surface : brand.backgroundColor }}
        >
          <Users size={14} aria-hidden="true" />
          {role === "member" ? "Back to librarian view" : "Preview member view"}
        </button>
        <span style={{ color: muted }}>Signed in as Ruth Delacroix, librarian.</span>
      </div>

      {role === "member" ? (
        <section aria-labelledby="denied-heading" className="jojoj-rise mt-6 p-6 sm:p-8" style={{ ...outline, backgroundColor: surface, borderColor: accent }}>
          <div className="flex gap-3">
            <AlertCircle size={20} aria-hidden="true" style={{ color: accent }} className="mt-0.5 shrink-0" />
            <div className="max-w-[60ch]">
              <h2 id="denied-heading" className="text-[24px] font-semibold" style={{ fontFamily: brand.fontHeading }}>Librarians only</h2>
              <p className="mt-2 text-[16px] leading-relaxed" style={{ color: muted }}>
                This report lists other members' names, due dates and fines, so member accounts cannot open it. A librarian can promote your account from the members page if you have joined the desk team.
              </p>
              <p className="mt-2 text-[16px] leading-relaxed" style={{ color: muted }}>
                To check your own due dates and what you owe, open My loans.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Button className="jojoj-focus min-h-[44px]" style={{ backgroundColor: accent, color: "#ffffff", borderColor: accent }} onClick={() => navigate("dashboard")}>Go to my loans</Button>
                <Button variant="secondary" className="jojoj-focus min-h-[44px]" onClick={() => navigate("catalogue")}>Search the catalogue</Button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <React.Fragment>
          {toast ? (
            <div role="status" className="jojoj-rise mt-6 flex items-start justify-between gap-3 px-4 py-3 text-[14px]" style={{ ...outline, backgroundColor: surface, borderColor: "rgba(0, 92, 197, 0.35)" }}>
              <span className="flex items-start gap-2">
                <CheckCircle size={16} aria-hidden="true" style={{ color: accent }} className="mt-0.5" />
                <span>{toast}</span>
              </span>
              <button type="button" aria-label="Dismiss message" className="jojoj-focus rounded-[4px] p-1" onClick={() => setToast(null)}>
                <X size={14} aria-hidden="true" />
              </button>
            </div>
          ) : null}

          <section aria-label="Overdue summary" className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div style={{ ...outline, borderLeft: "3px solid " + accent }}>
              <Stat className="tabular-nums p-4" label="Fines accrued, unpaid" value="$24.50" hint="0.50 USD per day, settled at the desk" />
            </div>
            <div style={outline}>
              <Stat className="tabular-nums p-4" label="Loans overdue" value="8" hint="Across 8 members" />
            </div>
            <div style={outline}>
              <Stat className="tabular-nums p-4" label="Longest overdue" value="16 days" hint="The Overstory, due 21 Nov 2026" />
            </div>
            <div style={outline}>
              <Stat className="tabular-nums p-4" label="Overdue 15 days or more" value="1" hint="Front-desk call recommended" />
            </div>
          </section>

          <section aria-labelledby="ageing-heading" className="mt-4 p-4 sm:p-6" style={outline}>
            <h2 id="ageing-heading" className="text-[20px] font-semibold" style={{ fontFamily: brand.fontHeading }}>How late the books are</h2>
            <div className="mt-4 flex h-2.5 w-full overflow-hidden" style={{ borderRadius: "50px" }} aria-hidden="true">
              {AGEING.map((a) => (
                <div key={a.label} style={{ flexGrow: a.count, backgroundColor: accent, opacity: a.weight, borderRight: "1px solid " + brand.backgroundColor }} />
              ))}
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {AGEING.map((a) => (
                <li key={a.label} className="flex items-start gap-2 text-[14px]">
                  <span className="mt-1 h-3 w-3 shrink-0" style={{ backgroundColor: accent, opacity: a.weight, borderRadius: "4px", border: "1px solid " + hair }} aria-hidden="true" />
                  <span>
                    <span className="block font-medium">{a.label}</span>
                    <span className="block tabular-nums" style={{ color: muted }}>{a.count} {a.count === 1 ? "loan" : "loans"}, {a.fine} accrued</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {status === "error" ? (
            <div role="alert" className="jojoj-rise mt-4 flex flex-wrap items-start justify-between gap-3 px-4 py-3 text-[14px]" style={{ ...outline, borderColor: accent }}>
              <span className="flex max-w-[70ch] items-start gap-2">
                <AlertCircle size={16} aria-hidden="true" style={{ color: accent }} className="mt-0.5" />
                <span>
                  <span className="block font-medium">The fines service did not answer in time.</span>
                  <span className="block" style={{ color: muted }}>Nothing changed. The loans below are the copy read at {stamp}, so a fine may be a day behind.</span>
                </span>
              </span>
              <Button variant="secondary" className="jojoj-focus min-h-[44px]" onClick={refresh}>Try again</Button>
            </div>
          ) : null}

          <section aria-labelledby="table-heading" className="mt-4">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="table-heading" className="text-[20px] font-semibold" style={{ fontFamily: brand.fontHeading }}>Loans past their due date</h2>
              <p className="text-[14px]" style={{ color: muted }}>Search by book or member, filter by how late the loan is. Open a row to see the member and clear a fine.</p>
            </div>
            <div className="tabular-nums transition-opacity duration-150 ease-in-out" style={{ ...outline, opacity: status === "error" ? 0.75 : 1, overflow: "hidden" }}>
              <DataTable
                columns={COLUMNS}
                rows={OVERDUE}
                searchKeys={["book", "member"]}
                filterKey="ageing"
                pageSize={8}
                state={status === "loading" ? "loading" : "ready"}
                emptyText="Nothing is overdue. Every loan on the shelf list is still inside its 14 days."
                onRowClick={() => navigate("members")}
              />
            </div>
          </section>

          <div className="mt-6" style={{ borderTop: "1px solid " + hair }} />
          <footer className="mt-4 flex flex-wrap items-center justify-between gap-3 pb-2 text-[14px]" style={{ color: muted }}>
            <p className="max-w-[70ch]">Fines are paid in person at the desk. A librarian marks the fine paid on the member record, which lifts the borrowing block.</p>
            <Button variant="secondary" className="jojoj-focus min-h-[44px]" onClick={() => navigate("members")}>
              Open members and fines <ChevronRight size={14} aria-hidden="true" />
            </Button>
          </footer>
        </React.Fragment>
      )}
    </div>
  );
}
