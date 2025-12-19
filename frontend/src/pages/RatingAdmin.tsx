import { useState } from 'react';
import { Trophy, TrendingUp, Star, RefreshCw, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { calculateWeeklyWinner, getToolOfTheWeek, getHistoricalWinners, getTrendingTools, getTopRatedTools, WeeklyWinner } from '@/lib/ratings';
import { mockAITools } from '@/lib/aiTools';
import { useToast } from '@/hooks/use-toast';
import GoogleSignIn from '@/components/admin/GoogleSignIn';
import AdminHeader from '@/components/admin/AdminHeader';
import { useAdmin } from '@/contexts/AdminContext';

const RatingAdmin = () => {
  const { isSignedIn, isAdmin } = useAdmin();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [currentWinner, setCurrentWinner] = useState<WeeklyWinner | null>(null);
  const [historicalWinners, setHistoricalWinners] = useState<WeeklyWinner[]>([]);
  const [trendingTools, setTrendingTools] = useState<string[]>([]);
  const [topRatedTools, setTopRatedTools] = useState<string[]>([]);

  if (!isSignedIn || !isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <GoogleSignIn />
      </div>
    );
  }

  const handleCalculateWinner = async () => {
    setLoading(true);
    try {
      const winner = await calculateWeeklyWinner();
      if (winner) {
        setCurrentWinner(winner);
        toast({
          title: 'Winner Calculated!',
          description: `${winner.toolName} is the Tool of the Week with ${winner.averageRating.toFixed(1)} stars`,
        });
      } else {
        toast({
          title: 'No Winner',
          description: 'Not enough ratings this week (minimum 3 votes required)',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to calculate winner',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLoadData = async () => {
    setLoading(true);
    try {
      const [winner, winners, trending, topRated] = await Promise.all([
        getToolOfTheWeek(),
        getHistoricalWinners(),
        getTrendingTools(),
        getTopRatedTools(10),
      ]);

      setCurrentWinner(winner);
      setHistoricalWinners(winners);
      setTrendingTools(trending);
      setTopRatedTools(topRated);

      toast({
        title: 'Data Loaded',
        description: 'All rating data refreshed successfully',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load data',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const getToolName = (toolId: string) => {
    return mockAITools.find(t => t.id === toolId)?.name || toolId;
  };

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader
        title="Rating System Admin"
        description="Manage Tool of the Week and view rating statistics"
      />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">

          {/* Actions */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <Card className="glass card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  Calculate Weekly Winner
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Manually trigger the weekly winner calculation based on ratings from the past 7 days.
                  Requires minimum 3 votes.
                </p>
                <Button
                  variant="hero"
                  onClick={handleCalculateWinner}
                  disabled={loading}
                  className="w-full"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <Trophy className="h-4 w-4 mr-2" />
                      Calculate Winner
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card className="glass card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RefreshCw className="h-5 w-5 text-blue-500" />
                  Refresh All Data
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Load current winner, historical winners, trending tools, and top-rated tools.
                </p>
                <Button
                  variant="glass"
                  onClick={handleLoadData}
                  disabled={loading}
                  className="w-full"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Loading...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh Data
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Current Winner */}
          {currentWinner && (
            <Card className="glass card-shadow mb-8 border-2 border-primary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  Current Tool of the Week
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2">{currentWinner.toolName}</h3>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star <= Math.round(currentWinner.averageRating)
                                ? 'fill-yellow-500 text-yellow-500'
                                : 'text-gray-400'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-medium">
                        {currentWinner.averageRating.toFixed(1)} average
                      </span>
                      <Badge variant="secondary">
                        {currentWinner.totalVotes} votes
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {new Date(currentWinner.weekStart).toLocaleDateString()} - {new Date(currentWinner.weekEnd).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Statistics Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Trending Tools */}
            <Card className="glass card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  Trending Tools
                </CardTitle>
              </CardHeader>
              <CardContent>
                {trendingTools.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Click "Refresh Data" to load trending tools
                  </p>
                ) : (
                  <div className="space-y-2">
                    {trendingTools.map((toolId, index) => (
                      <div
                        key={toolId}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50"
                      >
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </div>
                        <span className="text-sm">{getToolName(toolId)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Top Rated Tools */}
            <Card className="glass card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  Top Rated Tools
                </CardTitle>
              </CardHeader>
              <CardContent>
                {topRatedTools.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Click "Refresh Data" to load top rated tools
                  </p>
                ) : (
                  <div className="space-y-2">
                    {topRatedTools.map((toolId, index) => (
                      <div
                        key={toolId}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50"
                      >
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-yellow-500/10 flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </div>
                        <span className="text-sm">{getToolName(toolId)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Historical Winners */}
          {historicalWinners.length > 0 && (
            <Card className="glass card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-orange-500" />
                  Historical Winners ({historicalWinners.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {historicalWinners.slice(0, 5).map((winner, index) => (
                    <div
                      key={`${winner.toolId}-${winner.weekStart}`}
                      className="flex items-center justify-between p-4 rounded-lg bg-accent/30"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                            index === 0
                              ? 'bg-gradient-to-br from-yellow-500 to-orange-500 text-white'
                              : 'bg-secondary'
                          }`}
                        >
                          {index === 0 ? <Trophy className="h-5 w-5" /> : `#${index + 1}`}
                        </div>
                        <div>
                          <h4 className="font-semibold">{winner.toolName}</h4>
                          <p className="text-xs text-muted-foreground">
                            {new Date(winner.weekStart).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                          <span className="text-sm font-medium">
                            {winner.averageRating.toFixed(1)}
                          </span>
                        </div>
                        <Badge variant="secondary">{winner.totalVotes} votes</Badge>
                      </div>
                    </div>
                  ))}
                </div>
                {historicalWinners.length > 5 && (
                  <Button variant="ghost" className="w-full mt-4" asChild>
                    <a href="/ai-tools/winners">View All Winners →</a>
                  </Button>
                )}
              </CardContent>
            </Card>
          )}

        </div>
      </div>
    </div>
  );
};

export default RatingAdmin;
