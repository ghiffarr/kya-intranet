"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ArrowUpRight,
  Menu,
  Search,
  X,
} from "lucide-react";
import { sections, searchItems } from "@/lib/content";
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
              <span>{s.title}</span>
            </Link>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div>
            <strong>{name}</strong>
          </div>
          <form action={logOut}>
            <button
              className="icon-button"
              aria-label="Sign out"
              title="Sign out"
            >
              Sign out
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
                    <p>No results.</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </header>
        <main id="main-content" className="main-content" tabIndex={-1}>
          {children}
        </main>
      </div>
    </div>
  );
}
