import Link from "next/link";

export default function HomePage() {
  return (
    <main className="page-wrapper">
      <div className="card">
        <h1 className="title">Welcome</h1>
        <p className="subtitle">Select a page below to view details.</p>

        <div className="button-group">
          <Link href="/profile" className="btn btn-primary">
            Profile
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            Contact
          </Link>
        </div>
      </div>
    </main>
  );
}