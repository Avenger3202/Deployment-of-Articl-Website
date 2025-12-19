import { useEffect, useState } from 'react';
import { Trophy, TrendingUp, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getToolOfTheWeek, WeeklyWinner } from '@/lib/ratings';
import { mockAITools } from '@/lib/aiTools';

const ToolOfTheWeek = () => {
  const [winner, setWinner] = useState<WeeklyWinner | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWinner();
  }, []);

  const loadWinner = async () => {
    try {
      const weeklyWinner = await getToolOfTheWeek();
      setWinner(weeklyWinner);
    } catch (error) {
      console.error('Error loading Tool of the Week:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Card className="glass card-shadow">
        <CardContent className="p-6">
          <div className="animate-pulse">
            <div className="h-6 bg-secondary rounded w-1/3 mb-4"></div>
            <div className="h-20 bg-secondary rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // If no winner yet, show placeholder
  if (!winner) {
    const demoTool = mockAITools[0];
    return (
      <Card className="glass card-shadow border-2 border-primary/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-purple-500/10 to-primary/10 animate-pulse"></div>
        
        <CardContent className="p-6 relative z-10">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-500 shadow-lg">
              <Trophy className="h-8 w-8 text-white" />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="default" className="bg-gradient-to-r from-yellow-500 to-orange-500">
                  <Star className="h-3 w-3 mr-1 fill-white" />
                  Tool of the Week
                </Badge>
              </div>

              <h3 className="text-2xl font-bold mb-2">Coming Soon!</h3>
              <p className="text-muted-foreground mb-4">
                Rate your favorite AI tools to help us crown our first Tool of the Week winner
              </p>

              <Button variant="hero">
                Start Rating Tools
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Show actual winner
  const tool = mockAITools.find(t => t.id === winner.toolId);

  return (
    <Card className="glass card-shadow border-2 border-primary/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-purple-500/10 to-primary/10 animate-pulse"></div>
      
      <CardContent className="p-6 relative z-10">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-500 shadow-lg">
            <Trophy className="h-8 w-8 text-white" />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="default" className="bg-gradient-to-r from-yellow-500 to-orange-500">
                <Star className="h-3 w-3 mr-1 fill-white" />
                Tool of the Week
              </Badge>
              <Badge variant="outline">
                <TrendingUp className="h-3 w-3 mr-1" />
                Trending
              </Badge>
            </div>

            <h3 className="text-2xl font-bold mb-2">
              {winner.toolName || tool?.name || 'Unknown Tool'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {winner.toolDescription || tool?.description || ''}
            </p>

            <div className="flex items-center gap-4 mb-4">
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
              <span className="text-sm text-muted-foreground">
                {winner.averageRating.toFixed(1)} average • {winner.totalVotes} votes this week
              </span>
            </div>

            {tool && (
              <Button variant="hero" asChild>
                <a href={tool.link} target="_blank" rel="noopener noreferrer">
                  Try {tool.name} Now
                </a>
              </Button>
            )}
          </div>

          {(winner.toolImageUrl || tool?.imageUrl) && (
            <div className="hidden md:block w-32 h-32 rounded-lg overflow-hidden">
              <img
                src={winner.toolImageUrl || tool?.imageUrl}
                alt={winner.toolName || tool?.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-border/50">
          <p className="text-xs text-muted-foreground">
            🏆 Winner for the week of {new Date(winner.weekStart).toLocaleDateString()} • 
            Based on user ratings and engagement
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ToolOfTheWeek;
