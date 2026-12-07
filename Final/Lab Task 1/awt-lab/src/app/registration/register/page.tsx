"use client";

import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS, Course } from "../data";

type Message = { text: string; type: "success" | "error" } | null;

/* ---------- Component 1: one course row ---------- */
type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

function CourseRow({ course, onTake }: CourseRowProps) {
  const isFull = course.enrolled >= MAX_SEATS;
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</td>
      <td>
        {course.enrolled} / {MAX_SEATS}{" "}
        {isFull ? (
          <span className="full">FULL</span>
        ) : (
          <span className="seats">({MAX_SEATS - course.enrolled} seats left)</span>
        )}
      </td>
      <td>
        <button className="reg-btn" onClick={() => onTake(course.code)}>Take</button>
      </td>
    </tr>
  );
}

/* ---------- Component 2: registered list ---------- */
type RegisteredListProps = {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

function RegisteredList({ registered, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <div className="reg-card">
      <h2>Registered Courses</h2>
      {registered.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        registered.map((c) => (
          <div key={c.code} className="registered-item">
            <span>{c.code}: {c.name} ({c.credits} cr)</span>
            <button className="reg-btn drop" onClick={() => onDrop(c.code)}>Drop</button>
          </div>
        ))
      )}
      <h3>Total credits: {totalCredits} / {MAX_CREDITS}</h3>
    </div>
  );
}

/* ---------- The page ---------- */
export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // Rule 1: duplicate
    if (registered.some((r) => r.code === code)) {
      setMessage({ text: `You have already taken ${course.code}.`, type: "error" });
      return;
    }

    // Rule 2: prerequisite
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missing}.`,
        type: "error",
      });
      return;
    }

    // Rule 3: seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`, type: "error" });
      return;
    }

    // Rule 4: credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    // All passed: update state immutably
    setRegistered([...registered, course]);
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setMessage({ text: `${course.code} registered successfully.`, type: "success" });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ text: `${code} dropped.`, type: "success" });
  }

  return (
    <div>
      <h1>Register Courses</h1>

      {message && <div className={`msg ${message.type}`}>{message.text}</div>}

      <RegisteredList registered={registered} totalCredits={totalCredits} onDrop={handleDrop} />

      <table className="reg-table">
        <thead>
          <tr>
            <th>Code</th><th>Name</th><th>Credits</th><th>Prereq</th><th>Seats</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <CourseRow key={c.code} course={c} onTake={handleTake} />
          ))}
        </tbody>
      </table>
    </div>
  );
}