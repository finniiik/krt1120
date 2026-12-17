import Link from "next/link";
import { posts } from "../lib/data";
export default function BlogPage() {
  return (
    <>
      <div className="page-heading">
        <h1>Блог</h1>
        <p>Коротко о главном в современной веб-разработке.</p>
      </div>
      <div className="card-grid">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.id}`}
            className="content-card"
          >
            <span className="eyebrow">{post.category}</span>
            <h3>{post.title}</h3>
            <p>{post.description}</p>
            <span className="card-link">
              Читать статью <span aria-hidden="true">↗</span>
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
