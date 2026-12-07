// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Card, CardContent, Tabs, Stat } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Search, Check, X, Bell, Calendar, Clock, AlertCircle, CheckCircle } = Icons;

const MEMBER = { name: "Amara Okonkwo", activeLoans: 2, outstandingFine: 0 };

const LOAN_LIMIT = 3;
const DUE_DATE = "21 Dec 2026";

const BOOKS = [
  { id: "bk-4417", title: "The Covenant of Water", author: "Abraham Verghese", isbn: "9780802162175", total: 4, available: 2 },
  { id: "bk-2093", title: "Klara and the Sun", author: "Kazuo Ishiguro", isbn: "9780571364909", total: 3, available: 0 },
  { id: "bk-7781", title: "Braiding Sweetgrass", author: "Robin Wall Kimmerer", isbn: "9781571313560", total: 5, available: 3 },
  { id: "bk-1156", title: "Project Hail Mary", author: "Andy Weir", isbn: "9780593135204", total: 6, available: 1 },
  { id: "bk-3320", title: "The Bell Jar", author: "Sylvia Plath", isbn: "9780571268863", total: 2, available: 2 },
  { id: "bk-9042", title: "Thinking, Fast and Slow", author: "Daniel Kahneman", isbn: "9780374533557", total: 3, available: 0 },
  { id: "bk-6614", title: "A Fine Balance", author: "Rohinton Mistry", isbn: "9781400030651", total: 2, available: 1 },
  { id: "bk-5508", title: "Piranesi", author: "Susanna Clarke", isbn: "9781635575637", total: 4, available: 4 },
];

const INK = "#24292e";
const ACCENT = "#005cc5";
const LINE = "rgba(37,43,54,0.14)";
const MUTED = "rgba(37,43,54,0.68)";
const ACCENT_WASH = "rgba(0,92,197,0.07)";
const INK_WASH = "rgba(37,43,54,0.05)";

const Notice = ({ tone, heading, body, onDismiss }) => (
  <div
    role={tone === "ok" ? "status" : "alert"}
    className="jojoj-enter flex items-start gap-3 border p-3"
    style={{
      borderRadius: 6,
      borderColor: tone === "ok" ? "rgba(0,92,197,0.35)" : LINE,
      backgroundColor: tone === "ok" ? ACCENT_WASH : INK_WASH,
      borderLeftWidth: 4,
      borderLeftColor: tone === "ok" ? ACCENT : INK,
    }}
  >
    <span aria-hidden="true" style={{ color: tone === "ok" ? ACCENT : INK, marginTop: 1 }}>
      {tone === "ok" ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
    </span>
    <div className="min-w-0 flex-1">
      <p className="text-sm font-semibold" style={{ color: INK }}>{heading}</p>
      <p className="text-sm" style={{ color: MUTED, lineHeight: 1.5 }}>{body}</p>
    </div>
    <button
      type="button"
      onClick={onDismiss}
      aria-label="Dismiss this message"
      className="shrink-0 inline-flex h-9 w-9 items-center justify-center focus-visible:outline-none focus-visible:ring-2"
      style={{ borderRadius: 6, color: MUTED, ["--tw-ring-color"]: ACCENT }}
    >
      <X size={16} aria-hidden="true" />
    </button>
  </div>
);

export default function Screen() {
  const navigate = useNavigate();
  const [books, setBooks] = React.useState(BOOKS);
  const [tab, setTab] = React.useState("all");
  const [loanCount, setLoanCount] = React.useState(MEMBER.activeLoans);
  const [fine] = React.useState(MEMBER.outstandingFine);
  const [notice, setNotice] = React.useState(null);
  const [listState, setListState] = React.useState("ready");
  const [checkedAt, setCheckedAt] = React.useState("09:14 today");

  React.useEffect(() => {
    if (listState !== "loading") return undefined;
    const t = setTimeout(() => {
      setListState("ready");
      setCheckedAt("just now");
    }, 600);
    return () => clearTimeout(t);
  }, [listState]);

  const onShelf = books.filter((b) => b.available > 0);
  const allOut = books.filter((b) => b.available === 0);
  const copiesOnShelf = books.reduce((sum, b) => sum + b.available, 0);
  const visible = tab === "shelf" ? onShelf : tab === "out" ? allOut : books;

  const items = visible.map((b) => ({
    id: b.id,
    title: b.title,
    subtitle: b.author,
    meta:
      "ISBN " + b.isbn + ", " + b.available + " of " + b.total +
      (b.available === 1 ? " copy on the shelf" : " copies on the shelf"),
    badge: b.available > 0 ? b.available + " available" : "All copies on loan",
  }));

  const borrow = (item) => {
    const book = books.find((b) => b.id === item.id);
    if (!book) return;
    if (fine > 0) {
      setNotice({
        tone: "blocked",
        heading: "Not borrowed: clear your fine first",
        body:
          "You owe " + fine.toFixed(2) + " USD. Pay at the front desk and a librarian will clear it, then you can borrow again.",
      });
      return;
    }
    if (loanCount >= LOAN_LIMIT) {
      setNotice({
        tone: "blocked",
        heading: "Not borrowed: you have 3 books out",
        body: "Three is the limit. Return one book to free a slot, then borrow " + book.title + ".",
      });
      return;
    }
    if (book.available < 1) {
      setNotice({
        tone: "blocked",
        heading: "Not borrowed: every copy of " + book.title + " is out",
        body: "There are no holds or reservations. Search again once a copy comes back to the shelf.",
      });
      return;
    }
    setBooks((prev) => prev.map((b) => (b.id === book.id ? { ...b, available: b.available - 1 } : b)));
    setLoanCount((n) => n + 1);
    setNotice({
      tone: "ok",
      heading: "Borrowed " + book.title,
      body: "Due back " + DUE_DATE + ", 14 days from today. It is now on your loans list.",
    });
  };

  const slotsUsed = loanCount;

  return (
    <div className="mx-auto w-full px-4 py-6" style={{ maxWidth: 1320, backgroundColor: "#ffffff", fontFamily: brand.fontBody, color: INK }}>
      <style>{`
        @keyframes jojojIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
        .jojoj-enter { animation: jojojIn 200ms ease-in-out; }
        @media (prefers-reduced-motion: reduce) { .jojoj-enter { animation: none; } }
      `}</style>

      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-semibold" style={{ fontSize: 32, fontFamily: brand.fontHeading, letterSpacing: "-0.01em" }}>
            Catalogue
          </h1>
          <p className="mt-1" style={{ fontSize: 14, color: MUTED }}>
            Search by title, author or ISBN, then borrow a copy that is on the shelf.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 border px-3 py-2" style={{ borderRadius: 6, borderColor: LINE }}>
            <span aria-hidden="true" className="flex items-end gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    width: 8,
                    height: i < slotsUsed ? 28 : 20,
                    borderRadius: 4,
                    border: "1px solid " + (i < slotsUsed ? ACCENT : LINE),
                    backgroundColor: i < slotsUsed ? ACCENT : "transparent",
                    transition: "height 150ms ease-in-out, background-color 150ms ease-in-out",
                  }}
                />
              ))}
            </span>
            <span style={{ fontSize: 12, color: MUTED, lineHeight: 1.4 }}>
              Loan slots
              <br />
              <strong style={{ fontSize: 14, color: INK, fontVariantNumeric: "tabular-nums" }}>{slotsUsed} of 3 used</strong>
            </span>
          </div>
          <Button
            variant="outline"
            onClick={() => navigate("dashboard")}
            style={{ borderRadius: 6, minHeight: 44 }}
          >
            <Calendar size={14} aria-hidden="true" /> My loans
          </Button>
        </div>
      </header>

      <Card className="mt-4 border" style={{ borderRadius: 6, borderColor: LINE, boxShadow: "none" }}>
        <CardContent className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-3" style={{ fontVariantNumeric: "tabular-nums" }}>
          <Stat label="Books out to you" value={slotsUsed + " of 3"} hint={slotsUsed >= 3 ? "Limit reached, return one to borrow" : 3 - slotsUsed + " slot(s) free"} />
          <div className="sm:border-l sm:pl-4" style={{ borderColor: LINE }}>
            <Stat label="Outstanding fine" value={fine.toFixed(2) + " USD"} hint={fine > 0 ? "Settle at the desk to borrow again" : "Nothing is blocking your borrowing"} />
          </div>
          <div className="sm:border-l sm:pl-4" style={{ borderColor: LINE }}>
            <Stat label="Copies on the shelf" value={String(copiesOnShelf)} hint={"Across " + books.length + " titles in the catalogue"} />
          </div>
        </CardContent>
      </Card>

      {notice ? (
        <div className="mt-4">
          <Notice tone={notice.tone} heading={notice.heading} body={notice.body} onDismiss={() => setNotice(null)} />
        </div>
      ) : null}

      <section className="mt-6" aria-labelledby="results-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="results-heading" className="font-semibold" style={{ fontSize: 20, fontFamily: brand.fontHeading }}>
              Shelf results
            </h2>
            <p className="mt-1 flex items-center gap-2" style={{ fontSize: 12, color: MUTED }}>
              <Clock size={12} aria-hidden="true" />
              <span>Copy counts checked {checkedAt}</span>
            </p>
          </div>
          <Button
            variant="ghost"
            onClick={() => setListState("loading")}
            disabled={listState === "loading"}
            style={{ borderRadius: 6, minHeight: 44, color: ACCENT }}
          >
            {listState === "loading" ? "Checking the shelf" : "Check copy counts"}
          </Button>
        </div>

        <div className="mt-3">
          <Tabs
            tabs={[
              { key: "all", label: "All titles (" + books.length + ")" },
              { key: "shelf", label: "On the shelf (" + onShelf.length + ")" },
              { key: "out", label: "All copies out (" + allOut.length + ")" },
            ]}
            active={tab}
            onChange={setTab}
          />
        </div>

        <div className="mt-4">
          <DataList
            items={items}
            layout="rows"
            searchable
            state={listState}
            emptyText={
              tab === "out"
                ? "Every title has a copy on the shelf right now, so nothing is fully out on loan."
                : tab === "shelf"
                ? "No copies are on the shelf for this search. Try the full catalogue, or come back after the next return."
                : "No book matches that title, author or ISBN. Try fewer words, or paste the 13-digit ISBN."
            }
            actions={[{ key: "borrow", label: "Borrow" }]}
            onAction={(key, item) => {
              if (key === "borrow") borrow(item);
            }}
            onItemClick={(item) => navigate("book-detail")}
          />
        </div>
      </section>

      <p className="mt-6 border-t pt-4" style={{ borderColor: LINE, fontSize: 12, color: MUTED }}>
        Loans run for 14 days. A late return adds 0.50 USD per day to your account, and an unpaid fine pauses borrowing until a librarian clears it at the desk.
      </p>
    </div>
  );
}
