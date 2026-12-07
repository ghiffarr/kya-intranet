"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  Search,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { resources, people, events, protocols } from "@/lib/content";
import { DetailDialog } from "./detail-dialog";
const steps = [
  "Open the timesheet for the current pay period.",
  "Confirm the project, phase, and activity before entering hours.",
  "Review your entries and follow your team’s submission instructions.",
];
export function SectionContent({ section }: { section: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [checked, setChecked] = useState<number[]>([]);
  if (section === "resources")
    return (
      <>
        <div className="filter-bar">
          <label className="filter-search">
            <Search size={18} />
            <span className="sr-only">Search resources</span>
            <input
              placeholder="Search resources…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <label>
            <span className="sr-only">Resource category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>All categories</option>
              <option>Project templates</option>
              <option>People &amp; culture</option>
            </select>
          </label>
        </div>
        <div className="resource-grid" aria-live="polite">
          {resources
            .filter(
              (r) =>
                `${r.title} ${r.category}`
                  .toLowerCase()
                  .includes(query.toLowerCase()) &&
                (category === "All categories" || r.category === category),
            )
            .map((r) => (
              <article className="content-card" key={r.title}>
                <FileText size={24} strokeWidth={1.4} />
                <p className="eyebrow">{r.category}</p>
                <h2>{r.title}</h2>
                <p>{r.description}</p>
                <DetailDialog title={r.title} label="View resource">
                  <p>{r.description}</p>
                  <p>
                    This is a placeholder for the approved KYA document. No
                    client file is included in this public-source review build.
                  </p>
                </DetailDialog>
              </article>
            ))}
        </div>
        {!resources.some(
          (r) =>
            `${r.title} ${r.category}`
              .toLowerCase()
              .includes(query.toLowerCase()) &&
            (category === "All categories" || r.category === category),
        ) && (
          <p role="status" className="empty-state">
            No resources match your search.
          </p>
        )}
      </>
    );
  if (section === "people")
    return (
      <>
        <div className="filter-bar">
          <label className="filter-search">
            <Search size={18} />
            <span className="sr-only">Search people</span>
            <input
              placeholder="Search by name, team, or role…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
        <div className="resource-grid" aria-live="polite">
          {people
            .filter((p) =>
              `${p.name} ${p.role} ${p.team}`
                .toLowerCase()
                .includes(query.toLowerCase()),
            )
            .map((p) => (
              <article className="content-card person-card" key={p.name}>
                <span className="avatar large">{p.initials}</span>
                <h2>{p.name}</h2>
                <p>
                  {p.role}
                  <br />
                  {p.team}
                </p>
                <div className="office-days">
                  <span className="eyebrow">TYPICAL OFFICE DAYS</span>
                  <strong>{p.days}</strong>
                </div>
                <DetailDialog title={p.name} label="View profile">
                  <p>
                    {p.role} · {p.team}
                  </p>
                  <p>{p.detail}</p>
                  <p>Typical office days: {p.days}.</p>
                  <p className="muted">
                    Fictional sample profile. Contact information and live
                    schedules are not connected.
                  </p>
                </DetailDialog>
              </article>
            ))}
        </div>
        {!people.some((p) =>
          `${p.name} ${p.role} ${p.team}`
            .toLowerCase()
            .includes(query.toLowerCase()),
        ) && (
          <p className="empty-state" role="status">
            No colleagues match your search.
          </p>
        )}
      </>
    );
  if (section === "calendar")
    return (
      <>
        <div className="section-heading">
          <h2>December 2026</h2>
          <span>SAMPLE EVENTS · HAWAII TIME</span>
        </div>
        <div className="calendar-list">
          {events.map((e) => (
            <article className="calendar-item" key={e.day}>
              <div className="event-date">
                <strong>{e.day}</strong>
                <span>{e.month}</span>
              </div>
              <div>
                <p className="eyebrow">{e.category}</p>
                <h2>{e.title}</h2>
                <p>{e.time}</p>
              </div>
              <DetailDialog title={e.title} label="Event details">
                <p>
                  {e.month} {e.day}, 2026 · {e.time} Hawaii time
                </p>
                <p>{e.description}</p>
                <p className="muted">
                  Sample event only; no calendar invitation will be sent.
                </p>
              </DetailDialog>
            </article>
          ))}
        </div>
      </>
    );
  if (section === "how-to")
    return (
      <article className="guide-card">
        <p className="eyebrow">EVERYDAY GUIDANCE</p>
        <h2>Ajera timesheets</h2>
        <p>
          A sample checklist to help you prepare and review a timesheet.
          Approved instructions and training videos will be added later.
        </p>
        <div className="guide-progress">
          <span>
            {checked.length} of {steps.length} steps complete
          </span>
          <div>
            <span
              style={{ width: `${(checked.length / steps.length) * 100}%` }}
            />
          </div>
        </div>
        {steps.map((step, i) => (
          <label className="guide-step" key={step}>
            <input
              type="checkbox"
              checked={checked.includes(i)}
              onChange={() =>
                setChecked(
                  checked.includes(i)
                    ? checked.filter((n) => n !== i)
                    : [...checked, i],
                )
              }
            />
            <span>{step}</span>
          </label>
        ))}
        {checked.length === steps.length && (
          <p className="guide-done" role="status">
            <Check size={18} /> Checklist complete. Your actual timesheet is
            still submitted in Ajera.
          </p>
        )}
      </article>
    );
  if (section === "protocols")
    return (
      <>
        <article className="guide-card">
          <h2>First five protocols</h2>
          <p>KYA confirmed these five topics for the initial protocol library.</p>
          <ol className="protocol-steps">
            {protocols.map(({ title, id }) => (
              <li key={id} id={id === "fee-proposal" ? undefined : id}>
                {id === "fee-proposal" ? (
                  <><Link className="text-button" href="#fee-proposal">{title}</Link> · Draft example</>
                ) : (
                  <>{title} · Details pending</>
                )}
              </li>
            ))}
          </ol>
        </article>
        <article className="guide-card" id="fee-proposal">
          <h2>Fee Proposal</h2>
          <p>Draft example for review.</p>
          <div className="protocol-steps">
            {[
              [
                "Prepare",
                "Project manager drafts the scope, fee, and budget assumptions.",
              ],
              [
                "Review",
                "Designated reviewer checks scope, fees, and assumptions.",
              ],
              ["Coordinate", "Finance receives the reviewed package."],
            ].map(([t, d], i) => (
              <div key={t}>
                <span>{i + 1}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="review-notice">
            Ajera budget entry is pending KYA’s confirmation of the trigger and
            responsible person.
          </p>
          <Link className="text-button" href="/resources">
            Find proposal templates <ArrowRight size={16} />
          </Link>
        </article>
      </>
    );
  if (section === "start-here")
    return (
      <div className="resource-grid">
        {[
          [
            "01",
            "Your first days",
            "Find your people and learn your way around the studio.",
            "/people",
          ],
          [
            "02",
            "Your everyday essentials",
            "Start with the handbook and shared resources.",
            "/resources",
          ],
          [
            "03",
            "The way we work",
            "Explore practical guides for everyday tasks.",
            "/how-to",
          ],
          [
            "04",
            "Stay connected",
            "See upcoming studio moments and introductions.",
            "/calendar",
          ],
        ].map(([n, t, d, h]) => (
          <Link className="content-card onboarding-step" href={h} key={n}>
            <span className="phase-number">{n}</span>
            <h2>{t}</h2>
            <p>{d}</p>
            <span className="text-button">
              Explore <ArrowUpRight size={16} />
            </span>
          </Link>
        ))}
      </div>
    );
  return (
    <article className="guide-card">
      <p className="eyebrow">STUDIO LIFE · SAMPLE STORY</p>
      <h2>A new place to come together.</h2>
      <p>
        Meet Laulima: a home for our shared knowledge, everyday resources, and
        the stories that connect us.
      </p>
      <p>
        Find the right template. Get a little guidance. Connect with a
        colleague. This is a shared place to make the everyday a little easier.
      </p>
      <p className="muted">
        This review story is illustrative. Approved studio news and publishing
        tools will follow.
      </p>
      <Link className="text-button" href="/dashboard">
        Back to Home <ArrowRight size={16} />
      </Link>
    </article>
  );
}
