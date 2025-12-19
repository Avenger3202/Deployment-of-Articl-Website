import { useState } from "react";
import { Search, ExternalLink, Star, Users, Zap, Bot, Code, Image, FileText, Video, Database, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardContent } from "@/components/ui/card";

// Mock data for AI tools
const tools = [
  {
    id: 1,
    name: "ChatGPT",
    description: "Advanced AI chatbot for conversations, writing, and problem-solving",
    category: "Conversation",
    logo: "🤖",
    link: "https://chat.openai.com",
    rating: 4.8,
    users: "100M+",
    pricing: "Free/Premium",
    icon: Bot
  },
  {
    id: 2,
    name: "Midjourney",
    description: "AI-powered art and image generation from text prompts",
    category: "Image Generation",
    logo: "🎨",
    link: "https://midjourney.com",
    rating: 4.7,
    users: "20M+",
    pricing: "Premium",
    icon: Image
  },
  {
    id: 3,
    name: "GitHub Copilot",
    description: "AI pair programmer that helps you write code faster",
    category: "Code Assistant",
    logo: "💻",
    link: "https://github.com/copilot",
    rating: 4.6,
    users: "1M+",
    pricing: "Premium",
    icon: Code
  },
  {
    id: 4,
    name: "Notion AI",
    description: "AI writing assistant integrated into Notion workspace",
    category: "Productivity",
    logo: "📝",
    link: "https://notion.so",
    rating: 4.5,
    users: "30M+",
    pricing: "Free/Premium",
    icon: FileText
  },
  {
    id: 5,
    name: "Runway ML",
    description: "AI-powered video editing and generation platform",
    category: "Video",
    logo: "🎬",
    link: "https://runwayml.com",
    rating: 4.4,
    users: "5M+",
    pricing: "Premium",
    icon: Video
  },
  {
    id: 6,
    name: "Supabase",
    description: "Open source Firebase alternative with AI capabilities",
    category: "Database",
    logo: "🗄️",
    link: "https://supabase.com",
    rating: 4.6,
    users: "500K+",
    pricing: "Free/Premium",
    icon: Database
  }
];

const categories = ["All", "Conversation", "Image Generation", "Code Assistant", "Productivity", "Video", "Database"];

const Tools = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || tool.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Zap className="h-4 w-4" />
              <span>AI Tools Directory</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Discover the Best
              <span className="gradient-primary bg-clip-text text-transparent"> AI Tools</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Curated collection of cutting-edge AI tools to supercharge your productivity, creativity, and workflow.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search AI tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 text-lg glass border-border/50 focus:glow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="transition-smooth"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Tools Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool) => {
              const IconComponent = tool.icon;
              return (
                <Card key={tool.id} className="glass card-shadow hover:glow group transition-smooth">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="text-3xl">{tool.logo}</div>
                        <div>
                          <h3 className="font-semibold text-lg group-hover:text-primary transition-smooth">
                            {tool.name}
                          </h3>
                          <Badge variant="secondary" className="text-xs">
                            {tool.category}
                          </Badge>
                        </div>
                      </div>
                      <IconComponent className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {tool.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="font-medium">{tool.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>{tool.users}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-primary">
                        {tool.pricing}
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        asChild
                        className="group-hover:text-primary"
                      >
                        <a
                          href={tool.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-1"
                        >
                          <span>Visit</span>
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredTools.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">No tools found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or category filter
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-subtle">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Know an AI tool that should be here?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Help us build the most comprehensive AI tools directory. Submit your favorite tools and help the community discover new solutions.
          </p>
          <Button size="lg" variant="hero">
            <Globe className="h-5 w-5 mr-2" />
            Submit a Tool
          </Button>
          {/* TODO: Connect to backend submission form */}
        </div>
      </section>
    </div>
  );
};

export default Tools;