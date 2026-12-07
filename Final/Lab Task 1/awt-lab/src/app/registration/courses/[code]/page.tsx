import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);
  if (!course) notFound();

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <div>
      <h1>{course.code}: {course.name}</h1>

      <div className="reg-card">
        <p>Credits: {course.credits}</p>
        <p>Prerequisite: {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</p>
        <p>Seats: {course.enrolled} / {MAX_SEATS}</p>

        {missing ? (
          <p className="not-eligible">Not eligible: missing {missing}</p>
        ) : (
          <p className="eligible">Eligible</p>
        )}
      </div>

      <Link href="/registration/courses" className="reg-btn">Back to courses</Link>
    </div>
  );
}