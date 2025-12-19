import { useState } from "react";
import Hero from "@/components/Hero";
import ArticleCard from "@/components/ArticleCard";
import TrendingSidebar from "@/components/TrendingSidebar";
import NewsletterSubscribe from "@/components/NewsletterSubscribe";
import { mockArticles } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { useAdmin } from "@/contexts/AdminContext";

const Home = () => {
  const { posts } = useAdmin();
  const [visibleArticles, setVisibleArticles] = useState(6);
  
  // Use real posts if available, otherwise use mock data
  const allArticles = posts.length > 0 ? posts.filter(p => p.status === 'published') : mockArticles;
  const featuredArticles = allArticles.filter(a => a.featured).slice(0, 3);
  const recentArticles = allArticles.filter(article => !article.featured).slice(0, visibleArticles - featuredArticles.length);

  const loadMoreArticles = () => {
    setVisibleArticles(prev => prev + 6);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Hero />
      
      <main className="w-full max-w-[1600px] mx-auto px-3 sm:px-4 md:px-5 lg:px-6 py-4 sm:py-6" id="articles">
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 lg:gap-6">
          {/* Main Content */}
          <div className="w-full lg:flex-1 min-w-0">
            <div className="mb-3 sm:mb-4">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-1.5">Latest Articles</h2>
              <p className="text-muted-foreground text-xs sm:text-sm">Stay updated with the latest tech news and insights</p>
            </div>

            {/* Featured Articles Grid */}
            {featuredArticles.length > 0 && (
              <div className="mb-4 sm:mb-5">
                <h3 className="text-sm sm:text-base md:text-lg font-semibold mb-2 sm:mb-3 flex items-center">
                  <span className="w-0.5 sm:w-1 h-4 sm:h-5 gradient-primary rounded-full mr-1.5 sm:mr-2"></span>
                  Featured Stories
                </h3>
                <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-2.5 sm:gap-3 md:gap-4">
                  {featuredArticles.map((article) => (
                    <ArticleCard
                      key={article.id}
                      id={article.id}
                      title={article.title}
                      summary={article.summary}
                      imageUrl={article.imageUrl}
                      publishedAt={article.publishedAt}
                      sourceUrl={article.sourceUrl}
                      featured={article.featured}
                      slug={article.slug}
                      author={article.author}
                      readingTime={article.readingTime}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Recent Articles Grid */}
            <div className="mb-3 sm:mb-4">
              <h3 className="text-sm sm:text-base md:text-lg font-semibold mb-2 sm:mb-3 flex items-center">
                <span className="w-0.5 sm:w-1 h-4 sm:h-5 bg-secondary rounded-full mr-1.5 sm:mr-2"></span>
                Recent Posts
              </h3>
              <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-2.5 sm:gap-3 md:gap-4">
                {recentArticles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    id={article.id}
                    title={article.title}
                    summary={article.summary}
                    imageUrl={article.imageUrl}
                    publishedAt={article.publishedAt}
                    sourceUrl={article.sourceUrl}
                    slug={article.slug}
                    author={article.author}
                    readingTime={article.readingTime}
                  />
                ))}
              </div>
            </div>

            {/* Load More Button */}
            {visibleArticles < allArticles.length && (
              <div className="text-center mt-4 sm:mt-6">
                <Button
                  onClick={loadMoreArticles}
                  variant="outline"
                  size="lg"
                  className="glow-hover w-full sm:w-auto text-sm sm:text-base"
                >
                  Load More Articles
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="w-full lg:w-[280px] xl:w-[320px] lg:flex-shrink-0 space-y-3 sm:space-y-4">
            <NewsletterSubscribe />
            <TrendingSidebar />
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Home;