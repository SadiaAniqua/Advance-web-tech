"use client";

import { useState } from "react";
import { events, categories } from "../data";
import EventCard from "../components/EventCard";

export default function EventsPage() {
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? events
      : events.filter((e) => e.category === selected);

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900">Events</h1>

      <div className="mt-4 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setSelected(c)}
            className={
              selected === c
                ? "rounded-full border border-blue-600 bg-blue-600 px-4 py-1.5 text-sm font-semibold text-white"
                : "rounded-full border border-blue-600 bg-white px-4 py-1.5 text-sm font-semibold text-blue-600 hover:bg-blue-50"
            }
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((e) => (
          <EventCard key={e.id} event={e} />
        ))}
      </div>
    </div>
  );
}
