export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  imageUrl: string;
  publishedAt: string;
  author: string;
  category: string;
  tags: string[];
  sourceUrl?: string;
  featured?: boolean;
  status: 'draft' | 'published';
  slug: string;
  readingTime?: number; // in minutes
}

export const mockArticles: Article[] = [
  {
    id: "1",
    title: "GPT-5 Development Rumors: What We Know So Far",
    summary: "Recent leaks suggest OpenAI is making significant progress on GPT-5, with improved reasoning and multimodal capabilities expected.",
    content: `# GPT-5 Development Rumors: What We Know So Far

The AI community is buzzing with excitement as rumors circulate about OpenAI's next flagship model, GPT-5. According to several industry insiders and leaked documents, the company is making significant strides in developing what could be the most powerful language model to date.

## Enhanced Reasoning Capabilities

Sources suggest that GPT-5 will feature dramatically improved reasoning abilities, potentially solving complex mathematical problems and logical puzzles that have challenged previous iterations. This advancement could mark a significant step toward artificial general intelligence (AGI).

## Multimodal Integration

Unlike its predecessors, GPT-5 is expected to seamlessly integrate text, image, video, and audio processing in a unified model. This could enable applications ranging from real-time video analysis to sophisticated content creation across multiple media types.

## Training and Infrastructure

Reports indicate that OpenAI has invested heavily in new training infrastructure, possibly utilizing custom silicon designed specifically for large language model training. The compute requirements for GPT-5 are rumored to be an order of magnitude higher than GPT-4.

## Timeline and Availability

While OpenAI has not officially announced a release date, industry analysts predict a potential announcement in late 2024 or early 2025. The company has historically maintained strict secrecy around new model development until close to release.

## Implications for the Industry

If these rumors prove accurate, GPT-5 could reshape the competitive landscape in AI, potentially setting new benchmarks for model performance and capabilities. This development comes as competitors like Google, Anthropic, and others are also advancing their own frontier models.

Stay tuned for official announcements from OpenAI as this story develops.

*This article represents analysis of publicly available information and rumors. Details may change as more information becomes available.*`,
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    publishedAt: "2024-01-15T10:00:00Z",
    author: "Sarah Chen",
    category: "AI",
    tags: ["OpenAI", "GPT-5", "Machine Learning", "AGI"],
    sourceUrl: "https://example.com/gpt5-rumors",
    featured: true,
    status: "published",
    slug: "gpt-5-development-rumors-what-we-know-so-far",
    readingTime: 5
  },
  {
    id: "2",
    title: "React 19 Release Candidate: Major Changes Coming",
    summary: "React 19 RC introduces server components, improved hydration, and new compiler optimizations that could revolutionize web development.",
    content: `# React 19 Release Candidate: Major Changes Coming

The React team has released the first release candidate for React 19, bringing several groundbreaking features that promise to transform how developers build web applications.

## Server Components Go Mainstream

React Server Components, previously experimental, are now stable and ready for production use. This allows components to render on the server, reducing bundle sizes and improving initial page load times.

## Enhanced Hydration Strategy

The new selective hydration approach allows critical parts of the page to become interactive before the entire page has hydrated, significantly improving perceived performance.

## Built-in Compiler Optimizations

React 19 includes a new compiler that automatically optimizes your components for performance, reducing the need for manual memoization and optimization techniques.

## Breaking Changes

Developers should be aware of several breaking changes, including updates to the Context API and changes to how effects are handled during strict mode.

The stable release is expected within the next few months.`,
    imageUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop",
    publishedAt: "2024-01-14T14:30:00Z",
    author: "Mike Rodriguez",
    category: "Web Dev",
    tags: ["React", "JavaScript", "Web Development"],
    status: "published",
    slug: "react-19-release-candidate-major-changes-coming",
    readingTime: 3
  },
  {
    id: "3",
    title: "Apple Vision Pro 2: Leaked Specifications Reveal Major Upgrades",
    summary: "Internal documents suggest Apple's second-generation Vision Pro will feature improved displays, lighter design, and enhanced eye tracking.",
    content: `# Apple Vision Pro 2: Leaked Specifications Reveal Major Upgrades

Leaked internal documents from Apple suggest that the company is well into development of the Vision Pro 2, addressing many of the criticisms of the first-generation device.

## Display Improvements

The new version is rumored to feature micro-OLED displays with even higher pixel density, potentially reaching 4000 PPI per eye. This would make text reading and detail work significantly more comfortable.

## Weight Reduction

Apple appears to have redesigned the headset's architecture to reduce weight by approximately 20%, addressing one of the most common complaints about the current model.

## Enhanced Eye Tracking

The new system reportedly includes additional eye-tracking cameras and improved algorithms for more accurate gaze detection and reduced eye fatigue.

## Price Point

While still premium, sources suggest Apple is targeting a lower price point for the Vision Pro 2, potentially around $2,500 compared to the current $3,500.

An announcement is expected at Apple's WWDC 2024 event.`,
    imageUrl: "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=800&h=600&fit=crop",
    publishedAt: "2024-01-13T09:15:00Z",
    author: "Emily Watson",
    category: "Hardware",
    tags: ["Apple", "VR", "Vision Pro", "Mixed Reality"],
    featured: true,
    status: "published",
    slug: "apple-vision-pro-2-leaked-specifications-reveal-major-upgrades",
    readingTime: 4
  },
  {
    id: "4",
    title: "GitHub Copilot X Introduces Revolutionary AI Pair Programming",
    summary: "Microsoft's latest update to GitHub Copilot promises to transform development workflows with contextual understanding and project-wide intelligence.",
    content: `# GitHub Copilot X Introduces Revolutionary AI Pair Programming

Microsoft has unveiled GitHub Copilot X, a major evolution of their AI coding assistant that promises to fundamentally change how developers write and maintain code.

## Project-Wide Context

Unlike previous versions that analyzed individual files, Copilot X can understand your entire codebase, providing suggestions that maintain consistency with your project's architecture and coding patterns.

## Natural Language Commands

Developers can now describe complex functionality in plain English, and Copilot X will generate the corresponding code, complete with proper error handling and tests.

## Automated Testing and Documentation

The new version can automatically generate comprehensive test suites and documentation based on your code, significantly reducing maintenance overhead.

## Integration with Development Tools

Copilot X integrates deeply with popular IDEs, providing real-time code review, optimization suggestions, and security vulnerability detection.

Early access is available for GitHub Enterprise customers.`,
    imageUrl: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&h=600&fit=crop",
    publishedAt: "2024-01-12T16:45:00Z",
    author: "David Kim",
    category: "DevTools",
    tags: ["GitHub", "AI", "Programming", "Microsoft"],
    status: "published",
    slug: "github-copilot-x-introduces-revolutionary-ai-pair-programming",
    readingTime: 4
  },
  {
    id: "5",
    title: "Tesla FSD Beta 12: AI Breakthrough or Overhyped Update?",
    summary: "Tesla's latest Full Self-Driving beta claims neural network improvements, but real-world testing reveals mixed results.",
    content: `# Tesla FSD Beta 12: AI Breakthrough or Overhyped Update?

Tesla has rolled out FSD Beta 12 to select users, claiming significant improvements in autonomous driving capabilities. Our analysis reveals a complex picture of progress and persistent challenges.

## Neural Network Architecture Changes

Beta 12 introduces a completely rewritten neural network architecture that Tesla claims processes visual data more efficiently and makes more human-like driving decisions.

## Real-World Performance

Testing in various scenarios shows marked improvement in highway driving and simple intersections, but complex urban environments still present challenges for the system.

## Safety Concerns

While Tesla reports reduced intervention rates, safety experts remain concerned about the system's handling of edge cases and unexpected scenarios.

## Regulatory Implications

The update comes as regulators worldwide are developing frameworks for autonomous vehicle deployment and safety standards.

Tesla plans wider rollout pending regulatory approval and further testing.`,
    imageUrl: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop",
    publishedAt: "2024-01-11T11:20:00Z",
    author: "Alex Thompson",
    category: "AI",
    tags: ["Tesla", "Autonomous Driving", "AI", "Transportation"],
    status: "published",
    slug: "tesla-fsd-beta-12-ai-breakthrough-or-overhyped-update",
    readingTime: 4
  }
];

// Utility functions for data manipulation
export const getFeaturedArticles = () => mockArticles.filter(article => article.featured);
export const getRecentArticles = (count: number = 6) => mockArticles.slice(0, count);
export const getArticleById = (id: string) => mockArticles.find(article => article.id === id);
export const getArticleBySlug = (slug: string) => mockArticles.find(article => article.slug === slug);
export const searchArticles = (query: string) => 
  mockArticles.filter(article => 
    article.title.toLowerCase().includes(query.toLowerCase()) ||
    article.summary.toLowerCase().includes(query.toLowerCase()) ||
    article.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
    article.author.toLowerCase().includes(query.toLowerCase())
  );
export const filterByStatus = (status: 'draft' | 'published' | 'all') => 
  status === 'all' ? mockArticles : mockArticles.filter(article => article.status === status);
export const filterByAuthor = (author: string) => 
  mockArticles.filter(article => article.author === author);
export const getUniqueAuthors = () => [...new Set(mockArticles.map(article => article.author))];
export const generateSlug = (title: string) => 
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');