// Learning Paths and Lessons Data Structure

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  description: string;
  skillLevel: SkillLevel;
  estimatedTime: number; // in minutes
  pathId: string;
  order: number;
  content: string; // Markdown or HTML content
  objectives: string[];
  prerequisites?: string[];
  nextLessonId?: string;
  published: boolean;
  publishedAt: string;
  imageUrl?: string;
}

export interface LearningPath {
  id: string;
  slug: string;
  title: string;
  description: string;
  skillLevel: SkillLevel;
  icon: string;
  color: string;
  totalLessons: number;
  estimatedHours: number;
  published: boolean;
  order: number;
}

// Mock Learning Paths
export const learningPaths: LearningPath[] = [
  {
    id: '1',
    slug: 'ai-tools-essentials',
    title: 'AI Tools Essentials',
    description: 'Learn top AI tools and how to use them efficiently. Master ChatGPT, Claude, Midjourney, and more.',
    skillLevel: 'beginner',
    icon: 'Sparkles',
    color: 'from-blue-500 to-cyan-500',
    totalLessons: 12,
    estimatedHours: 4,
    published: true,
    order: 1
  },
  {
    id: '2',
    slug: 'automation-workflows',
    title: 'Automation & Workflows',
    description: 'Learn to connect tools and automate real tasks. Build powerful workflows with Make, Zapier, and n8n.',
    skillLevel: 'intermediate',
    icon: 'Workflow',
    color: 'from-purple-500 to-pink-500',
    totalLessons: 15,
    estimatedHours: 6,
    published: true,
    order: 2
  },
  {
    id: '3',
    slug: 'ai-agents-mastery',
    title: 'AI Agents Mastery',
    description: 'Learn how to build and deploy intelligent agents. Create autonomous AI systems that work for you.',
    skillLevel: 'advanced',
    icon: 'Bot',
    color: 'from-orange-500 to-red-500',
    totalLessons: 18,
    estimatedHours: 8,
    published: true,
    order: 3
  }
];

// Mock Lessons
export const lessons: Lesson[] = [
  // AI Tools Essentials Path
  {
    id: '1',
    slug: 'intro-to-chatgpt',
    title: 'Introduction to ChatGPT',
    description: 'Learn the basics of ChatGPT and how to write effective prompts for better results.',
    skillLevel: 'beginner',
    estimatedTime: 5,
    pathId: '1',
    order: 1,
    content: `# Introduction to ChatGPT

## What You'll Learn
- Understanding ChatGPT's capabilities
- Writing effective prompts
- Common use cases
- Best practices

## Getting Started with ChatGPT

ChatGPT is a powerful AI language model that can help you with various tasks...`,
    objectives: [
      'Understand what ChatGPT is and how it works',
      'Write effective prompts',
      'Use ChatGPT for common tasks'
    ],
    nextLessonId: '2',
    published: true,
    publishedAt: '2024-01-15',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop'
  },
  {
    id: '2',
    slug: 'advanced-prompting-techniques',
    title: 'Advanced Prompting Techniques',
    description: 'Master advanced prompting strategies to get better, more accurate responses from AI.',
    skillLevel: 'beginner',
    estimatedTime: 8,
    pathId: '1',
    order: 2,
    content: `# Advanced Prompting Techniques

## What You'll Learn
- Chain-of-thought prompting
- Few-shot learning
- Role-based prompts
- Prompt templates

## Techniques Overview...`,
    objectives: [
      'Use chain-of-thought prompting',
      'Apply few-shot learning',
      'Create effective prompt templates'
    ],
    prerequisites: ['intro-to-chatgpt'],
    nextLessonId: '3',
    published: true,
    publishedAt: '2024-01-16',
    imageUrl: 'https://images.unsplash.com/photo-1676277791608-ac52e1c5c3f9?w=800&h=400&fit=crop'
  },
  {
    id: '3',
    slug: 'claude-vs-chatgpt',
    title: 'Claude vs ChatGPT: When to Use Each',
    description: 'Understand the strengths of Claude and ChatGPT to choose the right tool for your task.',
    skillLevel: 'beginner',
    estimatedTime: 6,
    pathId: '1',
    order: 3,
    content: `# Claude vs ChatGPT

## Comparing AI Assistants
Learn when to use Claude vs ChatGPT based on your specific needs...`,
    objectives: [
      'Understand Claude\'s strengths',
      'Know when to use each tool',
      'Optimize your AI workflow'
    ],
    published: true,
    publishedAt: '2024-01-17',
    imageUrl: 'https://images.unsplash.com/photo-1655393001768-d946c97d6fd1?w=800&h=400&fit=crop'
  },
  
  // Automation & Workflows Path
  {
    id: '4',
    slug: 'intro-to-automation',
    title: 'Introduction to Automation',
    description: 'Learn the fundamentals of workflow automation and why it matters.',
    skillLevel: 'intermediate',
    estimatedTime: 7,
    pathId: '2',
    order: 1,
    content: `# Introduction to Automation

## Why Automate?
Discover how automation can save you hours every week...`,
    objectives: [
      'Understand automation basics',
      'Identify automation opportunities',
      'Choose the right tools'
    ],
    published: true,
    publishedAt: '2024-01-18',
    imageUrl: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800&h=400&fit=crop'
  },
  {
    id: '5',
    slug: 'zapier-basics',
    title: 'Zapier Basics: Your First Zap',
    description: 'Create your first automated workflow using Zapier in under 10 minutes.',
    skillLevel: 'intermediate',
    estimatedTime: 10,
    pathId: '2',
    order: 2,
    content: `# Zapier Basics

## Creating Your First Zap
Step-by-step guide to building your first automation...`,
    objectives: [
      'Set up a Zapier account',
      'Create your first Zap',
      'Test and deploy automation'
    ],
    prerequisites: ['intro-to-automation'],
    published: true,
    publishedAt: '2024-01-19',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop'
  },
  
  // AI Agents Mastery Path
  {
    id: '6',
    slug: 'what-are-ai-agents',
    title: 'What Are AI Agents?',
    description: 'Understand the concept of AI agents and how they differ from regular AI tools.',
    skillLevel: 'advanced',
    estimatedTime: 12,
    pathId: '3',
    order: 1,
    content: `# What Are AI Agents?

## Understanding AI Agents
AI agents are autonomous systems that can perceive, decide, and act...`,
    objectives: [
      'Define AI agents',
      'Understand agent architectures',
      'Identify use cases'
    ],
    published: true,
    publishedAt: '2024-01-20',
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=400&fit=crop'
  }
];

// Helper functions
export const getLearningPathBySlug = (slug: string): LearningPath | undefined => {
  return learningPaths.find(path => path.slug === slug);
};

export const getLessonsByPathId = (pathId: string): Lesson[] => {
  return lessons
    .filter(lesson => lesson.pathId === pathId && lesson.published)
    .sort((a, b) => a.order - b.order);
};

export const getLessonBySlug = (slug: string): Lesson | undefined => {
  return lessons.find(lesson => lesson.slug === slug);
};

export const getRecentLessons = (limit: number = 6): Lesson[] => {
  return lessons
    .filter(lesson => lesson.published)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit);
};

export const getNextLesson = (currentLessonId: string): Lesson | undefined => {
  const currentLesson = lessons.find(l => l.id === currentLessonId);
  if (!currentLesson?.nextLessonId) return undefined;
  return lessons.find(l => l.id === currentLesson.nextLessonId);
};

export const getSkillLevelColor = (level: SkillLevel): string => {
  switch (level) {
    case 'beginner':
      return 'text-green-500 bg-green-500/10';
    case 'intermediate':
      return 'text-yellow-500 bg-yellow-500/10';
    case 'advanced':
      return 'text-red-500 bg-red-500/10';
  }
};

export const getSkillLevelLabel = (level: SkillLevel): string => {
  return level.charAt(0).toUpperCase() + level.slice(1);
};
