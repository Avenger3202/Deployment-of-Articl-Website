import { Link } from 'react-router-dom';
import { Sparkles, Workflow, Bot, Clock, BookOpen, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LearningPath, getSkillLevelColor, getSkillLevelLabel } from '@/data/learningData';

interface LearningPathCardProps {
  path: LearningPath;
}

const iconMap = {
  Sparkles,
  Workflow,
  Bot
};

const LearningPathCard = ({ path }: LearningPathCardProps) => {
  const Icon = iconMap[path.icon as keyof typeof iconMap] || Sparkles;

  return (
    <Link to={`/learn/${path.slug}`}>
      <div className="group relative overflow-hidden rounded-xl border border-border/50 bg-card hover:border-border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg h-full">
        {/* Gradient Background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${path.color} opacity-5 group-hover:opacity-10 transition-opacity`} />
        
        <div className="relative p-4 sm:p-5 md:p-6">
          {/* Icon & Badge */}
          <div className="flex items-start justify-between mb-3 sm:mb-4">
            <div className={`p-2 sm:p-3 rounded-lg bg-gradient-to-br ${path.color}`}>
              <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <span className={`px-2 py-1 rounded-full text-[10px] sm:text-xs font-medium ${getSkillLevelColor(path.skillLevel)}`}>
              {getSkillLevelLabel(path.skillLevel)}
            </span>
          </div>

          {/* Content */}
          <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 group-hover:text-primary transition-colors">
            {path.title}
          </h3>
          
          <p className="text-xs sm:text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
            {path.description}
          </p>

          {/* Stats */}
          <div className="flex items-center gap-3 sm:gap-4 mb-4 text-xs sm:text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <BookOpen className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>{path.totalLessons} lessons</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>{path.estimatedHours}h total</span>
            </div>
          </div>

          {/* CTA Button */}
          <Button 
            variant="outline" 
            className="w-full group/btn text-xs sm:text-sm"
            size="sm"
          >
            Start Path
            <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default LearningPathCard;
