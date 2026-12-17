import Link from "next/link";
import { posts } from "./lib/data";

export default function IndexPage() {
  return (
    <>
      <section className="hero">
        <div>
          <span className="eyebrow">УЧИМСЯ ЧЕРЕЗ ПРАКТИКУ</span>
          <h1>
            Каждый маршрут.
            <br />
            Новая <em>возможность.</em>
          </h1>
          <p>
            Небольшой учебный проект о том, как устроена навигация. Исследуйте
            страницы, читайте блог и открывайте новые курсы.
          </p>
          <Link className="primary-button" href="/blog">
            Открыть блог <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="path-art" aria-label="Структура маршрутов">
          <div className="art-title">
            <span>APP ROUTER</span>
            <span>01 / 04</span>
          </div>
          <div className="path-row">
            / <span>Главная</span>
          </div>
          <div className="path-row">
            /blog <span>Блог</span>
          </div>
          <div className="path-row child">
            /[id] <span>Пост</span>
          </div>
          <div className="path-row child">
            /comments/[commentId] <span>↳</span>
          </div>
          <div className="path-row">
            /courses <span>Курсы</span>
          </div>
        </div>
      </section>
      <div className="section-top">
        <div>
          <span className="eyebrow">ЗНАНИЯ В ДЕТАЛЯХ</span>
          <h2>Начните с интересного</h2>
        </div>
        <small>Три шага к понятному приложению</small>
      </div>
      <div className="card-grid">
        {posts.map((post) => (
          <Link
            className="content-card"
            key={post.id}
            href={`/blog/${post.id}`}
          >
            <div className="card-top">
              <span className="card-number">0{post.id}</span>
              <span className="eyebrow">{post.category}</span>
            </div>
            <h3>{post.title}</h3>
            <p>{post.description}</p>
            <span className="card-link">
              Читать статью <span aria-hidden="true">↗</span>
            </span>
          </Link>
        ))}
      </div>
      <div className="note-strip">
        <strong>Один сайт. Разные маршруты.</strong>
        <p>
          Общая навигация, вложенные страницы и наглядная разница между layout и
          template.
        </p>
      </div>
    </>
  );
}
