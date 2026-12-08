import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  FolderOpen,
  BookOpen,
  Users,
  Layers3,
  Sparkles,
} from "lucide-react";
import { requireUser } from "@/lib/session";
import { events } from "@/lib/content";
import { DetailDialog } from "@/components/detail-dialog";
const quickLinks = [
  {
    title: "Forms & templates",
    href: "/resources",
    Icon: FolderOpen,
  },
  {
    title: "Ajera timesheets",
    href: "/how-to",
    Icon: BookOpen,
  },
  {
    title: "Find a colleague",
    href: "/people",
    Icon: Users,
  },
  {
    title: "Project Protocols",
    href: "/protocols",
    Icon: Layers3,
  },
];
export default async function Dashboard() {
  await requireUser();
  return (
    <>
      <div className="page-heading">
        <h1>Home</h1>
      </div>
      <section className="quick-section">
        <div className="section-heading">
          <h2>Your everyday essentials</h2>
        </div>
        <div className="quick-grid">
          {quickLinks.map(({ title, href, Icon }) => (
            <Link className="quick-card" key={title} href={href}>
              <div className="quick-top">
                <span className="icon-tile">
                  <Icon size={21} strokeWidth={1.5} />
                </span>
                <ArrowUpRight size={17} />
              </div>
              <h3>{title}</h3>
            </Link>
          ))}
        </div>
      </section>
      <div className="dashboard-columns">
        <section className="news-section">
          <div className="section-heading">
            <h2>Talk Story</h2>
            <Link href="/talk-story">
              All stories <ArrowRight size={15} />
            </Link>
          </div>
          <article className="story-card">
            <div className="story-content">
              <h3>December studio update</h3>
              <DetailDialog
                title="December studio update"
                label="Read the story"
              >
                <p>
                  Laulima brings the studio’s everyday essentials together. Find
                  templates in Resources, explore staff guides in How-To, and
                  connect with colleagues in People.
                </p>
              </DetailDialog>
            </div>
          </article>
        </section>
        <section className="upcoming-section">
          <div className="section-heading">
            <h2>Coming up</h2>
            <Link href="/calendar">
              Calendar <ArrowRight size={15} />
            </Link>
          </div>
          <div className="events-card">
            {events.map((e) => (
              <article className="event-row" key={e.day}>
                <div className="event-date">
                  <strong>{e.day}</strong>
                  <span>{e.month}</span>
                </div>
                <div className="event-details">
                  <span>{e.category}</span>
                  <h3>{e.title}</h3>
                  <p>{e.time} · Sample</p>
                  <DetailDialog
                    title={e.title}
                    label="View event"
                    className="event-link"
                  >
                    <p>
                      {e.month} {e.day}, 2026 · {e.time}
                    </p>
                    <p>{e.description}</p>
                    <p className="muted">
                      Illustrative event only. Calendar integration and official
                      event details are pending.
                    </p>
                  </DetailDialog>
                </div>
              </article>
            ))}
          </div>
          <Link href="/start-here" className="onboarding-card">
            <Sparkles size={22} />
            <div>
              <strong>Start Here</strong>
            </div>
            <ArrowUpRight size={18} />
          </Link>
        </section>
      </div>
    </>
  );
}
