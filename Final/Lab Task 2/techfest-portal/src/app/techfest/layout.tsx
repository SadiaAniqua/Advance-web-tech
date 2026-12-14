import Link from "next/link";

export default function TechFestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <nav className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 px-6 py-4 text-white">
        <Link href="/techfest" className="text-xl font-bold tracking-tight">
          AIUB Tech Fest <span className="text-sky-400">2026</span>
        </Link>
        <div className="flex gap-6 text-sm sm:text-base">
          <Link
            href="/techfest"
            className="transition-colors hover:text-sky-400"
          >
            Home
          </Link>
          <Link
            href="/techfest/events"
            className="transition-colors hover:text-sky-400"
          >
            Events
          </Link>
          <Link
            href="/techfest/register"
            className="transition-colors hover:text-sky-400"
          >
            Register
          </Link>
        </div>
      </nav>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
