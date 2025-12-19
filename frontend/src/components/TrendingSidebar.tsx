import { Link } from "react-router-dom";
import { TrendingUp, Star, Clock } from "lucide-react";

interface TrendingItem {
  id: string;
  title: string;
  category: string;
  readTime: string;
  trending?: boolean;
}

const mockTrendingData: TrendingItem[] = [
  {
    id: "1",
    title: "GPT-5 Development Rumors Surface",
    category: "AI",
    readTime: "3 min",
    trending: true
  },
  {
    id: "2", 
    title: "React 19 Release Candidate Available",
    category: "Web Dev",
    readTime: "5 min"
  },
  {
    id: "3",
    title: "Apple Vision Pro 2 Leaked Specs",
    category: "Hardware",
    readTime: "4 min",
    trending: true
  },
  {
    id: "4",
    title: "GitHub Copilot X New Features",
    category: "DevTools",
    readTime: "6 min"
  },
  {
    id: "5",
    title: "Tesla FSD Beta 12 Analysis",
    category: "AI",
    readTime: "8 min"
  }
];

const TrendingSidebar = () => {
  return (
    <div className="space-y-2.5 sm:space-y-3 w-full">
      {/* Trending Topics */}
      <div className="glass rounded-lg p-2.5 sm:p-3 card-shadow">
        <div className="flex items-center mb-1.5 sm:mb-2">
          <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-primary mr-1 sm:mr-1.5 flex-shrink-0" />
          <h3 className="font-semibold text-xs sm:text-sm">Trending Now</h3>
        </div>
        
        <div className="space-y-2 sm:space-y-2.5">
          {mockTrendingData.map((item) => (
            <Link
              key={item.id}
              to={`/article/${item.id}`}
              className="block group"
            >
              <div className="space-y-0.5 sm:space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[9px] sm:text-[10px] font-medium text-primary bg-primary/10 px-1 sm:px-1.5 py-0.5 rounded flex-shrink-0">
                    {item.category}
                  </span>
                  {item.trending && (
                    <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-yellow-500 flex-shrink-0" />
                  )}
                </div>
                
                <h4 className="text-[10px] sm:text-xs font-medium group-hover:text-primary transition-smooth leading-tight line-clamp-2">
                  {item.title}
                </h4>
                
                <div className="flex items-center text-[9px] sm:text-[10px] text-muted-foreground">
                  <Clock className="h-2 w-2 sm:h-2.5 sm:w-2.5 mr-0.5 sm:mr-1 flex-shrink-0" />
                  {item.readTime}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Top Tools */}
      <div className="glass rounded-lg p-2.5 sm:p-3 card-shadow">
        <h3 className="font-semibold text-xs sm:text-sm mb-1.5 sm:mb-2">Top Tools This Week</h3>
        
        <div className="space-y-1.5 sm:space-y-2">
          {[
            { name: "Claude 3.5 Sonnet", category: "AI Assistant" },
            { name: "Cursor IDE", category: "Code Editor" },
            { name: "v0 by Vercel", category: "UI Generator" },
            { name: "Perplexity AI", category: "Search" },
            { name: "GitHub Copilot", category: "Code Assistant" }
          ].map((tool, index) => (
            <div key={index} className="flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="text-[10px] sm:text-xs font-medium truncate">{tool.name}</p>
                <p className="text-[9px] sm:text-[10px] text-muted-foreground truncate">{tool.category}</p>
              </div>
              <div className="text-[9px] sm:text-[10px] bg-secondary px-1 sm:px-1.5 py-0.5 rounded flex-shrink-0">
                #{index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ad Placeholder */}
      {/* <div className="glass rounded-lg p-2.5 sm:p-3 card-shadow">
        <div className="text-center space-y-1 sm:space-y-1.5">
          <p className="text-[9px] sm:text-[10px] text-muted-foreground">Advertisement</p>
          <div className="h-20 sm:h-24 bg-secondary/20 rounded-lg flex items-center justify-center">
            {/* <!-- ADSENSE_SLOT --> */}
           {/* <span className="text-muted-foreground text-[10px] sm:text-xs">Ad Space</span>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default TrendingSidebar;