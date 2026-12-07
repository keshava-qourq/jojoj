// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Card, CardContent, Input, Label, Checkbox, Tabs } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Search, Check, Package, Calendar, AlertCircle } = Icons;

const PRODUCT = "Jojoj Library";
const BRANCH = "Riverbend branch";

const C = {
  bg: brand.backgroundColor,
  fg: brand.primaryColor,
  muted: "rgba(37, 43, 54, 0.76)",
  line: "rgba(37, 43, 54, 0.14)",
  lineSoft: "rgba(37, 43, 54, 0.08)",
  surface: "rgba(37, 43, 54, 0.03)",
  accent: brand.accentColor,
  accentSoft: "rgba(0, 92, 197, 0.07)",
};

// Emails that already have an account (used for the duplicate check and sign-in).
const REGISTERED = [
  "maya.oyelaran@kestrelmail.com",
  "r.kowalczyk@northline.co",
  "theo.abara@kestrelmail.com",
  "s.hollander@riverbendschools.org",
];

const SLIP = [
  { due: "21 Dec 2026", title: "Pachinko", who: "M. Oyelaran" },
  { due: "18 Dec 2026", title: "The Overstory", who: "R. Kowalczyk" },
  { due: "14 Dec 2026", title: "Braiding Sweetgrass", who: "T. Abara" },
  { due: "09 Dec 2026", title: "Piranesi", who: "L. Nakamura" },
  { due: "07 Dec 2026", title: "The Vanishing Half", who: "Due today", today: true },
];

const RULES = [
  { icon: "Package", text: "3 books on loan at a time" },
  { icon: "Calendar", text: "14 days per loan, due date set the moment you borrow" },
  { icon: "AlertCircle", text: "0.50 USD a day once a book is past its due date" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Screen() {
  const navigate = useNavigate();
  const [mode, setMode] = React.useState("signin");
  const [email, setEmail] = React.useState("maya.oyelaran@kestrelmail.com");
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [errors, setErrors] = React.useState({});
  const [formError, setFormError] = React.useState("");
  const [status, setStatus] = React.useState("idle"); // idle | checking | done
  const [notice, setNotice] = React.useState(true);
  const timer = React.useRef(null);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const busy = status === "checking";
  const register = mode === "register";

  function switchMode(next) {
    clearTimeout(timer.current);
    setMode(next);
    setErrors({});
    setFormError("");
    setStatus("idle");
    setConfirm("");
  }

  function submit(e) {
    e.preventDefault();
    const mail = email.trim().toLowerCase();
    const next = {};

    if (!mail) {
      next.email = register ? "Enter an email we can reach you at." : "Enter the email on your library account.";
    } else if (!EMAIL_RE.test(mail)) {
      next.email = "That is not a full email address. Check for a missing @ or domain.";
    } else if (register && REGISTERED.includes(mail)) {
      next.email = "An account already uses this email.";
    }

    if (register) {
      if (password.length < 8 || !/\d/.test(password)) {
        next.password = "Use at least 8 characters including one number.";
      }
      if (confirm !== password) next.confirm = "Both passwords need to match.";
    } else if (!password) {
      next.password = "Enter your password.";
    }

    setErrors(next);
    setFormError("");
    if (Object.keys(next).length > 0) return;

    setStatus("checking");
    timer.current = setTimeout(() => {
      if (!register && !(REGISTERED.includes(mail) && password.length >= 8)) {
        setStatus("idle");
        setFormError("Email or password is not correct. Try again, or ask the front desk to reset it.");
        return;
      }
      setStatus("done");
    }, 600);
  }

  const fieldStyle = (bad) => ({
    height: 44,
    width: "100%",
    borderRadius: 6,
    border: `1px solid ${bad ? C.accent : C.line}`,
    backgroundColor: C.bg,
    color: C.fg,
    fontSize: 16,
    padding: "0 12px",
  });

  const IconFor = { Package: Icons.Package, Calendar: Icons.Calendar, AlertCircle: Icons.AlertCircle };

  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: C.bg, color: C.fg, fontFamily: brand.fontBody }}>
      <style>{`
        @keyframes jj-rise { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @keyframes jj-spin { to { transform: rotate(360deg); } }
        .jj-rise { animation: jj-rise 200ms ease-in-out both; }
        .jj-spin { animation: jj-spin 600ms linear infinite; }
        .jj-focus:focus-visible { outline: 2px solid ${C.accent}; outline-offset: 2px; border-radius: 6px; }
        .jj-tab button:focus-visible { outline: 2px solid ${C.accent}; outline-offset: 2px; }
        .jj-press { transition: background-color 150ms ease-in-out, border-color 150ms ease-in-out, color 150ms ease-in-out; }
        @media (prefers-reduced-motion: reduce) { .jj-rise, .jj-spin { animation: none !important; } .jj-press { transition: none; } }
      `}</style>

      <div className="mx-auto w-full px-4 sm:px-8" style={{ maxWidth: 1100 }}>
        {/* top bar */}
        <div className="flex items-center justify-between py-6" style={{ borderBottom: `1px solid ${C.lineSoft}` }}>
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center"
              style={{ width: 28, height: 28, borderRadius: 6, backgroundColor: C.fg, color: C.bg, fontSize: 14, fontWeight: 700 }}
            >
              J
            </span>
            <span style={{ fontFamily: brand.fontHeading, fontSize: 16, fontWeight: 600 }}>{PRODUCT}</span>
            <span className="hidden sm:inline" style={{ fontSize: 12, color: C.muted }}>
              {BRANCH}
            </span>
          </div>
          <span style={{ fontSize: 12, color: C.muted }}>Open today until 8pm</span>
        </div>

        <div className="grid gap-10 py-10 sm:py-16 lg:grid-cols-2 lg:gap-16">
          {/* heading */}
          <div className="lg:col-start-1 lg:row-start-1">
            <h1 style={{ fontFamily: brand.fontHeading, fontSize: 32, lineHeight: 1.25, fontWeight: 700, letterSpacing: "-0.01em" }}>
              Sign in, or join the library in a minute.
            </h1>
            <p className="mt-4" style={{ fontSize: 16, lineHeight: 1.6, color: C.muted, maxWidth: "46ch" }}>
              Your loans, due dates and anything you owe sit in one place. Search the catalogue by title, author or ISBN once you are in.
            </p>
          </div>

          {/* auth card */}
          <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <Card style={{ border: `1px solid ${C.line}`, borderRadius: 6, backgroundColor: C.bg, boxShadow: "none" }}>
              <CardContent className="p-0">
                {notice && status !== "done" && (
                  <div
                    className="jj-rise flex items-start gap-3 px-6 py-4"
                    style={{ backgroundColor: C.accentSoft, borderBottom: `1px solid ${C.line}` }}
                  >
                    <Icons.Clock aria-hidden="true" className="h-4 w-4 mt-1 shrink-0" style={{ color: C.accent }} />
                    <p style={{ fontSize: 14, lineHeight: 1.5, color: C.fg }}>
                      Your session ended after 30 minutes without activity. Sign in again to pick up your loans.
                    </p>
                    <button
                      type="button"
                      onClick={() => setNotice(false)}
                      aria-label="Dismiss the session notice"
                      className="jj-focus jj-press ml-auto inline-flex h-8 w-8 shrink-0 items-center justify-center"
                      style={{ borderRadius: 6, color: C.muted }}
                    >
                      <Icons.X aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </div>
                )}

                <div className="p-6">
                  {status === "done" ? (
                    <div className="jj-rise">
                      <Icons.CheckCircle aria-hidden="true" className="h-6 w-6" style={{ color: C.accent }} />
                      <h2 className="mt-4" style={{ fontFamily: brand.fontHeading, fontSize: 20, fontWeight: 600 }}>
                        {register ? "Account created" : "You are signed in"}
                      </h2>
                      <p className="mt-2" style={{ fontSize: 14, lineHeight: 1.6, color: C.muted }}>
                        {register
                          ? `Welcome to ${PRODUCT}. ${email.trim()} is set up as a member, and your session has started.`
                          : `Signed in as ${email.trim()}. Your session stays open for 30 minutes of inactivity.`}
                      </p>
                      <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                        <Button
                          type="button"
                          onClick={() => navigate("dashboard")}
                          className="jj-focus jj-press h-11 w-full sm:w-auto"
                          style={{ backgroundColor: C.accent, color: "#ffffff", borderRadius: 6, fontSize: 14, fontWeight: 600, padding: "0 16px", border: "none" }}
                        >
                          Go to my loans
                        </Button>
                        <Button
                          type="button"
                          onClick={() => navigate("catalogue")}
                          className="jj-focus jj-press h-11 w-full sm:w-auto"
                          style={{ backgroundColor: "transparent", color: C.fg, borderRadius: 6, fontSize: 14, fontWeight: 600, padding: "0 16px", border: `1px solid ${C.line}` }}
                        >
                          Search the catalogue
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="jj-tab">
                        <Tabs
                          tabs={[
                            { key: "signin", label: "Sign in" },
                            { key: "register", label: "Create account" },
                          ]}
                          active={mode}
                          onChange={switchMode}
                        />
                      </div>

                      <h2 className="mt-6" style={{ fontFamily: brand.fontHeading, fontSize: 20, fontWeight: 600 }}>
                        {register ? "Join as a member" : "Welcome back"}
                      </h2>
                      <p className="mt-1" style={{ fontSize: 14, color: C.muted }}>
                        {register
                          ? "A member account lets you borrow up to 3 books at a time."
                          : "Use the email and password you registered with."}
                      </p>

                      {formError && (
                        <div
                          role="alert"
                          className="jj-rise mt-4 flex items-start gap-2 px-4 py-3"
                          style={{ border: `1px solid ${C.accent}`, borderRadius: 6, backgroundColor: C.accentSoft }}
                        >
                          <Icons.AlertCircle aria-hidden="true" className="h-4 w-4 mt-0.5 shrink-0" style={{ color: C.accent }} />
                          <p style={{ fontSize: 14, lineHeight: 1.5 }}>{formError}</p>
                        </div>
                      )}

                      <form onSubmit={submit} noValidate className="mt-6">
                        <div className="mb-4">
                          <Label htmlFor="email" style={{ fontSize: 14, fontWeight: 600, display: "block", marginBottom: 6 }}>
                            Email
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            aria-invalid={errors.email ? "true" : undefined}
                            aria-describedby={errors.email ? "email-error" : undefined}
                            className="jj-focus jj-press"
                            style={fieldStyle(errors.email)}
                          />
                          {errors.email && (
                            <p id="email-error" role="alert" className="mt-2 flex flex-wrap items-center gap-2" style={{ fontSize: 14, color: C.accent }}>
                              <span>{errors.email}</span>
                              {register && errors.email.startsWith("An account") && (
                                <button
                                  type="button"
                                  onClick={() => switchMode("signin")}
                                  className="jj-focus"
                                  style={{ fontWeight: 600, textDecoration: "underline", color: C.accent }}
                                >
                                  Sign in instead
                                </button>
                              )}
                            </p>
                          )}
                        </div>

                        <div className="mb-4">
                          <Label htmlFor="password" style={{ fontSize: 14, fontWeight: 600, display: "block", marginBottom: 6 }}>
                            Password
                          </Label>
                          {register && (
                            <p id="password-rules" className="mb-2" style={{ fontSize: 12, color: C.muted }}>
                              At least 8 characters, including one number. Stored only as a hash, never as text.
                            </p>
                          )}
                          <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            autoComplete={register ? "new-password" : "current-password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            aria-invalid={errors.password ? "true" : undefined}
                            aria-describedby={errors.password ? "password-error" : register ? "password-rules" : undefined}
                            className="jj-focus jj-press"
                            style={fieldStyle(errors.password)}
                          />
                          {errors.password && (
                            <p id="password-error" role="alert" className="mt-2" style={{ fontSize: 14, color: C.accent }}>
                              {errors.password}
                            </p>
                          )}
                        </div>

                        {register && (
                          <div className="mb-4">
                            <Label htmlFor="confirm" style={{ fontSize: 14, fontWeight: 600, display: "block", marginBottom: 6 }}>
                              Repeat password
                            </Label>
                            <Input
                              id="confirm"
                              type={showPassword ? "text" : "password"}
                              autoComplete="new-password"
                              value={confirm}
                              onChange={(e) => setConfirm(e.target.value)}
                              aria-invalid={errors.confirm ? "true" : undefined}
                              aria-describedby={errors.confirm ? "confirm-error" : undefined}
                              className="jj-focus jj-press"
                              style={fieldStyle(errors.confirm)}
                            />
                            {errors.confirm && (
                              <p id="confirm-error" role="alert" className="mt-2" style={{ fontSize: 14, color: C.accent }}>
                                {errors.confirm}
                              </p>
                            )}
                          </div>
                        )}

                        <div className="mb-6 flex items-center gap-2">
                          <Checkbox
                            id="show-password"
                            checked={showPassword}
                            onChange={(e) => setShowPassword(e.target.checked)}
                            className="jj-focus"
                          />
                          <Label htmlFor="show-password" style={{ fontSize: 14, color: C.muted }}>
                            Show password
                          </Label>
                        </div>

                        <Button
                          type="submit"
                          disabled={busy}
                          className="jj-focus jj-press inline-flex h-11 w-full items-center justify-center gap-2"
                          style={{
                            backgroundColor: busy ? "rgba(0, 92, 197, 0.6)" : C.accent,
                            color: "#ffffff",
                            borderRadius: 6,
                            border: "none",
                            fontSize: 16,
                            fontWeight: 600,
                            cursor: busy ? "default" : "pointer",
                          }}
                        >
                          {busy && (
                            <span
                              aria-hidden="true"
                              className="jj-spin inline-block"
                              style={{ width: 16, height: 16, borderRadius: 50, border: "2px solid rgba(255,255,255,0.4)", borderTopColor: "#ffffff" }}
                            />
                          )}
                          {busy ? "Checking your details" : register ? "Create my member account" : "Sign in"}
                        </Button>
                      </form>

                      <p className="mt-4" style={{ fontSize: 12, lineHeight: 1.6, color: C.muted }}>
                        {register
                          ? "New accounts get the Member role. Librarian access is added by a librarian at the front desk."
                          : "Forgot your password? Bring your library card to the front desk and a librarian will reset it."}
                      </p>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            <p className="mt-4" style={{ fontSize: 12, lineHeight: 1.6, color: C.muted }}>
              Staff tools, the overdue report and fine settlement stay with librarian accounts.
            </p>
          </div>

          {/* date-due slip: the signature of this screen */}
          <div className="lg:col-start-1 lg:row-start-2">
            <section aria-labelledby="slip-heading" style={{ border: `1px solid ${C.line}`, borderRadius: 6, maxWidth: 420, backgroundColor: C.surface }}>
              <div className="flex items-baseline justify-between px-4 py-3" style={{ borderBottom: `1px solid ${C.line}` }}>
                <h2 id="slip-heading" style={{ fontFamily: brand.fontHeading, fontSize: 12, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase" }}>
                  Date due
                </h2>
                <span style={{ fontSize: 12, color: C.muted }}>Out this week</span>
              </div>
              <ul>
                {SLIP.map((row, i) => (
                  <li
                    key={row.title}
                    className="flex items-center gap-4 px-4 py-3"
                    style={{ borderTop: i === 0 ? "none" : `1px dashed ${C.line}` }}
                  >
                    <span style={{ fontSize: 14, fontVariantNumeric: "tabular-nums", width: 96, fontWeight: row.today ? 700 : 400, color: row.today ? C.accent : C.fg }}>
                      {row.due}
                    </span>
                    <span className="flex-1 truncate" style={{ fontSize: 14 }}>
                      {row.title}
                    </span>
                    <span style={{ fontSize: 12, color: row.today ? C.accent : C.muted, fontWeight: row.today ? 600 : 400 }}>{row.who}</span>
                  </li>
                ))}
              </ul>
            </section>

            <ul className="mt-8 space-y-3" style={{ maxWidth: 420 }}>
              {RULES.map((rule) => {
                const Ico = IconFor[rule.icon];
                return (
                  <li key={rule.text} className="flex items-start gap-3">
                    <Ico aria-hidden="true" className="h-4 w-4 mt-1 shrink-0" style={{ color: C.fg }} />
                    <span style={{ fontSize: 14, lineHeight: 1.6, color: C.muted, fontVariantNumeric: "tabular-nums" }}>{rule.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div style={{ borderTop: `1px solid ${C.lineSoft}` }} className="flex flex-wrap items-center justify-between gap-2 py-6">
          <span style={{ fontSize: 12, color: C.muted }}>
            {PRODUCT} - {BRANCH}, 14 Marsh Lane. Catalogue updated 7 December 2026.
          </span>
          <span style={{ fontSize: 12, color: C.muted }}>Works the same on a phone or at the desk.</span>
        </div>
      </div>
    </div>
  );
}
