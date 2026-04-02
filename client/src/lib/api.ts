import {
  Model,
  Lab,
  ResearchItem,
  UseCase,
  ComparisonRow,
  TrendingItem,
  BudgetTier,
  FilterState,
  SortOption,
  ApiResponse,
  PaginatedResponse,
  ChatConversation,
  ChatMessage,
  Agent
} from './types';

// Import JSON data directly
import modelsData from '../data/models.json';
import labsData from '../data/labs.json';
import researchData from '../data/research.json';
import useCasesData from '../data/usecases.json';
import comparisonData from '../data/comparison.json';
import trendingData from '../data/trending.json';
import budgetTiersData from '../data/budget-tiers.json';

// Type assertions
const models = modelsData as Model[];
const labs = labsData as Lab[];
const research = researchData as ResearchItem[];
const useCases = useCasesData as UseCase[];
const comparisonRows = comparisonData as ComparisonRow[];
const trendingItems = trendingData as TrendingItem[];
const budgetTiers = budgetTiersData as BudgetTier[];

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:3001';

type DiscoveryActionItem = {
  id: string;
  label: string;
  sub: string;
  intent: string;
  prompt: string;
};

type DiscoveryResolveResponse = {
  success: boolean;
  data: {
    intent: string;
    title: string;
    summary: string;
    prompt: string;
    route: string;
    query: string;
    source: string;
    suggestedModels: Model[];
  };
};

type ChatToolMode = 'voice-to-voice' | 'voice-to-text' | 'document-upload' | 'image-upload';

type ChatToolResponse = ApiResponse<{
  tool: ChatToolMode;
  reply: string;
  prompt?: string;
}>;

// Helper function to simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Helper function to extract price number from price string
const extractPriceNumber = (price: string): number => {
  const match = price.match(/\$?([0-9]+\.?[0-9]*)/);
  return match ? parseFloat(match[1]) : 0;
};

const getAuthToken = (): string | null => {
  const authData = getLocalStorage<{ user: any; token: string } | null>(AUTH_KEY, null);
  return authData?.token || null;
};

const buildUrl = (path: string, params?: Record<string, string | number | null | undefined>) => {
  const url = new URL(`${API_BASE_URL}${path}`);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.set(key, String(value));
      }
    }
  }

  return url.toString();
};

const apiRequest = async <T>(
  path: string,
  options: RequestInit = {},
): Promise<T> => {
  const headers = new Headers(options.headers);
  const token = getAuthToken();

  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }

  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload?.message || payload?.error || 'Request failed');
  }

  return payload as T;
};

// Main API functions
export const getModels = async (
  filter: FilterState = {
    search: '',
    lab: 'all',
    types: [],
    priceMax: null,
    minRating: null,
    sort: 'default'
  },
  page: number = 1,
  limit: number = 20
): Promise<PaginatedResponse<Model>> => {
  try {
    return await apiRequest<PaginatedResponse<Model>>(
      buildUrl('/models', {
        search: filter.search || undefined,
        lab: filter.lab !== 'all' ? filter.lab : undefined,
        types: filter.types.length > 0 ? filter.types.join(',') : undefined,
        priceMax: filter.priceMax ?? undefined,
        minRating: filter.minRating ?? undefined,
        sort: filter.sort !== 'default' ? filter.sort : undefined,
        page,
        limit,
      }).replace(API_BASE_URL, ''),
    );
  } catch {
  await delay(300); // Simulate network delay

  let filtered = [...models];

  // Apply search filter
  if (filter.search) {
    const searchLower = filter.search.toLowerCase();
    filtered = filtered.filter(model =>
      model.name.toLowerCase().includes(searchLower) ||
      model.desc.toLowerCase().includes(searchLower) ||
      model.tags.some(tag => tag.toLowerCase().includes(searchLower)) ||
      model.lab.toLowerCase().includes(searchLower)
    );
  }

  // Apply lab filter
  if (filter.lab && filter.lab !== 'all') {
    filtered = filtered.filter(model => model.lab === filter.lab);
  }

  // Apply types filter
  if (filter.types.length > 0) {
    filtered = filtered.filter(model =>
      filter.types.every(type => model.types.includes(type))
    );
  }

  // Apply price filter
  if (filter.priceMax !== null) {
    filtered = filtered.filter(model => model.priceStart <= filter.priceMax!);
  }

  // Apply rating filter
  if (filter.minRating !== null) {
    filtered = filtered.filter(model => model.rating >= filter.minRating!);
  }

  // Apply sorting
  switch (filter.sort) {
    case 'price-asc':
      filtered.sort((a, b) => a.priceStart - b.priceStart);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.priceStart - a.priceStart);
      break;
    case 'rating-desc':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'reviews-desc':
      filtered.sort((a, b) => b.reviews - a.reviews);
      break;
    // default: no sorting
  }

  // Apply pagination
  const total = filtered.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const end = start + limit;
  const paginatedData = filtered.slice(start, end);

  return {
    success: true,
    data: paginatedData,
    meta: {
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1
    }
  };
  }
};

export const getModelById = async (id: string): Promise<ApiResponse<Model>> => {
  try {
    return await apiRequest<ApiResponse<Model>>(`/models/${id}`);
  } catch {
  await delay(200);
  const model = models.find(m => m.id === id);

  if (!model) {
    return {
      success: false,
      data: null as any,
      error: `Model with ID "${id}" not found`
    };
  }

  return {
    success: true,
    data: model
  };
  }
};

export const getLabs = async (): Promise<ApiResponse<Lab[]>> => {
  try {
    return await apiRequest<ApiResponse<Lab[]>>('/models/labs');
  } catch {
  await delay(150);

  // Add modelCount to each lab
  const labsWithCount = labs.map(lab => ({
    ...lab,
    modelCount: models.filter(m => m.lab === lab.id).length
  }));

  return {
    success: true,
    data: labsWithCount
  };
  }
};

export const getTypes = async (): Promise<ApiResponse<string[]>> => {
  try {
    return await apiRequest<ApiResponse<string[]>>('/models/types');
  } catch {
  await delay(100);

  const allTypes = models.flatMap(model => model.types);
  const uniqueTypes = Array.from(new Set(allTypes)).sort();

  return {
    success: true,
    data: uniqueTypes
  };
  }
};

export const compareModels = async (ids: string[]): Promise<ApiResponse<Model[]>> => {
  try {
    return await apiRequest<ApiResponse<Model[]>>(
      `/models/compare?ids=${encodeURIComponent(ids.join(','))}`,
    );
  } catch {
  await delay(200);

  const comparedModels = models.filter(model => ids.includes(model.id));

  return {
    success: true,
    data: comparedModels
  };
  }
};

export const marketplaceSearch = async (
  filter: FilterState
): Promise<ApiResponse<Model[]>> => {
  const response = await getModels(filter, 1, 1000);

  return {
    success: response.success,
    data: response.data,
    meta: response.meta
  };
};

export const getResearchFeed = async (
  page: number = 1,
  limit: number = 10
): Promise<PaginatedResponse<ResearchItem>> => {
  await delay(200);

  const total = research.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const end = start + limit;
  const paginatedData = research.slice(start, end);

  return {
    success: true,
    data: paginatedData,
    meta: {
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1
    }
  };
};

export const getTrending = async (): Promise<ApiResponse<TrendingItem[]>> => {
  await delay(150);
  return {
    success: true,
    data: trendingItems
  };
};

export const getUseCases = async (): Promise<ApiResponse<UseCase[]>> => {
  await delay(150);
  return {
    success: true,
    data: useCases
  };
};

export const getComparisonData = async (): Promise<ApiResponse<ComparisonRow[]>> => {
  await delay(150);
  return {
    success: true,
    data: comparisonRows
  };
};

export const getBudgetTiers = async (): Promise<ApiResponse<BudgetTier[]>> => {
  await delay(150);
  return {
    success: true,
    data: budgetTiers
  };
};

export const getDiscoveryActions = async (): Promise<ApiResponse<DiscoveryActionItem[]>> => {
  try {
    return await apiRequest<ApiResponse<DiscoveryActionItem[]>>('/discover/actions');
  } catch {
    await delay(120);

    return {
      success: true,
      data: [
        { id: 'create-image', label: 'Create image', sub: 'Art, photos, designs', intent: 'image', prompt: 'Create a detailed image-generation prompt for my idea.' },
        { id: 'generate-audio', label: 'Generate Audio', sub: 'Voice, narration, sound', intent: 'audio', prompt: 'Help me generate audio for my project.' },
        { id: 'create-video', label: 'Create video', sub: 'Short clips, demos', intent: 'video', prompt: 'Help me create a video for my idea.' },
        { id: 'create-slides', label: 'Create slides', sub: 'Decks, presentations', intent: 'slides', prompt: 'Help me create a presentation deck.' },
        { id: 'create-infographs', label: 'Create Infographs', sub: 'Visual summaries', intent: 'infographic', prompt: 'Help me create an infographic.' },
        { id: 'create-quiz', label: 'Create quiz', sub: 'Tests, training, learning', intent: 'quiz', prompt: 'Help me create a quiz.' },
        { id: 'create-flashcards', label: 'Create Flashcards', sub: 'Study sets, recall', intent: 'flashcards', prompt: 'Help me create flashcards.' },
        { id: 'create-mindmap', label: 'Create Mind map', sub: 'Ideas, planning, structure', intent: 'mindmap', prompt: 'Help me create a mind map.' },
        { id: 'analyze-data', label: 'Analyze Data', sub: 'CSV, PDF, reports', intent: 'data', prompt: 'Help me analyze my data and summarize the key insights.' },
        { id: 'write-content', label: 'Write content', sub: 'Posts, emails, stories', intent: 'write', prompt: 'Help me write content.' },
        { id: 'code-generation', label: 'Code Generation', sub: 'Build, debug, refactor', intent: 'code', prompt: 'Help me with code generation and debugging.' },
        { id: 'document-analysis', label: 'Document Analysis', sub: 'Extract key info', intent: 'document', prompt: 'Help me analyze this document.' },
      ],
    };
  }
};

export const resolveDiscovery = async (data: {
  query?: string;
  action?: string;
  source?: string;
  attachments?: Array<{ type: string; name?: string }>;
}): Promise<DiscoveryResolveResponse> => {
  try {
    return await apiRequest<DiscoveryResolveResponse>('/discover/resolve', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  } catch {
    const query = `${data.query ?? ''} ${data.action ?? ''} ${data.source ?? ''}`.trim();
    const search = query.toLowerCase();
    const suggestedModels = models
      .filter((model) => {
        const haystack = [model.name, model.org, model.lab, model.desc, ...model.tags].join(' ').toLowerCase();
        return !search || haystack.includes(search.split(' ').slice(0, 2).join(' ')) || haystack.includes(search);
      })
      .slice(0, 6);

    return {
      success: true,
      data: {
        intent: data.action || 'search',
        title: data.action ? data.action : 'Model discovery',
        summary: 'Recommended models and next steps based on your query.',
        prompt: data.query || data.action || 'Help me explore the best AI models for my task.',
        route: '/get-started',
        query: data.query || '',
        source: data.source || 'search',
        suggestedModels,
      },
    };
  }
};

// Auth-related functions (localStorage mock)
const AUTH_KEY = 'nexusai_auth';
const USERS_KEY = 'nexusai_users';
const CHATS_KEY = 'nexusai_chats';
const AGENTS_KEY = 'nexusai_agents';

const getLocalStorage = <T>(key: string, defaultValue: T): T => {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const setLocalStorage = <T>(key: string, value: T): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('LocalStorage error:', error);
  }
};

export const register = async (data: {
  email: string;
  password: string;
  name: string;
}): Promise<ApiResponse<{ user: any; token: string }>> => {
  try {
    const response = await apiRequest<{
      success: boolean;
      data: any;
      access_token: string;
    }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    const authData = {
      user: response.data,
      token: response.access_token,
    };
    setLocalStorage(AUTH_KEY, authData);

    return {
      success: true,
      data: authData,
    };
  } catch {
  await delay(500);

  const users = getLocalStorage(USERS_KEY, [] as any[]);
  const existingUser = users.find(u => u.email === data.email);

  if (existingUser) {
    return {
      success: false,
      data: null as any,
      error: 'User already exists'
    };
  }

  const newUser = {
    id: `user_${Date.now()}`,
    email: data.email,
    name: data.name,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  setLocalStorage(USERS_KEY, users);

  const authData = {
    user: newUser,
    token: 'mock-jwt-token'
  };
  setLocalStorage(AUTH_KEY, authData);

  return {
    success: true,
    data: authData
  };
  }
};

export const login = async (data: {
  email: string;
  password: string;
}): Promise<ApiResponse<{ user: any; token: string }>> => {
  try {
    const response = await apiRequest<{
      success: boolean;
      data: any;
      access_token: string;
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    const authData = {
      user: response.data,
      token: response.access_token,
    };
    setLocalStorage(AUTH_KEY, authData);

    return {
      success: true,
      data: authData,
    };
  } catch {
  await delay(500);

  const users = getLocalStorage(USERS_KEY, [] as any[]);
  let user = users.find(u => u.email === data.email);

  // Mock: if user doesn't exist, create one
  if (!user) {
    user = {
      id: `user_${Date.now()}`,
      email: data.email,
      name: data.email.split('@')[0],
      createdAt: new Date().toISOString()
    };
    users.push(user);
    setLocalStorage(USERS_KEY, users);
  }

  const authData = {
    user,
    token: 'mock-jwt-token'
  };
  setLocalStorage(AUTH_KEY, authData);

  return {
    success: true,
    data: authData
  };
  }
};

export const logout = async (): Promise<ApiResponse<null>> => {
  await delay(200);
  setLocalStorage(AUTH_KEY, null);
  return {
    success: true,
    data: null
  };
};

export const getCurrentUser = async (): Promise<ApiResponse<any>> => {
  try {
    const response = await apiRequest<{ success: boolean; data: any }>('/auth/validate');
    return {
      success: response.success,
      data: response.data,
    };
  } catch {
  await delay(100);
  const authData = getLocalStorage<{ user: any; token: string } | null>(AUTH_KEY, null);
  return {
    success: !!authData?.user,
    data: authData?.user || null
  };
  }
};

// Chat functions
export const createConversation = async (data: {
  title: string;
  modelId: string;
}): Promise<ApiResponse<ChatConversation>> => {
  await delay(300);

  const conversations = getLocalStorage(CHATS_KEY, [] as ChatConversation[]);
  const newConversation: ChatConversation = {
    id: `chat_${Date.now()}`,
    title: data.title,
    modelId: data.modelId,
    messages: [],
    createdAt: new Date()
  };

  conversations.push(newConversation);
  setLocalStorage(CHATS_KEY, conversations);

  return {
    success: true,
    data: newConversation
  };
};

export const getConversations = async (): Promise<ApiResponse<ChatConversation[]>> => {
  await delay(200);
  const conversations = getLocalStorage(CHATS_KEY, [] as ChatConversation[]);
  return {
    success: true,
    data: conversations.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  };
};

export const sendMessage = async (
  conversationId: string,
  data: { role: 'user' | 'assistant' | 'system'; content: string }
): Promise<ApiResponse<ChatConversation>> => {
  await delay(400);

  const conversations = getLocalStorage(CHATS_KEY, [] as ChatConversation[]);
  const conversationIndex = conversations.findIndex(c => c.id === conversationId);

  if (conversationIndex === -1) {
    return {
      success: false,
      data: null as any,
      error: 'Conversation not found'
    };
  }

  const message: ChatMessage = {
    role: data.role,
    content: data.content,
    timestamp: new Date()
  };

  conversations[conversationIndex].messages.push(message);
  setLocalStorage(CHATS_KEY, conversations);

  // Simulate AI response after 1 second
  if (data.role === 'user') {
    setTimeout(async () => {
      const aiMessage: ChatMessage = {
        role: 'assistant',
        content: `This is a mock response to: "${data.content}". In a real app, this would be generated by the AI model.`,
        timestamp: new Date()
      };

      const updatedConversations = getLocalStorage(CHATS_KEY, [] as ChatConversation[]);
      const updatedIndex = updatedConversations.findIndex(c => c.id === conversationId);
      if (updatedIndex !== -1) {
        updatedConversations[updatedIndex].messages.push(aiMessage);
        setLocalStorage(CHATS_KEY, updatedConversations);
      }
    }, 1000);
  }

  return {
    success: true,
    data: conversations[conversationIndex]
  };
};

export const getConversation = async (id: string): Promise<ApiResponse<ChatConversation>> => {
  await delay(200);
  const conversations = getLocalStorage(CHATS_KEY, [] as ChatConversation[]);
  const conversation = conversations.find(c => c.id === id);

  if (!conversation) {
    return {
      success: false,
      data: null as any,
      error: 'Conversation not found'
    };
  }

  return {
    success: true,
    data: conversation
  };
};

export const runChatTool = async (data: {
  mode: ChatToolMode;
  transcript?: string;
  fileName?: string;
  mimeType?: string;
}): Promise<ChatToolResponse> => {
  try {
    return await apiRequest<ChatToolResponse>('/chat/tools', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  } catch {
    await delay(450);

    if (data.mode === 'voice-to-voice') {
      return {
        success: true,
        data: {
          tool: data.mode,
          reply: `I heard: "${data.transcript || 'your voice note'}". I can help you turn that into a plan, compare models, or continue the conversation by voice.`,
          prompt: data.transcript,
        },
      };
    }

    if (data.mode === 'voice-to-text') {
      return {
        success: true,
        data: {
          tool: data.mode,
          reply: `Transcript captured successfully. I converted your audio into text${data.transcript ? `: "${data.transcript}"` : ''}.`,
          prompt: data.transcript,
        },
      };
    }

    if (data.mode === 'document-upload') {
      return {
        success: true,
        data: {
          tool: data.mode,
          reply: `Document "${data.fileName || 'your file'}" uploaded. I can summarize it, extract key points, or recommend the best model for analyzing it.`,
        },
      };
    }

    return {
      success: true,
      data: {
        tool: data.mode,
        reply: `Image "${data.fileName || 'your image'}" added to chat. I can help describe it, generate prompts from it, or suggest multimodal models for it.`,
      },
    };
  }
};

// Agent functions
export const createAgent = async (data: {
  name: string;
  modelId: string;
  systemPrompt: string;
  tools: string[];
}): Promise<ApiResponse<Agent>> => {
  try {
    return await apiRequest<ApiResponse<Agent>>('/agents', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  } catch {
    await delay(300);

    const agents = getLocalStorage(AGENTS_KEY, [] as Agent[]);
    const newAgent: Agent = {
      id: `agent_${Date.now()}`,
      name: data.name,
      modelId: data.modelId,
      systemPrompt: data.systemPrompt,
      tools: data.tools,
      isActive: true
    };

    agents.push(newAgent);
    setLocalStorage(AGENTS_KEY, agents);

    return {
      success: true,
      data: newAgent
    };
  }
};

export const getAgents = async (): Promise<ApiResponse<Agent[]>> => {
  try {
    return await apiRequest<ApiResponse<Agent[]>>('/agents');
  } catch {
    await delay(200);
    const agents = getLocalStorage(AGENTS_KEY, [] as Agent[]);
    return {
      success: true,
      data: agents
    };
  }
};

export const updateAgent = async (
  id: string,
  data: Partial<Agent>
): Promise<ApiResponse<Agent>> => {
  try {
    return await apiRequest<ApiResponse<Agent>>(`/agents/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  } catch {
    await delay(300);

    const agents = getLocalStorage(AGENTS_KEY, [] as Agent[]);
    const agentIndex = agents.findIndex(a => a.id === id);

    if (agentIndex === -1) {
      return {
        success: false,
        data: null as any,
        error: 'Agent not found'
      };
    }

    agents[agentIndex] = { ...agents[agentIndex], ...data };
    setLocalStorage(AGENTS_KEY, agents);

    return {
      success: true,
      data: agents[agentIndex]
    };
  }
};

export const deleteAgent = async (id: string): Promise<ApiResponse<null>> => {
  try {
    return await apiRequest<ApiResponse<null>>(`/agents/${id}`, {
      method: 'DELETE',
    });
  } catch {
    await delay(200);

    const agents = getLocalStorage(AGENTS_KEY, [] as Agent[]);
    const filteredAgents = agents.filter(a => a.id !== id);
    setLocalStorage(AGENTS_KEY, filteredAgents);

    return {
      success: true,
      data: null
    };
  }
};
