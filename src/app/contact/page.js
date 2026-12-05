import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="page-wrapper">
      <div className="card">
        <h1 className="title">Contact</h1>
        <p className="subtitle">Reach out via my official school email.</p>

        <div className="email-box">
          <span className="email-label">HCDC Email</span>
          <span className="email-value">edward.jakosalem@hcdc.edu.ph</span>
        </div>

        <Link href="/" className="btn btn-back">
          ← Back
        </Link>
      </div>
    </main>
  );
}