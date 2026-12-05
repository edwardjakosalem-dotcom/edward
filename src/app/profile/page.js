import Link from "next/link";

export default function ProfilePage() {
  return (
    <main className="page-wrapper">
      <div className="card">
        <h1 className="title">Profile</h1>
        <p className="subtitle">Student Information</p>

        <div className="avatar-wrapper">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOLhttgCQgDLlre7MsCAME2keXOaSC7vJrNlyhf7F0boPlplAkAYzDhFE&s=10"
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