import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { Lesson, getSkillLevelColor, getSkillLevelLabel } from '@/data/learningData';

interface LessonCardProps {
  lesson: Lesson;
}

const LessonCard = ({ lesson }: LessonCardProps) => {
  return (
    <Link to={`/learn/lesson/${lesson.slug}`}>
      <div className="group rounded-lg border border-border/50 bg-card hover:border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden h-full">
        {/* Image */}
        {lesson.imageUrl && (
          <div className="relative overflow-hidden h-32 sm:h-40 md:h-48">
            <img
              src={lesson.imageUrl}
              alt={lesson.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            
            {/* Skill Badge */}
            <div className="absolute top-2 right-2">
              <span className={`px-2 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-medium backdrop-blur-sm ${getSkillLevelColor(lesson.skillLevel)}`}>
                {getSkillLevelLabel(lesson.skillLevel)}
              </span>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="p-3 sm:p-4">
          <h3 className="text-sm sm:text-base font-semibold mb-1.5 sm:mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {lesson.title}
          </h3>
          
          <p className="text-xs sm:text-sm text-muted-foreground mb-3 line-clamp-2">
            {lesson.description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>{lesson.estimatedTime} min</span>
            </div>
            
            <div className="flex items-center gap-1 text-xs text-primary font-medium group-hover:gap-2 transition-all">
              <span>Start</span>
              <ArrowRight className="h-3 w-3" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default LessonCard;
