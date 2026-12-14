"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { events } from "../data";

type Errors = {
  name?: string;
  studentId?: string;
  email?: string;
  event?: string;
};

function inputClass(hasError: boolean) {
  return hasError
    ? "w-full rounded-lg border border-red-500 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
    : "w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500";
}

function RegisterForm() {
  const params = useSearchParams();

  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");
  const [eventId, setEventId] = useState(params.get("event") ?? "");
  const [errors, setErrors] = useState<Errors>({});
  const [successEvent, setSuccessEvent] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const newErrors: Errors = {};

    if (!name.trim()) newErrors.name = "Full name is required";
    if (!studentId.trim()) newErrors.studentId = "Student ID is required";
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email))
      newErrors.email = "Enter a valid email";

    const chosen = events.find((ev) => String(ev.id) === eventId);
    if (!chosen) newErrors.event = "Please choose an event";
    else if (chosen.booked >= chosen.seats)
      newErrors.event = "This event is sold out";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0 && chosen) {
      setSuccessEvent(chosen.title);
      setName("");
      setStudentId("");
      setEmail("");
      setEventId("");
    }
  }

  return (
    <div className="mx-auto max-w-lg rounded-2xl bg-white p-6 shadow-lg sm:p-8">
      <h1 className="text-2xl font-bold text-slate-900">Register for an event</h1>

      {successEvent && (
        <div className="mt-4 rounded-lg border border-green-300 bg-green-50 p-4 text-green-800">
          🎉 You&rsquo;re registered for <strong>{successEvent}</strong>! See
          you at the fest.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium">
            Full name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass(!!errors.name)}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="studentId" className="mb-1 block text-sm font-medium">
            Student ID
          </label>
          <input
            id="studentId"
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className={inputClass(!!errors.studentId)}
          />
          {errors.studentId && (
            <p className="mt-1 text-sm text-red-600">{errors.studentId}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass(!!errors.email)}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="event" className="mb-1 block text-sm font-medium">
            Event
          </label>
          <select
            id="event"
            value={eventId}
            onChange={(e) => setEventId(e.target.value)}
            className={inputClass(!!errors.event)}
          >
            <option value="">Select an event</option>
            {events.map((ev) => (
              <option
                key={ev.id}
                value={ev.id}
                disabled={ev.booked >= ev.seats}
              >
                {ev.title}
                {ev.booked >= ev.seats ? " (Sold out)" : ""}
              </option>
            ))}
          </select>
          {errors.event && (
            <p className="mt-1 text-sm text-red-600">{errors.event}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterForm />
    </Suspense>
  );
}
