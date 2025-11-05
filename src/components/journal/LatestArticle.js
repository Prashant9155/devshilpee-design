/** 1) Latest Article (hero) */
export function LatestArticle({ article, onReadMore }) {
  if (!article) return null;
  return (
    <section className="w-full bg-[#F6F1E9]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14">
        <h2 className="text-center text-2xl md:text-[32px] font-semibold text-[#2B2B2B] mb-6">
          Latest Articles
        </h2>

        <div className="rounded-2xl overflow-hidden shadow-sm ring-1 ring-black/5">
          <div className="aspect-[16/5] w-full">
            <img
              src={article.cover}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="px-5 sm:px-6 lg:px-7 py-5">
            <h3 className="text-xl md:text-2xl font-semibold text-[#1E1E1E]">
              {article.title}
            </h3>
            <p className="mt-2 text-sm md:text-base text-[#555]">
              {article.excerpt}
            </p>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  src={article.author?.avatar}
                  alt={article.author?.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <span className="text-sm text-[#333]">
                  {article.author?.name}
                </span>
              </div>

              <button
                onClick={() => onReadMore?.(article)}
                className="inline-flex items-center rounded-full bg-[#111] text-white text-sm px-5 py-2 hover:bg-black"
              >
                Read More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
