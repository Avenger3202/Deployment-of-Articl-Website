import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/ThemeToggle";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for search functionality
    console.log("Search query:", searchQuery);
  };

  return (
    <nav className="glass sticky top-0 z-50 border-b border-border/50">
      <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-1.5 sm:space-x-2 group flex-shrink-0">
            <div className="p-1.5 sm:p-2 rounded-lg gradient-primary glow-hover">
              <Zap className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-white" />
            </div>
            <span className="text-base sm:text-lg lg:text-xl font-bold gradient-primary bg-clip-text text-transparent">
              TechPulse
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-8">
            <Link
              to="/"
              className={`transition-smooth animated-underline text-sm lg:text-base ${
                isActive("/") ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Home
            </Link>
            <Link
              to="/learn"
              className={`transition-smooth animated-underline text-sm lg:text-base ${
                location.pathname.startsWith("/learn") ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Learn
            </Link>
            <Link
              to="/ai-tools"
              className={`transition-smooth animated-underline text-sm lg:text-base ${
                isActive("/ai-tools") ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              AI Tools
            </Link>
            <Link
              to="/about"
              className={`transition-smooth animated-underline text-sm lg:text-base ${
                isActive("/about") ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              About
            </Link>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden lg:flex items-center space-x-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search tech news..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-48 xl:w-64 glass border-border/50 focus:glow text-sm"
              />
            </div>
          </form>

          {/* Theme Toggle & Mobile Menu Button */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <ThemeToggle />
            
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-accent transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-3 sm:py-4 border-t border-border/50 animate-slide-up">
            <div className="flex flex-col space-y-3">
              <Link
                to="/"
                className={`transition-smooth text-sm py-1 ${
                  isActive("/") ? "text-primary font-medium" : "text-muted-foreground"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/learn"
                className={`transition-smooth text-sm py-1 ${
                  location.pathname.startsWith("/learn") ? "text-primary font-medium" : "text-muted-foreground"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Learn
              </Link>
              <Link
                to="/ai-tools"
                className={`transition-smooth text-sm py-1 ${
                  isActive("/ai-tools") ? "text-primary font-medium" : "text-muted-foreground"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                AI Tools
              </Link>
              <Link
                to="/about"
                className={`transition-smooth text-sm py-1 ${
                  isActive("/about") ? "text-primary font-medium" : "text-muted-foreground"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="lg:hidden pt-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search tech news..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 glass border-border/50 text-sm h-9"
                  />
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;