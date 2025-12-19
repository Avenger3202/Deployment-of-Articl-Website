import { useEffect, useState } from 'react';
import { Trophy, Calendar, Star, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getHistoricalWinners, WeeklyWinner } from '@/lib/ratings';
import { mockAITools } from '@/lib/aiTools';

const ToolWinners = () => {
  const [winners, setWinners] = useState<WeeklyWinner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWinners();
  }, []);

  const loadWinners = async () => {
    try {
      const historicalWinners = await getHistoricalWinners();
      setWinners(historicalWinners);
    } catch (error) {
      console.error('Error loading winners:', error);
    } finally {
      setLoading(false);
    }
  };

  const getToolDetails = (toolId: string) => {
    return mockAITools.find(tool => tool.id === toolId);
  };

  const formatDateRange = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    return `${startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
              <Trophy className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Hall of Fame</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Tool of the Week Winners
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Celebrating the best AI tools chosen by our community each week
            </p>
          </div>
        </div>
      </section>

      {/* Winners List */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="glass">
                  <CardContent className="p-6">
                    <div className="animate-pulse">
                      <div className="h-6 bg-secondary rounded w-1/3 mb-4"></div>
                      <div className="h-20 bg-secondary rounded"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : winners.length === 0 ? (
            <Card className="glass">
              <CardContent className="p-12 text-center">
                <Trophy className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">No Winners Yet</h3>
                <p className="text-muted-foreground mb-6">
                  Be the first to rate tools and help us crown our first Tool of the Week!
                </p>
                <Button variant="hero" asChild>
                  <a href="/ai-tools">Browse AI Tools</a>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {winners.map((winner, index) => {
                const tool = getToolDetails(winner.toolId);
                const isRecent = index === 0;

                return (
                  <Card
                    key={`${winner.toolId}-${winner.weekStart}`}
                    className={`glass card-shadow hover:glow transition-smooth ${
                      isRecent ? 'border-2 border-primary/50' : ''
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row gap-6">
                        {/* Rank Badge */}
                        <div className="flex-shrink-0">
                          <div
                            className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold ${
                              index === 0
                                ? 'bg-gradient-to-br from-yellow-500 to-orange-500 text-white'
                                : index === 1
                                ? 'bg-gradient-to-br from-gray-400 to-gray-600 text-white'
                                : index === 2
                                ? 'bg-gradient-to-br from-orange-600 to-orange-800 text-white'
                                : 'bg-secondary text-foreground'
                            }`}
                          >
                            {index === 0 ? (
                              <Trophy className="h-8 w-8" />
                            ) : (
                              `#${index + 1}`
                            )}
                          </div>
                        </div>

                        {/* Tool Image */}
                        {tool?.imageUrl && (
                          <div className="flex-shrink-0 w-full md:w-32 h-32 rounded-lg overflow-hidden">
                            <img
                              src={tool.imageUrl}
                              alt={winner.toolName || tool.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}

                        {/* Content */}
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            {isRecent && (
                              <Badge variant="default" className="bg-gradient-to-r from-yellow-500 to-orange-500">
                                <TrendingUp className="h-3 w-3 mr-1" />
                                Current Winner
                              </Badge>
                            )}
                            <Badge variant="outline">
                              <Calendar className="h-3 w-3 mr-1" />
                              {formatDateRange(winner.weekStart, winner.weekEnd)}
                            </Badge>
                          </div>

                          <h3 className="text-2xl font-bold mb-2">
                            {winner.toolName || tool?.name || 'Unknown Tool'}
                          </h3>

                          {tool && (
                            <>
                              <p className="text-muted-foreground mb-4">
                                {winner.toolDescription || tool.description}
                              </p>

                              <div className="flex flex-wrap gap-2 mb-4">
                                <Badge variant="secondary">{tool.category}</Badge>
                                {tool.tags.slice(0, 3).map((tag) => (
                                  <Badge key={tag} variant="outline">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </>
                          )}

                          {/* Stats */}
                          <div className="flex items-center gap-6 mb-4">
                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star
                                    key={star}
                                    className={`h-4 w-4 ${
                                      star <= Math.round(winner.averageRating)
                                        ? 'fill-yellow-500 text-yellow-500'
                                        : 'text-gray-400'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-sm font-medium">
                                {winner.averageRating.toFixed(1)}
                              </span>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {winner.totalVotes} {winner.totalVotes === 1 ? 'vote' : 'votes'}
                            </div>
                          </div>

                          {tool && (
                            <Button variant="hero" asChild>
                              <a
                                href={tool.link}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Visit {tool.name}
                              </a>
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Trophy className="h-16 w-16 mx-auto mb-6 text-primary" />
            <h2 className="text-3xl font-bold mb-4">
              Help Choose Next Week's Winner
            </h2>
            <p className="text-muted-foreground mb-8">
              Rate your favorite AI tools and help the community discover the best tools each week
            </p>
            <Button variant="hero" size="lg" asChild>
              <a href="/ai-tools">Rate AI Tools</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ToolWinners;
