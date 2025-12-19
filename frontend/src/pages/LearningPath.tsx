import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock, CheckCircle2, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { learningPathsAPI, lessonsAPI, LearningPath as LearningPathType, Lesson } from '@/lib/api';

const getSkillLevelColor = (level: string) => {
  switch (level) {
    case 'beginner':
      return 'text-green-500 bg-green-500/10';
    case 'intermediate':
      return 'text-yellow-500 bg-yellow-500/10';
    case 'advanced':
      return 'text-red-500 bg-red-500/10';
    default:
      return 'text-gray-500 bg-gray-500/10';
  }
};

const getSkillLevelLabel = (level: string) => {
  return level.charAt(0).toUpperCase() + level.slice(1);
};

const LearningPath = () => {
  const { slug } = useParams<{ slug: string }>();
  const [path, setPath] = useState<LearningPathType | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!slug) return;
      try {
        setIsLoading(true);
        const pathData = await learningPathsAPI.getBySlug(slug);
        setPath(pathData);
        const lessonsData = await lessonsAPI.getByPath(pathData.id);
        setLessons(lessonsData.filter(l => l.published).sort((a, b) => a.order - b.order));
      } catch (error) {
        console.error('Error fetching path:', error);
        // Fallback to mock data
        const { getLearningPathBySlug, getLessonsByPathId } = await import('@/data/learningData');
        const mockPath = getLearningPathBySlug(slug);
        if (mockPath) {
          setPath(mockPath as any);
          setLessons(getLessonsByPathId(mockPath.id) as any);
        }
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading learning path...</p>
        </div>
      </div>
    );
  }

  if (!path) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Learning Path Not Found</h1>
          <Link to="/learn">
            <Button variant="outline">Back to Learn</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      {/* Breadcrumbs */}
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-14 sm:top-16 z-40">
        <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-4 md:px-5 lg:px-6 py-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
            <Link to="/learn" className="hover:text-primary transition-colors">
              Learn
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium truncate">{path.title}</span>
          </div>
        </div>
      </div>

      {/* Path Header */}
      <section className="py-8 sm:py-12 lg:py-16 bg-gradient-to-b from-muted/30 to-transparent">
        <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-4 md:px-5 lg:px-6">
          <Link to="/learn">
            <Button variant="ghost" size="sm" className="mb-4 sm:mb-6 text-xs sm:text-sm">
              <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              Back to Learn
            </Button>
          </Link>

          <div className="max-w-4xl">
            {/* Skill Badge */}
            <span className={`inline-block px-3 py-1 rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4 ${getSkillLevelColor(path.skillLevel)}`}>
              {getSkillLevelLabel(path.skillLevel)}
            </span>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
              {path.title}
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
              {path.description}
            </p>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2 text-sm sm:text-base">
                <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                <span className="font-medium">{path.totalLessons}</span>
                <span className="text-muted-foreground">lessons</span>
              </div>
              <div className="flex items-center gap-2 text-sm sm:text-base">
                <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                <span className="font-medium">{path.estimatedHours}h</span>
                <span className="text-muted-foreground">total time</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lessons List */}
      <section className="py-8 sm:py-12 lg:py-16">
        <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-4 md:px-5 lg:px-6">
          <div className="max-w-4xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8">
              Course Curriculum
            </h2>

            {/* Lessons */}
            <div className="space-y-3 sm:space-y-4">
              {lessons.map((lesson, index) => (
                <Link 
                  key={lesson.id} 
                  to={`/learn/lesson/${lesson.slug}`}
                  className="block"
                >
                  <div className="group p-4 sm:p-5 md:p-6 rounded-lg border border-border/50 bg-card hover:border-border hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-3 sm:gap-4">
                      {/* Lesson Number */}
                      <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-xs sm:text-sm font-bold text-primary">
                          {index + 1}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <h3 className="text-sm sm:text-base md:text-lg font-semibold group-hover:text-primary transition-colors">
                            {lesson.title}
                          </h3>
                          <Play className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>

                        <p className="text-xs sm:text-sm text-muted-foreground mb-3 line-clamp-2">
                          {lesson.description}
                        </p>

                        {/* Meta */}
                        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                            <span>{lesson.estimatedTime} min</span>
                          </div>
                          {lesson.prerequisites && lesson.prerequisites.length > 0 && (
                            <div className="flex items-center gap-1">
                              <CheckCircle2 className="h-3 w-3 sm:h-4 sm:w-4" />
                              <span>Prerequisites required</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Start Button */}
            {lessons.length > 0 && (
              <div className="mt-8 sm:mt-12">
                <Link to={`/learn/lesson/${lessons[0].slug}`}>
                  <Button size="lg" className="w-full sm:w-auto text-sm sm:text-base">
                    Start Learning
                    <Play className="h-4 w-4 sm:h-5 sm:w-5 ml-2" />
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LearningPath;
