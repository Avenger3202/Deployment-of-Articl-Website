import { useState, useEffect } from 'react';
import { ExternalLink, Search, Filter, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { mockAITools, AITool } from '@/lib/aiTools';
import StarRating from '@/components/StarRating';
import ToolOfTheWeek from '@/components/ToolOfTheWeek';
import { submitRating, getUserRating, getMultipleToolStats, ToolStats } from '@/lib/ratings';
import { useToast } from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const AITools = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [pricingFilter, setPricingFilter] = useState('all');
  const [toolStats, setToolStats] = useState<Map<string, ToolStats>>(new Map());
  const [userRatings, setUserRatings] = useState<Map<string, number>>(new Map());
  const { toast } = useToast();

  useEffect(() => {
    loadToolData();
  }, []);

  const loadToolData = async () => {
    // Load stats for all tools at once (more efficient)
    const toolIds = mockAITools.map(tool => tool.id);
    const stats = await getMultipleToolStats(toolIds);
    setToolStats(stats);

    // Load user ratings
    for (const tool of mockAITools) {
      try {
        const userRating = await getUserRating(tool.id);
        if (userRating) {
          setUserRatings(prev => new Map(prev).set(tool.id, userRating));
        }
      } catch (error) {
        console.error(`Error loading rating for tool ${tool.id}:`, error);
      }
    }
  };

  const handleRate = async (toolId: string, rating: number) => {
    try {
      await submitRating(toolId, rating);
      setUserRatings(prev => new Map(prev).set(toolId, rating));
      
      // Reload stats for all tools to update rankings
      const toolIds = mockAITools.map(tool => tool.id);
      const stats = await getMultipleToolStats(toolIds);
      setToolStats(stats);

      toast({
        title: 'Rating submitted!',
        description: 'Thank you for your feedback',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to submit rating',
        variant: 'destructive',
      });
    }
  };

  const filteredTools = mockAITools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tool.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = categoryFilter === 'all' || tool.category === categoryFilter;
    const matchesPricing = pricingFilter === 'all' || tool.pricing === pricingFilter;
    return matchesSearch && matchesCategory && matchesPricing;
  });

  const categories = ['all', ...new Set(mockAITools.map(tool => tool.category))];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">AI Tools Directory</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Discover the Best AI Tools
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Curated collection of AI-powered tools to boost your productivity and creativity
            </p>
          </div>
        </div>
      </section>

      {/* Tool of the Week */}
      <section className="py-8 border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">🏆 Tool of the Week</h2>
            <Button variant="ghost" asChild>
              <a href="/ai-tools/winners">
                View All Winners →
              </a>
            </Button>
          </div>
          <ToolOfTheWeek />
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search AI tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 glass border-border/50"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-48 glass border-border/50">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={pricingFilter} onValueChange={setPricingFilter}>
              <SelectTrigger className="w-full md:w-48 glass border-border/50">
                <SelectValue placeholder="Pricing" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Pricing</SelectItem>
                <SelectItem value="free">Free</SelectItem>
                <SelectItem value="freemium">Freemium</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {filteredTools.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No AI tools found matching your criteria</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTools.map((tool) => (
                <Card key={tool.id} className="glass card-shadow hover:glow transition-smooth group">
                  <CardContent className="p-6">
                    {tool.imageUrl && (
                      <div className="mb-4 rounded-lg overflow-hidden">
                        <img
                          src={tool.imageUrl}
                          alt={tool.name}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-semibold">{tool.name}</h3>
                      {tool.featured && (
                        <Badge variant="default" className="ml-2">
                          <Sparkles className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                    </div>

                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {tool.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="secondary">{tool.category}</Badge>
                      <Badge variant="outline" className="capitalize">
                        {tool.pricing}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {tool.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 rounded-md bg-secondary/50 text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Rating */}
                    <div className="mb-4 pb-4 border-b border-border/50">
                      <p className="text-xs text-muted-foreground mb-2">Rate this tool:</p>
                      <StarRating
                        rating={userRatings.get(tool.id) || toolStats.get(tool.id)?.averageRating || 0}
                        onRate={(rating) => handleRate(tool.id, rating)}
                        showCount
                        count={toolStats.get(tool.id)?.totalVotes || 0}
                      />
                    </div>

                    <Button
                      variant="hero"
                      className="w-full"
                      asChild
                    >
                      <a
                        href={tool.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit Tool
                        <ExternalLink className="h-4 w-4 ml-2" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default AITools;
