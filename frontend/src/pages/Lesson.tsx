import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle2, ArrowRight, BookOpen, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { lessonsAPI, learningPathsAPI, Lesson as LessonType, LearningPath } from '@/lib/api';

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

const Lesson = () => {
  const { slug } = useParams<{ slug: string }>();
  const [lesson, setLesson] = useState<LessonType | null>(null);
  const [nextLesson, setNextLesson] = useState<LessonType | undefined>();
  const [path, setPath] = useState<LearningPath | undefined>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!slug) return;
      try {
        setIsLoading(true);
        const lessonData = await lessonsAPI.getBySlug(slug);
        setLesson(lessonData);
        
        // Fetch path
        const pathData = await learningPathsAPI.getBySlug(lessonData.pathId);
        setPath(pathData);
        
        // Fetch next lesson if exists
        if (lessonData.nextLessonId) {
          const allLessons = await lessonsAPI.getByPath(lessonData.pathId);
          const next = allLessons.find(l => l.id === lessonData.nextLessonId);
          setNextLesson(next);
        }
      } catch (error) {
        console.error('Error fetching lesson:', error);
        // Fallback to mock data
        const { getLessonBySlug, getNextLesson, getLearningPathBySlug } = await import('@/data/learningData');
        const mockLesson = getLessonBySlug(slug);
        if (mockLesson) {
          setLesson(mockLesson as any);
          setNextLesson(getNextLesson(mockLesson.id) as any);
          setPath(getLearningPathBySlug(mockLesson.pathId) as any);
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
          <p className="text-muted-foreground">Loading lesson...</p>
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Lesson Not Found</h1>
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
          <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground overflow-x-auto">
            <Link to="/learn" className="hover:text-primary transition-colors flex-shrink-0">
              Learn
            </Link>
            <span className="flex-shrink-0">/</span>
            {path && (
              <>
                <Link 
                  to={`/learn/${path.slug}`} 
                  className="hover:text-primary transition-colors truncate"
                >
                  {path.title}
                </Link>
                <span className="flex-shrink-0">/</span>
              </>
            )}
            <span className="text-foreground font-medium truncate">{lesson.title}</span>
          </div>
        </div>
      </div>

      <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-4 md:px-5 lg:px-6 py-6 sm:py-8 lg:py-12">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Main Content */}
          <article className="lg:col-span-8">
            {/* Back Button */}
            {path && (
              <Link to={`/learn/${path.slug}`}>
                <Button variant="ghost" size="sm" className="mb-4 sm:mb-6 text-xs sm:text-sm">
                  <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                  Back to {path.title}
                </Button>
              </Link>
            )}

            {/* Lesson Header */}
            <div className="mb-6 sm:mb-8">
              {/* Skill Badge */}
              <span className={`inline-block px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4 ${getSkillLevelColor(lesson.skillLevel)}`}>
                {getSkillLevelLabel(lesson.skillLevel)}
              </span>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 leading-tight">
                {lesson.title}
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                {lesson.description}
              </p>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span>{lesson.estimatedTime} min read</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <BookOpen className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span>Lesson {lesson.order}</span>
                </div>
              </div>
            </div>

            {/* Learning Objectives */}
            {lesson.objectives && lesson.objectives.length > 0 && (
              <div className="mb-6 sm:mb-8 p-4 sm:p-5 md:p-6 rounded-lg bg-primary/5 border border-primary/20">
                <div className="flex items-center gap-2 mb-3 sm:mb-4">
                  <Target className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  <h2 className="text-base sm:text-lg font-semibold">What You'll Learn</h2>
                </div>
                <ul className="space-y-2">
                  {lesson.objectives.map((objective, index) => (
                    <li key={index} className="flex items-start gap-2 text-xs sm:text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Prerequisites Warning */}
            {lesson.prerequisites && lesson.prerequisites.length > 0 && (
              <div className="mb-6 sm:mb-8 p-4 sm:p-5 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                <div className="flex items-start gap-2">
                  <div className="text-yellow-500 flex-shrink-0">⚠️</div>
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold mb-1">Prerequisites</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Complete these lessons first for the best learning experience.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Lesson Content */}
            <div className="prose prose-sm sm:prose-base lg:prose-lg dark:prose-invert max-w-none editor-content">
              <div dangerouslySetInnerHTML={{ __html: lesson.content }} />
            </div>

            {/* Next Lesson CTA */}
            {nextLesson && (
              <div className="mt-8 sm:mt-12 p-4 sm:p-6 rounded-lg border border-border/50 bg-card">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-xs sm:text-sm text-muted-foreground mb-1">Next Lesson</p>
                    <h3 className="text-base sm:text-lg font-semibold mb-1">{nextLesson.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
                      {nextLesson.description}
                    </p>
                  </div>
                  <Link to={`/learn/lesson/${nextLesson.slug}`}>
                    <Button className="w-full sm:w-auto text-xs sm:text-sm">
                      Continue
                      <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            {/* Completion CTA */}
            {!nextLesson && (
              <div className="mt-8 sm:mt-12 p-6 sm:p-8 rounded-lg border border-border/50 bg-gradient-to-br from-primary/10 to-purple-500/5 text-center">
                <CheckCircle2 className="h-10 w-10 sm:h-12 sm:w-12 text-primary mx-auto mb-3 sm:mb-4" />
                <h3 className="text-lg sm:text-xl font-bold mb-2">Lesson Complete!</h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
                  Great job! You've completed this lesson.
                </p>
                {path && (
                  <Link to={`/learn/${path.slug}`}>
                    <Button variant="outline" className="text-xs sm:text-sm">
                      Back to {path.title}
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </article>

          {/* Sidebar - Table of Contents */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-4 sm:space-y-6">
              {/* Quick Info Card */}
              <div className="p-4 sm:p-5 rounded-lg border border-border/50 bg-card">
                <h3 className="text-sm sm:text-base font-semibold mb-3 sm:mb-4">Lesson Info</h3>
                <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="font-medium">{lesson.estimatedTime} min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Level</span>
                    <span className={`font-medium ${getSkillLevelColor(lesson.skillLevel)}`}>
                      {getSkillLevelLabel(lesson.skillLevel)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Lesson</span>
                    <span className="font-medium">#{lesson.order}</span>
                  </div>
                </div>
              </div>

              {/* Path Info */}
              {path && (
                <div className="p-4 sm:p-5 rounded-lg border border-border/50 bg-card">
                  <h3 className="text-sm sm:text-base font-semibold mb-2">Part of</h3>
                  <Link 
                    to={`/learn/${path.slug}`}
                    className="text-xs sm:text-sm text-primary hover:underline"
                  >
                    {path.title}
                  </Link>
                  <p className="text-xs text-muted-foreground mt-1">
                    {path.totalLessons} lessons • {path.estimatedHours}h total
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Lesson;
