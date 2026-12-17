import Link from "next/link";
import { courses } from "../../lib/data";

interface CoursePageProps {
  params: Promise<{ id: string }>;
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { id } = await params;
  const course = courses.find((item) => item.id === id);
  return (
    <article className="article">
      <Link href="/courses" className="back-link">
        ← Все курсы
      </Link>
      <span className="small-label">КУРС · {id}</span>
      <h1>{course?.title ?? `Курс ${id}`}</h1>
      <p>{course?.description ?? `Учебный курс с идентификатором ${id}.`}</p>
      {course && <p>Программа включает {course.lessons} уроков.</p>}
    </article>
  );
}
