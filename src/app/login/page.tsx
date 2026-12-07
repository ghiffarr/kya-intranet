import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/login-form";
import { ArrowUpRight } from "lucide-react";
export default async function LoginPage() {
  if ((await auth())?.user) redirect("/dashboard");
  return (
    <main className="login-page">
      <section className="login-brand">
        <Link className="wordmark" href="/">
          KYA<span>LAULIMA</span>
        </Link>
        <div className="login-art" aria-hidden="true">
          <div className="art-grid" />
          <div className="art-circle" />
          <div className="art-block" />
          <span className="art-caption">BETTER, TOGETHER.</span>
        </div>
        <div className="brand-message">
          <p className="eyebrow">ONE STUDIO. SHARED POSSIBILITIES.</p>
          <h1>
            Good work starts
            <br />
            with connection.
          </h1>
          <p>
            Your people, resources, and everyday essentials.
            <br />
            Together in one place.
          </p>
        </div>
        <div className="brand-footer">
          <span>KYA INTRANET</span>
          <span>
            Built around our people <ArrowUpRight size={14} />
          </span>
        </div>
      </section>
      <section className="login-panel">
        <span className="review-pill">
          <span /> REVIEW ENVIRONMENT
        </span>
        <div className="login-content">
          <p className="eyebrow">WELCOME TO LAULIMA</p>
          <h2>A place for all of us.</h2>
          <p className="login-intro">
            Sign in to find what you need and stay connected to the studio.
          </p>
          <LoginForm />
        </div>
        <p className="login-footer">
          Initial review build · Sample content only
        </p>
      </section>
    </main>
  );
}
