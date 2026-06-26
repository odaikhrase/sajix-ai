export interface BusinessProfile {
  instagramUrl: string;
  businessName: string;
  industry: string;
  location: string;
  targetAudience: string;
  description: string;
  products: string;
  contentGoal: string;
}

export interface AnalysisReport {
  id: string;
  createdAt: string;
  profile: BusinessProfile;
  overview: string;
  targetAudienceInsight: string;
  contentPillars: ContentPillar[];
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  postingStrategy: PostingStrategy;
  scores: Scores;
  nextSteps: string[];
}

export interface ContentPillar {
  title: string;
  description: string;
  icon: string;
  examples: string[];
}

export interface PostingStrategy {
  frequency: string;
  bestTimes: string[];
  formats: string[];
  description: string;
}

export interface Scores {
  engagement: number;
  consistency: number;
  growthPotential: number;
  contentQuality: number;
  audienceAlignment: number;
}

export interface ContentIdea {
  id: string;
  title: string;
  description: string;
  format: 'Reel' | 'Static Post' | 'Story' | 'Carousel';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  estimatedEngagement: string;
  hook: string;
  hashtags: string[];
  saved?: boolean;
}

export interface ViralHook {
  id: string;
  text: string;
  category: 'Funny' | 'Educational' | 'Emotional' | 'Sales' | 'Community' | 'Controversial';
  effectiveness: number;
  saved?: boolean;
}

export interface Caption {
  id: string;
  text: string;
  tone: string;
  hashtags: string[];
  cta: string;
  saved?: boolean;
}

export interface Trend {
  id: string;
  name: string;
  platform: string;
  popularity: number;
  relevance: number;
  whyItWorks: string;
  suggestedIdea: string;
}

export interface Competitor {
  id: string;
  name: string;
  handle: string;
  followers: string;
  engagementRate: string;
  bestContentType: string;
  postingFrequency: string;
  strengths: string[];
  recommendation: string;
}

export interface CalendarEntry {
  id: string;
  date: string;
  dayOfWeek: string;
  postType: string;
  topic: string;
  hook: string;
  captionIdea: string;
  hashtags: string[];
  status: 'Planned' | 'Draft' | 'Posted';
}

export interface AnalyticsData {
  followerGrowth: { date: string; followers: number }[];
  reach: { date: string; value: number }[];
  engagement: { date: string; rate: number }[];
  contentPerformance: { type: string; score: number }[];
  bestPostingTimes: string[];
  savedIdeasCount: number;
  completedPosts: number;
  totalReach: number;
  avgEngagement: number;
}

export interface SavedItem {
  id: string;
  type: 'idea' | 'hook' | 'caption' | 'calendar' | 'competitor';
  title: string;
  content: string;
  savedAt: string;
  tags: string[];
}
