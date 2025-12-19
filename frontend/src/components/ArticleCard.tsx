import { Link } from "react-router-dom";
import { Calendar, ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ArticleCardProps {
  id: string;
  title: string;
  summary: string;
  imageUrl: string;
  publishedAt: string;
  sourceUrl?: string;
  featured?: boolean;
  slug: string;
  author?: string;
  readingTime?: number;
}

const ArticleCard = ({
  id,
  title,
  summary,
  imageUrl,
  publishedAt,
  sourceUrl,
  featured = false,
  slug,
  author,
  readingTime
}: ArticleCardProps) => {
  return (
    <div className="group card-shadow rounded-lg overflow-hidden bg-card border border-border/50 hover:border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 w-full">
      <div className="relative overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className={`w-full object-cover transition-smooth group-hover:scale-105 ${
            featured ? "h-36 min-[480px]:h-40 sm:h-44 md:h-48" : "h-32 min-[480px]:h-36 sm:h-40"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        
        {featured && (
          <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
            <span className="px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full gradient-primary text-[10px] sm:text-xs font-medium text-white">
              Featured
            </span>
          </div>
        )}
        
        {sourceUrl && (
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3">
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 sm:p-1.5 rounded-full bg-black/20 backdrop-blur-sm hover:bg-black/40 transition-colors"
            >
              <ExternalLink className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-white" />
            </a>
          </div>
        )}
      </div>
      
      <div className="p-2 sm:p-2.5 md:p-3">
        <div className="flex items-center justify-between text-[10px] sm:text-xs text-muted-foreground mb-1">
          <div className="flex items-center">
            <Calendar className="h-2.5 w-2.5 sm:h-3 sm:w-3 mr-1" />
            <span className="truncate">{new Date(publishedAt).toLocaleDateString()}</span>
          </div>
          {readingTime && (
            <span className="flex-shrink-0">{readingTime} min</span>
          )}
        </div>
        
        <h3 className={`font-semibold leading-tight mb-1 group-hover:text-primary transition-colors line-clamp-2 ${
          featured ? "text-sm sm:text-base" : "text-xs sm:text-sm"
        }`}>
          {title}
        </h3>
        
        <p className="text-muted-foreground text-[10px] sm:text-xs leading-relaxed mb-1.5 line-clamp-2">
          {summary}
        </p>
        
        <Link to={`/article/${slug}`}>
          <Button variant="ghost" size="sm" className="p-0 h-auto text-[10px] sm:text-xs font-medium group/btn">
            Read More
            <ArrowRight className="h-2.5 w-2.5 sm:h-3 sm:w-3 ml-1 transition-smooth group-hover/btn:translate-x-0.5" />
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default ArticleCard;