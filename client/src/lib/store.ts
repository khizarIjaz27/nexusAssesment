import { create } from 'zustand';
import {
  Model,
  FilterState,
  ChatConversation,
  ChatMessage,
  Agent,
  SortOption
} from './types';
import * as api from './api';

// Auth store
interface AuthStore {
  user: any | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,

  login: async (email: string, password: string) => {
    set({ loading: true, error: null });
    try {
      const response = await api.login({ email, password });
      if (response.success) {
        set({
          user: response.data.user,
          token: response.data.token,
          isAuthenticated: true,
          loading: false
        });
      } else {
        set({ error: response.error || 'Login failed', loading: false });
      }
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  register: async (email: string, password: string, name: string) => {
    set({ loading: true, error: null });
    try {
      const response = await api.register({ email, password, name });
      if (response.success) {
        set({
          user: response.data.user,
          token: response.data.token,
          isAuthenticated: true,
          loading: false
        });
      } else {
        set({ error: response.error || 'Registration failed', loading: false });
      }
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  logout: async () => {
    set({ loading: true });
    try {
      await api.logout();
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false
      });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  checkAuth: async () => {
    set({ loading: true });
    try {
      const response = await api.getCurrentUser();
      if (response.success && response.data) {
        set({
          user: response.data,
          isAuthenticated: true,
          loading: false
        });
      } else {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          loading: false
        });
      }
    } catch (error: any) {
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        error: error.message
      });
    }
  },

  clearError: () => set({ error: null })
}));

// Model store
interface ModelStore {
  models: Model[];
  loading: boolean;
  filters: FilterState;
  totalPages: number;
  totalModels: number;
  currentPage: number;
  error: string | null;
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  fetchModels: (page?: number) => Promise<void>;
}

const defaultFilters: FilterState = {
  search: '',
  lab: 'all',
  types: [],
  priceMax: null,
  minRating: null,
  sort: 'default' as SortOption
};

export const useModelStore = create<ModelStore>((set, get) => ({
  models: [],
  loading: false,
  filters: defaultFilters,
  totalPages: 0,
  totalModels: 0,
  currentPage: 1,
  error: null,

  setFilters: (newFilters) => {
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
      currentPage: 1 // Reset to first page when filters change
    }));
    // Auto-refresh models when filters change
    get().fetchModels(1);
  },

  resetFilters: () => {
    set({ filters: defaultFilters, currentPage: 1 });
    get().fetchModels(1);
  },

  fetchModels: async (page = 1) => {
    set({ loading: true, error: null });
    try {
      const { filters } = get();
      const response = await api.getModels(filters, page, 20);
      if (response.success) {
        set({
          models: response.data,
          totalPages: response.meta.totalPages,
          totalModels: response.meta.total,
          currentPage: page,
          loading: false
        });
      } else {
        set({ error: 'Failed to fetch models', loading: false });
      }
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  }
}));

// Chat store
interface ChatStore {
  conversations: ChatConversation[];
  activeConversation: ChatConversation | null;
  messages: ChatMessage[];
  loading: boolean;
  error: string | null;
  createConversation: (title: string, modelId: string) => Promise<ChatConversation>;
  fetchConversations: () => Promise<void>;
  setActiveConversation: (conversation: ChatConversation | null) => void;
  sendMessage: (content: string, role?: 'user' | 'assistant' | 'system') => Promise<void>;
  fetchConversation: (id: string) => Promise<void>;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  conversations: [],
  activeConversation: null,
  messages: [],
  loading: false,
  error: null,

  createConversation: async (title: string, modelId: string) => {
    set({ loading: true, error: null });
    try {
      const response = await api.createConversation({ title, modelId });
      if (response.success) {
        const newConversation = response.data;
        set((state) => ({
          conversations: [newConversation, ...state.conversations],
          activeConversation: newConversation,
          messages: newConversation.messages,
          loading: false
        }));
        return newConversation;
      } else {
        set({ error: response.error || 'Failed to create conversation', loading: false });
        throw new Error(response.error);
      }
    } catch (error: any) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  fetchConversations: async () => {
    set({ loading: true, error: null });
    try {
      const response = await api.getConversations();
      if (response.success) {
        set({
          conversations: response.data,
          loading: false
        });
      } else {
        set({ error: 'Failed to fetch conversations', loading: false });
      }
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  setActiveConversation: (conversation) => {
    set({
      activeConversation: conversation,
      messages: conversation?.messages || []
    });
  },

  sendMessage: async (content: string, role: 'user' | 'assistant' | 'system' = 'user') => {
    const { activeConversation } = get();
    if (!activeConversation) {
      set({ error: 'No active conversation' });
      return;
    }

    // Optimistically add message to UI
    const newMessage: ChatMessage = {
      role,
      content,
      timestamp: new Date()
    };

    set((state) => ({
      messages: [...state.messages, newMessage]
    }));

    // Send to API
    try {
      await api.sendMessage(activeConversation.id, { role, content });
      // The API will handle adding the AI response via setTimeout
    } catch (error: any) {
      set({ error: error.message });
    }
  },

  fetchConversation: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const response = await api.getConversation(id);
      if (response.success) {
        set({
          activeConversation: response.data,
          messages: response.data.messages,
          loading: false
        });
      } else {
        set({ error: response.error || 'Failed to fetch conversation', loading: false });
      }
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  }
}));

// Filter store (for components that need just filter state)
interface FilterStore {
  search: string;
  lab: string;
  types: string[];
  priceMax: number | null;
  minRating: number | null;
  sort: SortOption;
  setSearch: (search: string) => void;
  setLab: (lab: string) => void;
  setTypes: (types: string[]) => void;
  addType: (type: string) => void;
  removeType: (type: string) => void;
  setPriceMax: (priceMax: number | null) => void;
  setMinRating: (minRating: number | null) => void;
  setSort: (sort: SortOption) => void;
  resetFilters: () => void;
}

export const useFilterStore = create<FilterStore>((set) => ({
  search: '',
  lab: 'all',
  types: [],
  priceMax: null,
  minRating: null,
  sort: 'default',

  setSearch: (search) => set({ search }),
  setLab: (lab) => set({ lab }),
  setTypes: (types) => set({ types }),
  addType: (type) => set((state) => ({
    types: [...state.types, type]
  })),
  removeType: (type) => set((state) => ({
    types: state.types.filter(t => t !== type)
  })),
  setPriceMax: (priceMax) => set({ priceMax }),
  setMinRating: (minRating) => set({ minRating }),
  setSort: (sort) => set({ sort }),
  resetFilters: () => set({
    search: '',
    lab: 'all',
    types: [],
    priceMax: null,
    minRating: null,
    sort: 'default'
  })
}));

// Agent store
interface AgentStore {
  agents: Agent[];
  loading: boolean;
  error: string | null;
  fetchAgents: () => Promise<void>;
  createAgent: (data: {
    name: string;
    modelId: string;
    systemPrompt: string;
    tools: string[];
  }) => Promise<Agent>;
  updateAgent: (id: string, data: Partial<Agent>) => Promise<void>;
  deleteAgent: (id: string) => Promise<void>;
}

export const useAgentStore = create<AgentStore>((set, get) => ({
  agents: [],
  loading: false,
  error: null,

  fetchAgents: async () => {
    set({ loading: true, error: null });
    try {
      const response = await api.getAgents();
      if (response.success) {
        set({
          agents: response.data,
          loading: false
        });
      } else {
        set({ error: 'Failed to fetch agents', loading: false });
      }
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  createAgent: async (data) => {
    set({ loading: true, error: null });
    try {
      const response = await api.createAgent(data);
      if (response.success) {
        const newAgent = response.data;
        set((state) => ({
          agents: [...state.agents, newAgent],
          loading: false
        }));
        return newAgent;
      } else {
        set({ error: response.error || 'Failed to create agent', loading: false });
        throw new Error(response.error);
      }
    } catch (error: any) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  updateAgent: async (id: string, data: Partial<Agent>) => {
    set({ loading: true, error: null });
    try {
      const response = await api.updateAgent(id, data);
      if (response.success) {
        set((state) => ({
          agents: state.agents.map(agent =>
            agent.id === id ? { ...agent, ...data } : agent
          ),
          loading: false
        }));
      } else {
        set({ error: response.error || 'Failed to update agent', loading: false });
      }
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  deleteAgent: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const response = await api.deleteAgent(id);
      if (response.success) {
        set((state) => ({
          agents: state.agents.filter(agent => agent.id !== id),
          loading: false
        }));
      } else {
        set({ error: response.error || 'Failed to delete agent', loading: false });
      }
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  }
}));