// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataTable, DataForm, DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Label, Select, Badge, Separator, Tabs, Stat, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Plus, Clock, Trash, Edit, ArrowLeft, AlertCircle, CheckCircle } = Icons;

// Book record: one title's details, availability and borrowing, plus librarian record editing.
const HAIR = "rgba(37,43,54,0.14)";
const MUTED = "rgba(37,43,54,0.74)";
const FAINT = "rgba(37,43,54,0.05)";
const ACCENT_TINT = "rgba(0,92,197,0.08)";

const TODAY = new Date(2026, 11, 7);
const DUE = new Date(2026, 11, 21);
const fmtDate = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const INITIAL_BOOK = {
  id: "BK-4417",
  title: "The Overstory",
  author: "Richard Powers",
  isbn: "9780393635522",
  total_copies: 6,
  available_copies: 2,
  shelf: "Fiction, aisle 4",
  created_at: "12 Mar 2025",
};

const INITIAL_LOANS = [
  { id: "LN-2291", member: "Amara Okonkwo", borrowed_at: "20 Nov 2026", due_date: "4 Dec 2026", status: "Overdue" },
  { id: "LN-2304", member: "Tomas Lindqvist", borrowed_at: "28 Nov 2026", due_date: "12 Dec 2026", status: "On loan" },
  { id: "LN-2310", member: "Dervla Byrne", borrowed_at: "1 Dec 2026", due_date: "15 Dec 2026", status: "On loan" },
  { id: "LN-2316", member: "Hugo Marchetti", borrowed_at: "5 Dec 2026", due_date: "19 Dec 2026", status: "On loan" },
];

const LOAN_COLUMNS = [
  { key: "id", label: "Loan" },
  { key: "member", label: "Member" },
  { key: "borrowed_at", label: "Borrowed" },
  { key: "due_date", label: "Due" },
  { key: "status", label: "Status" },
];

const BOOK_FIELDS = [
  { key: "title", label: "Title", required: true, placeholder: "Bewilderment" },
  { key: "author", label: "Author", required: true, placeholder: "Richard Powers" },
  { key: "isbn", label: "ISBN", required: true, placeholder: "9781785152634" },
  { key: "total_copies", label: "Total copies", type: "number", required: true, placeholder: "3" },
];

const ROLE_OPTIONS = [
  { value: "member", label: "Member (Dervla Byrne)" },
  { value: "librarian", label: "Librarian (Ruth Vance)" },
];

const TABS = [
  { key: "record", label: "Book details" },
  { key: "edit", label: "Edit record" },
  { key: "add", label: "Add a book" },
];

function Field({ label, children }) {
  return (
    <div className="py-3 flex flex-wrap items-baseline justify-between gap-2" style={{ borderTop: "1px solid " + HAIR }}>
      <dt className="text-xs" style={{ color: MUTED }}>{label}</dt>
      <dd className="text-sm font-medium" style={{ fontVariantNumeric: "tabular-nums" }}>{children}</dd>
    </div>
  );
}

export default function Screen() {
  const navigate = useNavigate();
  const [pageState, setPageState] = React.useState("ready");
  const [role, setRole] = React.useState("member");
  const [tab, setTab] = React.useState("record");
  const [book, setBook] = React.useState(INITIAL_BOOK);
  const [loans, setLoans] = React.useState(INITIAL_LOANS);
  const [activeLoans, setActiveLoans] = React.useState(2);
  const [borrowed, setBorrowed] = React.useState(false);
  const [editMsg, setEditMsg] = React.useState(null);
  const [added, setAdded] = React.useState([]);
  const [removeState, setRemoveState] = React.useState("idle");
  const [removed, setRemoved] = React.useState(false);

  const onLoan = book.total_copies - book.available_copies;
  const canBorrow = !borrowed && book.available_copies > 0 && activeLoans < 3;

  function borrow() {
    if (!canBorrow) return;
    setBook({ ...book, available_copies: book.available_copies - 1 });
    setLoans([{ id: "LN-2331", member: "Dervla Byrne (you)", borrowed_at: fmtDate(TODAY), due_date: fmtDate(DUE), status: "On loan" }, ...loans]);
    setActiveLoans(activeLoans + 1);
    setBorrowed(true);
  }

  function saveRecord(values) {
    const total = Number(values.total_copies);
    if (!Number.isFinite(total) || total < 1) {
      setEditMsg({ kind: "error", text: "Total copies must be at least 1. Nothing was saved." });
      return;
    }
    if (total < onLoan) {
      setEditMsg({ kind: "error", text: onLoan + " copies are on loan, so the total cannot go below " + onLoan + ". Your changes are still in the form." });
      return;
    }
    const delta = total - book.total_copies;
    setBook({ ...book, title: values.title, author: values.author, isbn: values.isbn, total_copies: total, available_copies: book.available_copies + delta });
    setEditMsg({ kind: "ok", text: "Record saved. Available copies moved to " + (book.available_copies + delta) + " of " + total + "." });
  }

  function addBook(values) {
    const total = Math.max(1, Number(values.total_copies) || 1);
    setAdded((prev) => [{
      id: "BK-" + (4418 + prev.length),
      title: values.title,
      subtitle: values.author,
      meta: "ISBN " + values.isbn + "  Â·  " + total + " of " + total + " available",
      badge: "No copies on loan",
    }, ...prev]);
  }

  const headerActions = (
    <div className="flex flex-wrap items-end gap-3">
      <div>
        <Label htmlFor="role-view" className="text-xs" style={{ color: MUTED }}>View this record as</Label>
        <Select id="role-view" value={role} onChange={(e) => { setRole(e.target.value); setTab("record"); setRemoveState("idle"); }} options={ROLE_OPTIONS} className="mt-1 w-[240px]" />
      </div>
      <Button variant="secondary" className="jj-focus h-11" onClick={() => navigate("catalogue")}>
        <ArrowLeft size={14} aria-hidden="true" /> Back to catalogue
      </Button>
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-[1320px] p-4 md:p-6" style={{ backgroundColor: brand.backgroundColor, color: brand.neutralColor, fontFamily: brand.fontBody }}>
      <style>{`
        @keyframes jjRise { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        .jj-rise { animation: jjRise 200ms ease-in-out both; }
        .jj-focus:focus-visible { outline: 2px solid ${brand.accentColor}; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) { .jj-rise { animation: none; } }
      `}</style>

      <header className="flex flex-wrap items-start justify-between gap-4 pb-4" style={{ borderBottom: "1px solid " + HAIR }}>
        <div>
          <p className="text-xs" style={{ color: MUTED }}>Catalogue record {book.id}</p>
          <h1 className="mt-1 text-[32px] leading-tight font-semibold" style={{ fontFamily: brand.fontHeading }}>{book.title}</h1>
          <p className="mt-1 text-base" style={{ color: MUTED }}>{book.author}</p>
        </div>
        {headerActions}
      </header>

      {pageState === "loading" ? (
        <div aria-busy="true" className="mt-4 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((i) => <div key={i} className="h-24 animate-pulse" style={{ backgroundColor: FAINT, border: "1px solid " + HAIR, borderRadius: brand.radius }} />)}
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="h-72 animate-pulse lg:col-span-2" style={{ backgroundColor: FAINT, border: "1px solid " + HAIR, borderRadius: brand.radius }} />
            <div className="h-72 animate-pulse" style={{ backgroundColor: FAINT, border: "1px solid " + HAIR, borderRadius: brand.radius }} />
          </div>
          <p className="text-sm" style={{ color: MUTED }}>Reading copy counts for {book.id}.</p>
        </div>
      ) : pageState === "error" ? (
        <Card className="mt-4" style={{ borderColor: HAIR, borderRadius: brand.radius }}>
          <CardContent className="pt-4">
            <div className="flex items-start gap-3">
              <AlertCircle size={18} aria-hidden="true" style={{ color: brand.accentColor }} className="mt-1 shrink-0" />
              <div>
                <h2 className="text-xl font-semibold">Copy counts did not load</h2>
                <p className="mt-1 text-sm" style={{ color: MUTED }}>The catalogue service did not answer for record {book.id}. Nothing was changed, and no loan was created.</p>
                <Button className="jj-focus mt-3 h-11" style={{ backgroundColor: brand.accentColor, color: brand.backgroundColor }} onClick={() => setPageState("ready")}>Load the record again</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : removed ? (
        <div className="mt-6">
          <Empty title="Record removed from the catalogue" description={book.title + " no longer appears in search results. Members with a copy in hand keep their loan until it is returned."} action={<Button className="jj-focus h-11" style={{ backgroundColor: brand.accentColor, color: brand.backgroundColor }} onClick={() => navigate("catalogue")}>Go to the catalogue</Button>} />
        </div>
      ) : (
        <>
          <section className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Copy summary">
            <Stat label="Available now" value={String(book.available_copies)} hint={book.available_copies === 0 ? "No copy to borrow" : "Ready to borrow today"} />
            <Stat label="Total copies" value={String(book.total_copies)} hint={"Shelved in " + book.shelf} />
            <Stat label="Out on loan" value={String(onLoan)} hint={loans.some((l) => l.status === "Overdue") ? "1 copy overdue" : "All copies within term"} />
            <Stat label="Loan length" value="14 days" hint={"Borrow today, due " + fmtDate(DUE)} />
          </section>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              {role === "librarian" && (
                <Tabs tabs={TABS} active={tab} onChange={(k) => { setTab(k); setEditMsg(null); setRemoveState("idle"); }} className="mb-4" />
              )}

              {(role === "member" || tab === "record") && (
                <Card style={{ borderColor: HAIR, borderRadius: brand.radius }}>
                  <CardHeader>
                    <CardTitle>Record</CardTitle>
                    <CardDescription>Entered by hand by library staff. No external catalogue is used.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <dl>
                      <Field label="Title">{book.title}</Field>
                      <Field label="Author">{book.author}</Field>
                      <Field label="ISBN">{book.isbn}</Field>
                      <Field label="Total copies">{book.total_copies}</Field>
                      <Field label="Available copies">{book.available_copies} of {book.total_copies}</Field>
                      <Field label="Added to catalogue">{book.created_at}</Field>
                    </dl>

                    <h3 className="mt-4 text-sm font-semibold">Copy ledger</h3>
                    <p className="mt-1 text-xs" style={{ color: MUTED }}>Each physical copy and where it is right now.</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {Array.from({ length: book.total_copies }).map((_, i) => {
                        const out = i < onLoan;
                        return (
                          <li key={i} className="jj-rise w-[92px] px-2 py-2" style={{ border: "1px solid " + HAIR, borderRadius: 4, backgroundColor: out ? FAINT : ACCENT_TINT }}>
                            <span className="block text-xs" style={{ color: MUTED, fontVariantNumeric: "tabular-nums" }}>Copy {i + 1}</span>
                            <span className="block text-sm font-medium" style={{ color: out ? brand.neutralColor : brand.accentColor }}>{out ? "On loan" : "Available"}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </CardContent>
                  {role === "librarian" && (
                    <CardFooter className="flex flex-wrap items-center gap-3">
                      <Button variant="secondary" className="jj-focus h-11" onClick={() => setTab("edit")}>
                        <Edit size={14} aria-hidden="true" /> Edit record
                      </Button>
                      <Button variant="secondary" className="jj-focus h-11" onClick={() => setRemoveState(onLoan > 0 ? "blocked" : "confirm")}>
                        <Trash size={14} aria-hidden="true" /> Remove book
                      </Button>
                    </CardFooter>
                  )}
                </Card>
              )}

              {role === "librarian" && tab === "record" && removeState !== "idle" && (
                <div className="jj-rise mt-4 p-4" style={{ border: "1px solid " + HAIR, borderRadius: brand.radius, backgroundColor: FAINT }} role="alertdialog" aria-label="Remove this book">
                  {removeState === "blocked" ? (
                    <>
                      <h3 className="text-base font-semibold">This book cannot be removed yet</h3>
                      <p className="mt-1 text-sm" style={{ color: MUTED }}>{onLoan} copies are still with members. Remove the record once every copy has been returned.</p>
                      <Button variant="secondary" className="jj-focus mt-3 h-11" onClick={() => setRemoveState("idle")}>Keep the record</Button>
                    </>
                  ) : (
                    <>
                      <h3 className="text-base font-semibold">Remove {book.title} from the catalogue?</h3>
                      <p className="mt-1 text-sm" style={{ color: MUTED }}>No copies are on loan, so the record can go. Members will stop seeing it in search straight away.</p>
                      <div className="mt-3 flex gap-2">
                        <Button className="jj-focus h-11" style={{ backgroundColor: brand.primaryColor, color: brand.backgroundColor }} onClick={() => { setRemoved(true); setRemoveState("idle"); }}>Remove book</Button>
                        <Button variant="secondary" className="jj-focus h-11" onClick={() => setRemoveState("idle")}>Cancel</Button>
                      </div>
                    </>
                  )}
                </div>
              )}

              {role === "librarian" && tab === "record" && (
                <section className="mt-4" aria-label="Copies on loan">
                  <h2 className="text-xl font-semibold">Copies on loan</h2>
                  <p className="mt-1 mb-3 text-sm" style={{ color: MUTED }}>Who holds a copy of this title and when it is due back.</p>
                  <DataTable columns={LOAN_COLUMNS} rows={loans} searchKeys={["member", "id"]} filterKey="status" pageSize={5} state={loans.length ? "ready" : "empty"} emptyText="Every copy of this title is on the shelf." />
                </section>
              )}

              {role === "librarian" && tab === "edit" && (
                <Card style={{ borderColor: HAIR, borderRadius: brand.radius }}>
                  <CardHeader>
                    <CardTitle>Edit this record</CardTitle>
                    <CardDescription>Changing the total adjusts available copies by the same amount, so copies on loan stay accounted for.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {editMsg && (
                      <p className="jj-rise mb-4 flex items-start gap-2 p-3 text-sm" role="status" style={{ border: "1px solid " + HAIR, borderRadius: 4, backgroundColor: editMsg.kind === "ok" ? ACCENT_TINT : FAINT }}>
                        {editMsg.kind === "ok" ? <CheckCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0" style={{ color: brand.accentColor }} /> : <AlertCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />}
                        <span>{editMsg.text}</span>
                      </p>
                    )}
                    <DataForm fields={BOOK_FIELDS} submitLabel="Save record" defaultValues={{ title: book.title, author: book.author, isbn: book.isbn, total_copies: book.total_copies }} onSubmit={saveRecord} />
                  </CardContent>
                </Card>
              )}

              {role === "librarian" && tab === "add" && (
                <Card style={{ borderColor: HAIR, borderRadius: brand.radius }}>
                  <CardHeader>
                    <CardTitle>Add a book to the catalogue</CardTitle>
                    <CardDescription>All four fields are typed in by hand. Available copies start equal to the total.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <DataForm fields={BOOK_FIELDS} submitLabel="Add book" successMessage="Book added. Available copies match the total you entered." onSubmit={addBook} />
                    <h3 className="mt-6 mb-2 text-sm font-semibold">Added in this session</h3>
                    <DataList items={added} state={added.length ? "ready" : "empty"} emptyText="Nothing added yet. The books you enter above appear here with their copy counts." actions={[{ key: "remove", label: "Remove" }]} onAction={(key, item) => key === "remove" && setAdded((prev) => prev.filter((b) => b.id !== item.id))} />
                  </CardContent>
                </Card>
              )}
            </div>

            <aside className="lg:col-span-1">
              <Card style={{ borderColor: HAIR, borderRadius: brand.radius }}>
                <CardHeader>
                  <CardTitle>Availability</CardTitle>
                  <CardDescription>{book.author}, ISBN {book.isbn}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-[32px] font-semibold leading-none" style={{ fontVariantNumeric: "tabular-nums", color: book.available_copies > 0 ? brand.accentColor : brand.neutralColor }}>
                    {book.available_copies} <span className="text-base font-normal" style={{ color: MUTED }}>of {book.total_copies} available</span>
                  </p>
                  <p className="mt-2 text-sm">
                    <Badge variant={book.available_copies > 0 ? "default" : "danger"}>{book.available_copies > 0 ? "On the shelf" : "All copies out"}</Badge>
                  </p>

                  {role === "member" ? (
                    <div className="mt-4">
                      {borrowed ? (
                        <div className="jj-rise p-3" role="status" style={{ border: "1px solid " + HAIR, borderRadius: 4, backgroundColor: ACCENT_TINT }}>
                          <p className="flex items-center gap-2 text-sm font-medium"><CheckCircle size={16} aria-hidden="true" style={{ color: brand.accentColor }} /> Borrowed, due {fmtDate(DUE)}</p>
                          <p className="mt-1 text-sm" style={{ color: MUTED }}>You now have {activeLoans} of 3 books out.</p>
                          <Button variant="secondary" className="jj-focus mt-3 h-11 w-full" onClick={() => navigate("dashboard")}>See my loans</Button>
                        </div>
                      ) : (
                        <>
                          <Button className="jj-focus h-11 w-full text-base" disabled={!canBorrow} style={canBorrow ? { backgroundColor: brand.accentColor, color: brand.backgroundColor } : undefined} onClick={borrow}>
                            Borrow this copy
                          </Button>
                          <p className="mt-2 flex items-start gap-2 text-sm" style={{ color: MUTED }}>
                            <Clock size={14} aria-hidden="true" className="mt-0.5 shrink-0" />
                            {canBorrow
                              ? "14 day loan. Due back " + fmtDate(DUE) + "."
                              : book.available_copies === 0
                                ? "Every copy is with a member. There are no holds, so check back once one is returned."
                                : "You have 3 books out, which is the limit. Return one to borrow this."}
                          </p>
                        </>
                      )}
                      <Separator className="my-4" />
                      <p className="text-sm" style={{ fontVariantNumeric: "tabular-nums", color: MUTED }}>Your active loans: {activeLoans} of 3</p>
                      <p className="mt-3 text-xs" style={{ color: MUTED }}>Editing a book record is for librarians. Ask at the desk, or email the catalogue team, if a detail here is wrong.</p>
                    </div>
                  ) : (
                    <div className="mt-4">
                      <p className="text-sm" style={{ color: MUTED }}>Borrowing happens from a member account. As a librarian you keep the record and the copy counts right.</p>
                      <Button variant="secondary" className="jj-focus mt-3 h-11 w-full" onClick={() => setTab("edit")}><Edit size={14} aria-hidden="true" /> Edit copy counts</Button>
                      <Button variant="secondary" className="jj-focus mt-2 h-11 w-full" onClick={() => setTab("add")}><Plus size={14} aria-hidden="true" /> Add another book</Button>
                      <Separator className="my-4" />
                      <p className="text-sm" style={{ color: MUTED }}>Last change: copy count set to {book.total_copies} by Ruth Vance.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </aside>
          </div>
        </>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3 pt-3 text-xs" style={{ borderTop: "1px solid " + HAIR, color: MUTED }}>
        <span>Preview this record as:</span>
        {[{ k: "ready", l: "Loaded" }, { k: "loading", l: "Loading" }, { k: "error", l: "Service down" }].map((s) => (
          <button key={s.k} type="button" className="jj-focus underline underline-offset-2" style={{ color: pageState === s.k ? brand.accentColor : MUTED }} aria-pressed={pageState === s.k} onClick={() => { setPageState(s.k); setRemoved(false); }}>{s.l}</button>
        ))}
      </div>
    </div>
  );
}
