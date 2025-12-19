import { X, Calendar, User, Tag, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ArticlePreviewData {
  title?: string;
  summary?: string;
  content?: string;
  imageUrl?: string;
  author?: string;
  category?: string;
  tags?: string[] | string; // Coming from form as array or comma-separated string
}

interface ArticlePreviewProps {
  article: ArticlePreviewData;
  onClose: () => void;
}

const ArticlePreview = ({ article, onClose }: ArticlePreviewProps) => {
  const estimateReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const words = content.replace(/<[^>]*>/g, '').split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-start justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-4xl bg-background rounded-xl shadow-elegant max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border/50 p-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Article Preview</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Preview Content */}
        <div className="p-6">
          {/* Hero Section */}
          <section className="relative py-12 gradient-hero rounded-xl mb-8">
            <div className="px-8">
              {article.category && (
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span className="px-3 py-1 rounded-full gradient-primary text-xs font-semibold text-white">
                    {article.category}
                  </span>
                  {article.tags && (
                    (Array.isArray(article.tags) ? article.tags : article.tags.split(',')).map((tag) => (
                      <span key={tag.trim()} className="px-3 py-1 rounded-full bg-secondary text-xs font-medium">
                        {tag.trim()}
                      </span>
                    ))
                  )}
                </div>
              )}
              
              <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
                {article.title || "Untitled Article"}
              </h1>
              
              {article.summary && (
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                  {article.summary}
                </p>
              )}
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  {article.author || "Unknown Author"}
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  {new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                {article.content && (
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    {estimateReadingTime(article.content)} min read
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Article Content */}
          <article className="max-w-none">
            {/* Featured Image */}
            {article.imageUrl && (
              <div className="mb-8 rounded-xl overflow-hidden shadow-elegant">
                <img
                  src={article.imageUrl}
                  alt={article.title || "Article image"}
                  className="w-full h-64 md:h-96 object-cover"
                />
              </div>
            )}

            {/* Article Content */}
            <div className="prose prose-lg prose-invert dark:prose-invert max-w-none">
              {article.content ? (
                <div 
                  className="text-foreground leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: article.content }}
                />
              ) : (
                <p className="text-muted-foreground italic">No content available.</p>
              )}
            </div>

            {/* Article Footer */}
            <div className="mt-12 pt-8 border-t border-border/50">
              {article.tags && (
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="text-sm text-muted-foreground flex items-center mr-4">
                    <Tag className="h-4 w-4 mr-2" />
                    Tags:
                  </span>
                  {(Array.isArray(article.tags) ? article.tags : article.tags.split(',')).map((tag) => (
                    <span
                      key={tag.trim()}
                      className="px-3 py-1 rounded-full bg-secondary text-xs font-medium"
                    >
                      {tag.trim()}
                    </span>
                  ))}
                </div>
              )}
              
              <div className="glass rounded-xl p-6">
                <h3 className="font-semibold mb-2">About the Author</h3>
                <p className="text-muted-foreground">
                  {article.author || "Unknown Author"} is a technology journalist and analyst covering AI, web development, and emerging technologies.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};

export default ArticlePreview;