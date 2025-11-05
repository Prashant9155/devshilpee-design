/** 2) Our Journal (grid) */
import { formatDate } from "./JOURNAL";
export function OurJournalGrid({ articles, onOpen }) {
  const list = Array.isArray(articles) ? articles : [];
  return (
    <section className="w-full bg-[#F6F1E9]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pb-14">
        <div className="text-center">
          <h2 className="text-2xl md:text-[32px] font-semibold text-[#2B2B2B]">
            Our Journal
          </h2>
          <p className="mt-2 text-sm text-[#6A6A6A] max-w-2xl mx-auto">
            Catch up with our latest news and stay in the loop on recent updates,
            insightful stories, and exciting announcements shaping our journey forward!
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => (
            <article
              key={a.id}
              onClick={() => onOpen?.(a)}
              className="cursor-pointer rounded-2xl overflow-hidden shadow-sm ring-1 ring-black/5 hover:shadow transition"
            >
              <div className="aspect-[4/2] w-full">
                <img src={a.cover} alt={a.title} className="w-full h-full object-cover" />
              </div>

              <div className="px-4 py-4">
                <div className="flex items-center gap-2 text-xs text-[#6A6A6A]">
                  <span>{formatDate(a.date)}</span>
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
