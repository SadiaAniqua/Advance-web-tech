import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <div>
      <h1>AIUB Course Registration</h1>

      <div className="reg-card">
        <h2>Welcome, {student.name}</h2>
        <p>ID: {student.id}</p>
        <p>Completed courses: {student.completed.join(", ")}</p>
      </div>

      <div className="reg-card">
        <h3>Registration Rules (checked in this order)</h3>
        <ol>
          <li>No duplicate: you cannot take the same course twice</li>
          <li>Prerequisite: all prerequisites must be completed</li>
          <li>Seat limit: maximum {MAX_SEATS} students per course</li>
          <li>Credit limit: maximum {MAX_CREDITS} credits</li>
        </ol>
      </div>

      <Link href="/registration/register" className="reg-btn">
        Start Registration
      </Link>
    </div>
  );
}