import { Button } from "@/components/ui/button";
import { ArrowDown, Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollToArticles = () => {
    const articlesSection = document.getElementById("articles");
    articlesSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[70vh] sm:min-h-[75vh] lg:min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Tech background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero opacity-90" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-10">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-72 sm:h-72 gradient-primary rounded-full opacity-20 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 sm:w-96 sm:h-96 gradient-primary rounded-full opacity-10 blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 sm:px-6 max-w-5xl mx-auto w-full">
        <div className="animate-fade-in">
          <div className="flex items-center justify-center mb-4 sm:mb-6">
            <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 lg:h-8 lg:w-8 text-primary mr-2 sm:mr-3 animate-glow-pulse" />
            <span className="text-sm sm:text-base lg:text-lg font-semibold text-primary">Latest in Tech</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
            Stay Ahead of the
            <span className="block gradient-primary bg-clip-text text-transparent">
              Tech Curve
            </span>
          </h1>
          
          <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-muted-foreground mb-6 sm:mb-8 leading-relaxed max-w-2xl mx-auto px-2">
            Discover the latest tech news, AI tools, and innovations that are shaping our digital future.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 sm:mb-12 px-4">
            <Button
              variant="hero"
              size="lg"
              onClick={scrollToArticles}
              className="animate-glow-pulse w-full sm:w-auto text-sm sm:text-base"
            >
              Explore Articles
            </Button>
            <Button
              variant="glass"
              size="lg"
              onClick={scrollToArticles}
              className="w-full sm:w-auto text-sm sm:text-base"
            >
              Browse Tools
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="animate-bounce hidden sm:block">
          <button
            onClick={scrollToArticles}
            className="p-2 sm:p-3 rounded-full glass hover:glow transition-smooth"
            aria-label="Scroll to articles"
          >
            <ArrowDown className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;