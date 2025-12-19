import { useState, useEffect } from 'react';
import { GraduationCap, Sparkles, TrendingUp } from 'lucide-react';
import LearningPathCard from '@/components/LearningPathCard';
import LessonCard from '@/components/LessonCard';
import { learningPathsAPI, lessonsAPI, LearningPath, Lesson } from '@/lib/api';

const Learn = () => {
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>([]);
  const [recentLessons, setRecentLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [paths, lessons] = await Promise.all([
          learningPathsAPI.getAll(),
          lessonsAPI.getAll()
        ]);
        setLearningPaths(paths.filter(p => p.published));
        // Get 6 most recent published lessons
        const published = lessons
          .filter(l => l.published)
          .sort((a, b) => new Date(b.publishedAt || b.createdAt).getTime() - new Date(a.publishedAt || a.createdAt).getTime())
          .slice(0, 6);
        setRecentLessons(published);
      } catch (error) {
        console.error('Error fetching learn data:', error);
        // Fallback to mock data if API fails
        const { learningPaths: mockPaths, getRecentLessons } = await import('@/data/learningData');
        setLearningPaths(mockPaths.filter(p => p.published) as any);
        setRecentLessons(getRecentLessons(6) as any);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 lg:py-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-72 sm:h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-3 sm:px-4 md:px-5 lg:px-6">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full glass border border-border/50 mb-4 sm:mb-6">
              <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
              <span className="text-xs sm:text-sm font-medium">Learn & Master AI</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 leading-tight">
              TechPulse
              <span className="block gradient-primary bg-clip-text text-transparent">
                Learn
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground mb-6 sm:mb-8 leading-relaxed max-w-2xl mx-auto px-4">
              Master AI tools, workflows, and agents through guided lessons. 
              Learn by doing with practical, hands-on tutorials.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-primary bg-clip-text text-transparent">
                  {learningPaths.reduce((acc, path) => acc + path.totalLessons, 0)}+
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground">Lessons</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-primary bg-clip-text text-transparent">
                  {learningPaths.length}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground">Learning Paths</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-primary bg-clip-text text-transparent">
                  {learningPaths.reduce((acc, path) => acc + path.estimatedHours, 0)}h
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground">Content</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Paths Section */}
      <section className="py-8 sm:py-12 lg:py-16">
        <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-4 md:px-5 lg:px-6">
          {/* Section Header */}
          <div className="mb-6 sm:mb-8">
            <div className="flex items-center gap-2 mb-2 sm:mb-3">
              <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">Learning Paths</h2>
            </div>
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground">
              Choose your path and start your learning journey
            </p>
          </div>

          {/* Paths Grid */}
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="text-muted-foreground mt-4">Loading learning paths...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
              {learningPaths
                .sort((a, b) => a.order - b.order)
                .map(path => (
                  <LearningPathCard key={path.id} path={path} />
                ))}
            </div>
          )}
        </div>
      </section>

      {/* Recent Lessons Section */}
      <section className="py-8 sm:py-12 lg:py-16 bg-muted/30">
        <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-4 md:px-5 lg:px-6">
          {/* Section Header */}
          <div className="mb-6 sm:mb-8">
            <div className="flex items-center gap-2 mb-2 sm:mb-3">
              <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">Recent Lessons</h2>
            </div>
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground">
              Start with our latest and most popular lessons
            </p>
          </div>

          {/* Lessons Grid */}
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="text-muted-foreground mt-4">Loading lessons...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
              {recentLessons.map(lesson => (
                <LessonCard key={lesson.id} lesson={lesson} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-4 md:px-5 lg:px-6">
          <div className="relative overflow-hidden rounded-2xl glass border border-border/50 p-6 sm:p-8 md:p-12 text-center">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-purple-500/5 to-transparent" />
            
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
                Ready to Start Learning?
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto">
                Join thousands of learners mastering AI tools and automation. 
                Start your journey today.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <a href="#learning-paths">
                  <button className="w-full sm:w-auto px-6 py-3 rounded-lg gradient-primary text-white font-medium hover:opacity-90 transition-opacity text-sm sm:text-base">
                    Browse Learning Paths
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Learn;
