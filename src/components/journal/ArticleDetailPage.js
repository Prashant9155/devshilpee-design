import { useParams } from "react-router-dom";
import { JOURNAL } from "./JOURNAL";
import { ArticleDetail } from "./ArticleDetail";

export default function ArticleDetailPage() {
  const { id } = useParams();

  const article = JOURNAL.find((a) => a.id === id);

  if (!article) return <div>Article Not Found</div>;

  return <ArticleDetail article={article} />;
}
