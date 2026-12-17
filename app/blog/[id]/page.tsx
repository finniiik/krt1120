import Link from "next/link";
import { posts } from "../../lib/data";

interface PostPageProps {
  params: Promise<{ id: string }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;
  const post = posts.find((item) => item.id === id);
  return (
    <article className="article">
      <Link href="/blog" className="back-link">
        ← Все статьи
      </Link>
      <span className="small-label">ПОСТ №{id}</span>
      <h1>{post?.title ?? `Пост №${id}`}</h1>
      <p>{post?.content ?? `Это содержимое поста с идентификатором ${id}.`}</p>
      <div className="article-links">
        <Link href={`/blog/${id}/comments/5`}>Комментарий 5 →</Link>
        {posts
          .filter((item) => item.id !== id)
          .map((item) => (
            <Link key={item.id} href={`/blog/${item.id}`}>
              {item.title} →
            </Link>
          ))}
      </div>
    </article>
  );
}
