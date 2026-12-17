import Link from "next/link";
import { courses } from "../lib/data";
export default function CoursesPage() {
  return (
    <>
      <div className="page-heading">
        <h1>Курсы</h1>
        <p>Выберите тему и сделайте следующий шаг.</p>
      </div>
      <div className="card-grid">
        {courses.map((course) => (
          <Link
            key={course.id}
            href={`/courses/${course.id}`}
            className="content-card"
          >
            <span className="eyebrow">{course.lessons} УРОКОВ</span>
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <span className="card-link">
              О курсе <span aria-hidden="true">↗</span>
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
