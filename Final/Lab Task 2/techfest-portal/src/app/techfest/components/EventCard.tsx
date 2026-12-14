"use client";

import { useRouter } from "next/navigation";
import { events } from "../data";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type EventType = (typeof events)[number];

export default function EventCard({ event }: { event: EventType }) {
  const router = useRouter();
  const isFull = event.booked >= event.seats;

  return (
    <div className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow transition-shadow duration-200 hover:shadow-xl">
      <CategoryBadge category={event.category} />
      <h3 className="mt-3 text-lg font-bold text-slate-900">{event.title}</h3>
      <p className="mt-2 text-sm text-gray-600">📅 {event.date}</p>
      <p className="text-sm text-gray-600">📍 {event.venue}</p>

      <div className="mt-4">
        <SeatsBar booked={event.booked} seats={event.seats} />
      </div>

      <button
        disabled={isFull}
        onClick={() => router.push(`/techfest/register?event=${event.id}`)}
        className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:hover:bg-gray-300"
      >
        {isFull ? "Sold out" : "Book"}
      </button>
    </div>
  );
}
