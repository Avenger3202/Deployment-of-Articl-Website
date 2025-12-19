import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, User, Tag, ExternalLink, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getArticleBySlug } from "@/data/mockData";
import TrendingSidebar from "@/components/TrendingSidebar";
import SocialShare from "@/components/SocialShare";
import CommentSection from "@/components/CommentSection";

const Article = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : null;

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The article you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/">
            <Button variant="hero">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const estimateReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const words = content.replace(/<[^>]*>/g, '').split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero">
        <div className="container mx-auto px-4">
          <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-smooth mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Articles
          </Link>
          
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="px-3 py-1 rounded-full gradient-primary text-xs font-semibold text-white">
                {article.category}
              </span>
              {article.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-secondary text-xs font-medium">
                  {tag}
                </span>
              ))}
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              {article.title}
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              {article.summary}
            </p>
            
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-2" />
                {article.author}
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                {new Date(article.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                {article.readingTime || estimateReadingTime(article.content)} min read
              </div>
              <div className="flex items-center gap-2">
                {article.sourceUrl && (
                  <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Source
                    </Button>
                  </a>
                )}
              </div>
            </div>

            {/* Social Share */}
            <div className="mt-6 pt-6 border-t border-border/20">
              <SocialShare
                title={article.title}
                summary={article.summary}
                url={window.location.href}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-8">
              <article className="max-w-none">
                {/* Featured Image */}
                <div className="mb-8 rounded-xl overflow-hidden shadow-elegant">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-64 md:h-96 object-cover"
                  />
                </div>

                {/* Article Content */}
                <div className="prose prose-lg prose-invert dark:prose-invert max-w-none">
                  <div 
                    className="text-foreground leading-relaxed"
                    dangerouslySetInnerHTML={{ 
                      __html: article.content.replace(/\n/g, '<br />') 
                    }}
                  />
                </div>

                {/* Article Footer */}
                <div className="mt-12 pt-8 border-t border-border/50">
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="text-sm text-muted-foreground flex items-center mr-4">
                      <Tag className="h-4 w-4 mr-2" />
                      Tags:
                    </span>
                    {article.tags.map((tag) => (
                      <Link
                        key={tag}
                        to={`/tag/${tag.toLowerCase()}`}
                        className="px-3 py-1 rounded-full bg-secondary hover:bg-secondary/80 text-xs font-medium transition-smooth"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                  
                  <div className="glass rounded-xl p-6">
                    <h3 className="font-semibold mb-2">About the Author</h3>
                    <p className="text-muted-foreground">
                      {article.author} is a technology journalist and analyst covering AI, web development, and emerging technologies.
                    </p>
                  </div>
                </div>
                
                {/* Comments Section */}
                <div className="mt-12 pt-8 border-t border-border/50">
                  <CommentSection articleId={article.slug} />
                </div>

                {/* Ad Placeholder */}
                <div className="mt-8 p-6 glass rounded-xl text-center">
                  <p className="text-xs text-muted-foreground mb-2">Advertisement</p>
                  <div className="h-24 bg-secondary/20 rounded-lg flex items-center justify-center">
                    {/* ADSENSE_SLOT */}
                    <span className="text-muted-foreground text-sm">Ad Space</span>
                  </div>
                </div>
              </article>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <TrendingSidebar />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Article;