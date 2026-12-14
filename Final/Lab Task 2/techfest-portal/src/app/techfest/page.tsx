import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function HomePage() {
  const totalSeats = events.reduce((sum, e) => sum + e.seats, 0);
  const totalBooked = events.reduce((sum, e) => sum + e.booked, 0);

  const stats = [
    { label: "Events", value: events.length },
    { label: "Total seats", value: totalSeats },
    { label: "Seats booked", value: totalBooked },
  ];

  return (
    <div>
      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-10 text-white shadow-lg">
        <h1 className="text-4xl font-extrabold md:text-5xl">
          AIUB Tech Fest 2026
        </h1>
        <p className="mt-3 max-w-xl text-sky-100">
          Three days of coding, workshops and showcases. Grab your seat before
          it&rsquo;s gone!
        </p>
        <Link
          href="/techfest/register"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 transition-colors hover:bg-sky-100"
        >
          Register now
        </Link>
      </section>

      <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow"
          >
            <p className="text-4xl font-bold text-blue-600">{s.value}</p>
            <p className="mt-1 text-sm text-gray-500">{s.label}</p>
          </div>
        ))}
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold text-slate-900">
          Featured events
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      </section>
    </div>
  );
}
