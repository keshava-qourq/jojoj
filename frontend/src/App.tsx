import { NavLink, Navigate, Outlet, Route, Routes } from "react-router-dom";

import SignIn from "@/screens/SignIn";
import Catalogue from "@/screens/Catalogue";
import BookDetail from "@/screens/BookDetail";
import Dashboard from "@/screens/Dashboard";
import OverdueReport from "@/screens/OverdueReport";
import Members from "@/screens/Members";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "block rounded-[var(--brand-radius)] px-3 py-2 text-sm font-medium transition-colors",
    isActive ? "bg-[var(--brand-hover)] text-[var(--brand-fg)]" : "text-[var(--brand-fg-muted)]",
  ].join(" ");

// The screens behind sign-in render inside the side menu. Login and the other
// screens shown before sign-in render on their own, with no menu around them.
function Shell() {
  return (
    <div className="flex min-h-screen">
      <aside
        className="w-56 shrink-0 border-r p-4"
        style={{
          backgroundColor: "var(--brand-surface)",
          borderColor: "var(--brand-border)",
        }}
      >
        <p
          className="mb-4 px-3 text-sm font-semibold"
          style={{ fontFamily: "var(--brand-font-heading)" }}
        >
          {"jojoj"}
        </p>
        <nav className="flex flex-col gap-1">
          <NavLink to="/catalogue" className={navLinkClass}>
            {"Catalogue"}
          </NavLink>
          <NavLink to="/book-detail" className={navLinkClass}>
            {"Book record"}
          </NavLink>
          <NavLink to="/dashboard" className={navLinkClass}>
            {"My loans"}
          </NavLink>
          <NavLink to="/overdue-report" className={navLinkClass}>
            {"Overdue loans"}
          </NavLink>
          <NavLink to="/members" className={navLinkClass}>
            {"Members and fines"}
          </NavLink>
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/sign-in" element={<SignIn />} />
      <Route element={<Shell />}>
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/book-detail" element={<BookDetail />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/overdue-report" element={<OverdueReport />} />
        <Route path="/members" element={<Members />} />
      </Route>
      <Route path="*" element={<Navigate to="/sign-in" replace />} />
    </Routes>
  );
}
