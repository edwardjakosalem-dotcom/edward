import Link from "next/link";

export default function ProfilePage() {
  return (
    <main className="page-wrapper">
      <div className="card">
        <h1 className="title">Profile</h1>
        <p className="subtitle">Student Information</p>

        <div className="avatar-wrapper">
          <img
            src="https://cdn.tiebreakertimes.com.ph/wp-content/uploads/2026/06/File-photo-Rovelyn-Baterbonia.jpg"
            alt="Profile Picture"
            className="avatar"
          />
        </div>

        <Link href="/" className="btn btn-back">
          ← Back
        </Link>
      </div>
    </main>
  );
}