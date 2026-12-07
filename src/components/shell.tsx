"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  LogOut,
  Menu,
  Search,
  X,
} from "lucide-react";
import { sections, searchItems } from "@/lib/content";
import { NavIcon } from "./icons";
import { logOut } from "@/app/actions";

export function Shell({
  children,
  name,
}: {
  children: React.ReactNode;
  name: string;
}) {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
  const results = query.trim()
    ? searchItems.filter((i) =>
        `${i.title} ${i.category}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      )
    : [];
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <aside
        id="studio-navigation"
        className={`sidebar ${menu ? "is-open" : ""}`}
      >
        <Link
          href="/dashboard"
          className="wordmark"
          onClick={() => setMenu(false)}
        >
          KYA<span>LAULIMA</span>
        </Link>
        <p className="nav-label">YOUR STUDIO</p>
        <nav aria-label="Main navigation">
          {sections.map((s) => (
            <Link
              key={s.slug}
              href={`/${s.slug}`}
              aria-current={path === `/${s.slug}` ? "page" : undefined}
              onClick={() => {
                setMenu(false);
                setSearchOpen(false);
              }}
            >
              <NavIcon name={s.icon} />
              <span>{s.title}</span>
              {path === `/${s.slug}` && <span className="nav-dot" />}
            </Link>
          ))}
        </nav>
        <div className="sidebar-note">
          <span className="note-symbol">✳</span>
          <p>
            Many hands.
            <br />
            <strong>One shared purpose.</strong>
          </p>
          <span className="note-caption">THE SPIRIT OF LAULIMA</span>
        </div>
        <div className="sidebar-footer">
          <span className="avatar">{initials}</span>
          <div>
            <strong>{name}</strong>
            <span>Review account</span>
          </div>
          <form action={logOut}>
            <button
              className="icon-button"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut size={18} />
            </button>
          </form>
        </div>
      </aside>
      {menu && (
        <button
          className="menu-overlay"
          aria-label="Close navigation"
          onClick={() => setMenu(false)}
        />
      )}
      <div className="workspace">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              className="icon-button mobile-menu"
              aria-label="Open navigation"
              aria-controls="studio-navigation"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              <Menu size={20} />
            </button>
            <span>Our intranet</span>
            <span className="slash">/</span>
            <strong>
              {sections.find((s) => path === `/${s.slug}`)?.title ?? "Home"}
            </strong>
          </div>
          <div className="topbar-actions">
            <div className="global-search">
              <Search size={16} />
              <label className="sr-only" htmlFor="global-search">
                Search the intranet
              </label>
              <input
                id="global-search"
                placeholder="Search the intranet…"
                value={query}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchOpen(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSearchOpen(false);
                }}
                autoComplete="off"
              />
              <span className="search-hint">Search</span>
              {searchOpen && query.trim() && (
                <div className="search-results">
                  <div className="search-results-heading">
                    <span>{results.length} results</span>
                    <button
                      aria-label="Close search results"
                      className="icon-button"
                      onClick={() => setSearchOpen(false)}
                    >
                      <X size={16} />
                    </button>
                  </div>
                  {results.length ? (
                    results.map((r, i) => (
                      <Link
                        href={r.href}
                        key={i}
                        onClick={() => {
                          setSearchOpen(false);
                          setQuery("");
                        }}
                      >
                        <div>
                          <strong>{r.title}</strong>
                          <span>{r.category}</span>
                        </div>
                        <ArrowUpRight size={16} />
                      </Link>
                    ))
                  ) : (
                    <p>No results. Try “timesheets” or “people”.</p>
                  )}
                </div>
              )}
            </div>
            <span className="topbar-review">Review build</span>
            <span className="avatar small">{initials}</span>
            <ChevronDown size={14} className="profile-chevron" />
          </div>
        </header>
        <main id="main-content" className="main-content" tabIndex={-1}>
          {children}
        </main>
        <footer className="app-footer">
          <span>KYA · Laulima</span>
          <span>
            Initial review · All names, events, and documents are sample
            content.
          </span>
          <span>Better, together.</span>
        </footer>
      </div>
    </div>
  );
}
