import Link from "next/link";

interface CommentPageProps {
  params: Promise<{ id: string; commentId: string }>;
}

export default async function CommentPage({ params }: CommentPageProps) {
  const { id, commentId } = await params;
  return (
    <article className="article">
      <Link className="back-link" href={`/blog/${id}`}>
        ← К статье
      </Link>
      <h1>Комментарий {commentId}</h1>
      <p>К посту №{id}</p>
      <p>
        На этой странице оба параметра получены из адреса: номер поста и номер
        комментария.
      </p>
    </article>
  );
}
