// Model interfaces
export interface ModelVariation {
  id: string;
  icon: string;
  name: string;
  tag: string;
  desc: string;
  ctx: string;
  speed: string;
  price: string;
  updated: string;
  badge: string;
  benefits: string[];
}

export interface ModelComparison {
  context: string;
  input: string;
  output: string;
  multimodal: boolean;
  speed: string;
  bestFor: string;
}

export interface PromptExample {
  useCase: string;
  prompt: string;
}

export interface Model {
  id: string;
  icon: string;
  bg: string;
  name: string;
  lab: string;
  org: string;
  desc: string;
  tags: string[];
  badge: string;
  badgeClass: string;
  rating: number;
  reviews: number;
  price: string;
  types: string[];
  priceStart: number;
  isFeatured: boolean;
  isTrending: boolean;
  trendingOrder: number;
  variations: ModelVariation[];
  comparison: ModelComparison | null;
  promptExamples: PromptExample[];
}

// Lab interface
export interface Lab {
  id: string;
  name: string;
  icon: string;
  color: string;
  modelCount?: number; // Will be computed
}

// Research interface
export interface ResearchItem {
  date: string;
  org: string;
  title: string;
  summary: string;
}

// UseCase interface
export interface UseCase {
  icon: string;
  title: string;
  desc: string;
  prompt: string;
  models: string[];
}

// Comparison row interface
export interface ComparisonRow {
  icon: string;
  name: string;
  org: string;
  context: string;
  input: string;
  output: string;
  multimodal: boolean;
  speed: string;
  bestFor: string;
}

// Trending item interface
export interface TrendingItem {
  badge: string;
  badgeBg: string;
  badgeColor: string;
  org: string;
  title: string;
  summary: string;
}

// Budget tier interface
export interface BudgetTier {
  icon: string;
  title: string;
  bg: string;
  border: string;
  color: string;
  desc: string;
  count: string;
  modelIds: string[];
}

// Filter state interface
export interface FilterState {
  search: string;
  lab: string;
  types: string[];
  priceMax: number | null;
  minRating: number | null;
  sort: 'default' | 'price-asc' | 'price-desc' | 'rating-desc' | 'reviews-desc';
}

// Auth state interface
export interface AuthState {
  user: {
    id: string;
    email: string;
    name: string;
  } | null;
  token: string | null;
  isAuthenticated: boolean;
}

// Chat interfaces
export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

export interface ChatConversation {
  id: string;
  title: string;
  modelId: string;
  messages: ChatMessage[];
  createdAt: Date;
}

// Agent interface
export interface Agent {
  id: string;
  name: string;
  modelId: string;
  systemPrompt: string;
  tools: string[];
  isActive: boolean;
}

// Paginated response interface
export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// API response interface
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: Record<string, any>;
  error?: string;
}

// Sort options
export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating-desc' | 'reviews-desc';