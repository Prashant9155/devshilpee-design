/** 3) Detail View (used by both Latest + Journal cards) */
import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";
import { formatDate } from "./JOURNAL";
export function ArticleDetail({ article, onBack }) {
  if (!article) return null;
  return (
    <>
    <Navbar />
    <section className="w-full bg-[#F6F1E9]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14">
        <button
          onClick={onBack}
          className="mb-5 inline-flex items-center gap-2 text-sm text-[#222] hover:underline"
        >
          ← Back
        </button>

        <h1 className="text-2xl md:text-3xl font-semibold text-[#1E1E1E]">
          {article.title}
        </h1>

        <div className="mt-2 flex items-center gap-3 text-sm text-[#6A6A6A]">
          <img
            src={article.author?.avatar}
            alt={article.author?.name}
            className="h-8 w-8 rounded-full object-cover"
          />
          <span>{article.author?.name}</span>
          <span>•</span>
          <span>{formatDate(article.date)}</span>
          <span>•</span>
          <span>{article.readTime} min read</span>
        </div>

        <div className="mt-6 rounded-xl overflow-hidden ring-1 ring-black/5">
          <img
            src={article.cover}
            alt={article.title}
            className="w-full h-[280px] md:h-[360px] object-cover"
          />
        </div>

        <div className="prose prose-neutral max-w-none mt-8">
          {article.content?.map((p, i) => (
            <p key={i} className="text-[#323232] leading-7">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
    <Footer />
    </>
  );

}