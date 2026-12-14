export default function SeatsBar({
  booked,
  seats,
}: {
  booked: number;
  seats: number;
}) {
  const percent = Math.min(100, Math.round((booked / seats) * 100));
  const isFull = booked >= seats;

  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-gray-600">
        <span>
          {booked}/{seats} seats
        </span>
        {isFull ? (
          <span className="font-semibold text-red-600">Full</span>
        ) : (
          <span>{seats - booked} left</span>
        )}
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className={
            isFull
              ? "h-full rounded-full bg-red-500"
              : "h-full rounded-full bg-blue-500"
          }
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
