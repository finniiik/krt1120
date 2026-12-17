import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-heading">
      <h1>Страница не найдена</h1>
      <p>Проверьте адрес или вернитесь на главную.</p>
      <Link className="primary-button" href="/">
        На главную
      </Link>
    </section>
  );
}
