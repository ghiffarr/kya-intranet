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
    description: "The right starting point.",
    href: "/resources",
    Icon: FolderOpen,
  },
  {
    title: "Ajera timesheets",
    description: "A guide to getting it done.",
    href: "/how-to",
    Icon: BookOpen,
  },
  {
    title: "Find a colleague",
    description: "Connect with your people.",
    href: "/people",
    Icon: Users,
  },
  {
    title: "Project Protocols",
    description: "Clarity at every stage.",
    href: "/protocols",
    Icon: Layers3,
  },
];
export default async function Dashboard() {
  const user = await requireUser();
  const firstName = user.name?.split(" ")[0] ?? "there";
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">YOUR DAILY CONNECTION</p>
          <h1>Aloha, {firstName}.</h1>
          <p>A little of what’s happening. Everything you need to get going.</p>
        </div>
        <span className="sample-tag">SAMPLE STUDIO CONTENT</span>
      </div>
      <section className="welcome-banner">
        <div>
          <span className="banner-kicker">WELCOME TO LAULIMA</span>
          <h2>
            Many hands.
            <br />
            One connected studio.
          </h2>
          <p>
            A shared space for the people, knowledge, and ideas
            <br className="desktop-break" /> that move our work forward.
          </p>
          <Link href="/start-here" className="banner-link">
            Get to know your intranet <ArrowRight size={17} />
          </Link>
        </div>
        <div className="banner-art" aria-hidden="true">
          <div className="arch arch-one" />
          <div className="arch arch-two" />
          <div className="arch arch-three" />
          <span>
            LAU<span className="art-star">✳</span>LIMA
          </span>
        </div>
      </section>
      <section className="quick-section">
        <div className="section-heading">
          <h2>Your everyday essentials</h2>
          <span>A SHORTCUT TO WHAT YOU NEED</span>
        </div>
        <div className="quick-grid">
          {quickLinks.map(({ title, description, href, Icon }) => (
            <Link className="quick-card" key={title} href={href}>
              <div className="quick-top">
                <span className="icon-tile">
                  <Icon size={21} strokeWidth={1.5} />
                </span>
                <ArrowUpRight size={17} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </Link>
          ))}
        </div>
      </section>
      <div className="dashboard-columns">
        <section className="news-section">
          <div className="section-heading">
            <h2>
              Talk Story <span className="count-badge">01</span>
            </h2>
            <Link href="/talk-story">
              All stories <ArrowRight size={15} />
            </Link>
          </div>
          <article className="story-card">
            <div className="story-art" aria-hidden="true">
              <span>
                OUR
                <br />
                SHARED
                <br />
                <i>STORY.</i>
              </span>
              <div className="story-lines" />
            </div>
            <div className="story-content">
              <div className="story-meta">
                <span>STUDIO LIFE</span>
                <span>DECEMBER 2026 · SAMPLE</span>
              </div>
              <h3>A new place to come together.</h3>
              <p>
                Meet Laulima: a home for our shared knowledge, everyday
                resources, and the stories that connect us.
              </p>
              <DetailDialog
                title="A new place to come together."
                label="Read the story"
              >
                <p className="muted">Studio life · Sample story</p>
                <p>
                  Laulima brings the studio’s everyday essentials together. Find
                  templates in Resources, explore staff guides in How-To, and
                  connect with colleagues in People.
                </p>
                <p>
                  This initial review uses sample content. The design and
                  approved studio stories will follow.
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
              <strong>New around here?</strong>
              <span>Let’s make you feel at home.</span>
            </div>
            <ArrowUpRight size={18} />
          </Link>
        </section>
      </div>
    </>
  );
}
