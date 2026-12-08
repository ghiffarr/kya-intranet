import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/login-form";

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
        </div>
      </section>
      <section className="login-panel">
        <div className="login-content">
          <h1>Sign in</h1>
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
