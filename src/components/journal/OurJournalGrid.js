// On card click → navigate(`/journal/${a.id}`)
import { useNavigate } from "react-router-dom";

export function OurJournalGrid({ articles }) {
  const navigate = useNavigate();
  const list = Array.isArray(articles) ? articles : [];

  return (
    <section className="w-full bg-[#F6F1E9] md:pt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pb-14">
        <div className="grid gap-6 grid-cols-2 lg:grid-cols-3">
          {list.map((a) => (
            <article
              key={a.id}
              onClick={() => navigate(`/journal/${a.id}`)}
              className="cursor-pointer rounded-2xl overflow-hidden transition"
            >
              <div className="aspect-[5/4] w-full">
                <img
                  src={a.cover}
                  alt={a.title}
                  className="w-full h-full object-cover rounded-3xl"
                />
              </div>

              <div className="px-4 py-4">
                <div className="flex items-center gap-2 text-xs text-[#6A6A6A] font-semibold">
                  <span>{a.date}</span>
                  <span>•</span>
                  <span>{a.readTime} min</span>
                </div>

                <h3 className="mt-2 text-[15px] md:text-[16px] font-semibold text-[#1E1E1E] line-clamp-2">
                  {a.title}
                </h3>

                <p className="mt-2 text-[13px] text-[#666] line-clamp-3">
                  {a.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
