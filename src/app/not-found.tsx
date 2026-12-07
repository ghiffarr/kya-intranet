import Link from "next/link";
export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">KYA / LAULIMA</p>
      <h1>A little off the path.</h1>
      <p>We couldn’t find that page.</p>
      <Link className="primary-button" href="/dashboard">
        Back to Home
      </Link>
    </main>
  );
}
