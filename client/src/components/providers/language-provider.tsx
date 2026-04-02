'use client';

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from 'react';

export type LanguageCode = 'en' | 'es' | 'fr' | 'de' | 'ar';

type LanguageOption = {
  code: LanguageCode;
  name: string;
  nativeName: string;
};

type Dictionary = Record<string, string>;

const STORAGE_KEY = 'nexusai-language';

export const languages: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'es', name: 'Spanish', nativeName: 'Espanol' },
  { code: 'fr', name: 'French', nativeName: 'Francais' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'ar', name: 'Arabic', nativeName: 'Al-Arabiyya' },
];

const isLanguageCode = (value: string | null): value is LanguageCode =>
  value !== null && languages.some((item) => item.code === value);

const getStoredLanguage = (): LanguageCode => {
  if (typeof window === 'undefined') {
    return 'en';
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);
  return isLanguageCode(stored) ? stored : 'en';
};

const subscribeLanguage = (callback: () => void) => {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      callback();
    }
  };

  window.addEventListener('storage', handleStorage);
  return () => window.removeEventListener('storage', handleStorage);
};

const dictionaries: Record<LanguageCode, Dictionary> = {
  en: {
    'nav.chatHub': 'Chat Hub',
    'nav.marketplace': 'Marketplace',
    'nav.agents': 'Agents',
    'nav.research': 'Research',
    'nav.models': 'Models',
    'nav.api': 'API',
    'nav.privacy': 'Privacy',
    'nav.terms': 'Terms',
    'common.signIn': 'Sign in',
    'common.getStarted': 'Get Started',
    'common.live': 'Live',
    'common.open': 'Open',
    'common.details': 'Details',
    'common.loading': 'Loading',
    'common.send': 'Send',
    'common.working': 'Working...',
    'common.chat': 'Chat',
    'common.save': 'Save',
    'common.reset': 'Reset',
    'common.create': 'Create',
    'common.delete': 'Delete',
    'common.search': 'Search',
    'common.continue': 'Continue',
    'common.dismiss': 'Dismiss',
    'common.updatedDaily': 'updated daily',
    'footer.copyright': 'Copyright 2026 NexusAI. Model data is updated regularly.',

    'landing.badge': '525 models live · updated daily',
    'landing.title.pre': 'Find your perfect',
    'landing.title.highlight': 'AI model',
    'landing.title.post': 'with guided discovery',
    'landing.subtitle': 'You do not need to know anything about AI to get started. Just click the box below and we will do the rest together.',
    'landing.inputPlaceholder': 'Click here and type anything - or just say hi!',
    'landing.finding': 'Finding...',
    'landing.searchIconPrompt': 'Help me choose the best model for my project',
    'landing.discoveryResult': 'API discovery result',
    'landing.suggestedPrompt': 'Suggested prompt',
    'landing.browseByLab': 'Browse by AI Lab',
    'landing.seeAllLabs': 'See all labs',
    'landing.modelsAvailable': 'Models available',
    'landing.featuredModels': 'Featured Models',
    'landing.browseAll': 'Browse all 525',
    'landing.try': 'Try',
    'landing.scrollHint': 'Or scroll down to explore featured models and labs.',

    'chat.title': 'Chat Hub',
    'chat.headerBadge': 'Voice, docs, and images now flow straight into chat',
    'chat.sectionTitle': 'Chat with voice, docs, and images',
    'chat.sectionHint': 'Use the four icons in the composer to start a voice conversation, turn speech into text, upload a document, or add an image and keep every action visible in chat.',
    'chat.whatWouldYouLike': 'What would you like to do today?',
    'chat.voiceToolsVisible': 'Voice tools and uploads appear below as chat messages.',
    'chat.placeholder': 'Describe your project, ask a question, or use the four icons...',
    'chat.voiceToVoice': 'Voice to voice',
    'chat.audioToText': 'Audio to text',
    'chat.documentUpload': 'Document upload',
    'chat.addImage': 'Add image',
    'chat.howItWorks': 'How it works',
    'chat.howVoice': 'Mic starts a voice conversation and speaks the assistant reply aloud.',
    'chat.howText': 'The message icon listens and drops the transcript straight into chat.',
    'chat.howUpload': 'Documents and images appear as upload cards inside the conversation.',
    'chat.pickAssistant': 'Pick your assistant',
    'chat.searchModels': 'Search 525 models...',
    'chat.toolActions': 'Tool actions',
    'chat.toolActionsDesc': 'Mic speaks with the assistant, the second icon converts speech to text, then you can upload documents or images.',
    'chat.currentlySelected': 'Currently selected',
    'chat.rating': 'Rating',
    'chat.price': 'Price',
    'chat.versions': 'Versions',
    'chat.voiceBrowserSupport': 'Voice features need a browser with speech recognition support, such as Chrome or Edge.',
    'chat.voiceCaptureError': 'I could not capture your voice just now. Please try again.',
    'chat.uploadedDocument': 'Uploaded document',
    'chat.addedImage': 'Added image',
    'chat.assistantWelcome': 'Welcome to Chat Hub. Ask me anything about models, prompts, pricing, or use the four tool icons to talk, transcribe, upload documents, and add images.',
    'chat.assistantFollowup': 'I can help with that. If you want, I can compare models, explain tradeoffs, or recommend the best option for your task and budget.',
    'chat.voiceReplyName': 'Assistant voice reply',
    'chat.replayAvailable': 'Replay available',
    'chat.fromLandingPage': 'From landing page',

    'marketplace.badge': 'Marketplace',
    'marketplace.title': 'Model Marketplace',
    'marketplace.loadingCatalog': 'Loading model catalog from API...',
    'marketplace.subtitle': 'Browse and compare {count}+ AI models from top providers',
    'marketplace.searchPlaceholder': 'Search models, capabilities...',
    'marketplace.voiceSearch': 'Voice search',
    'marketplace.attachFile': 'Attach file',
    'marketplace.uploadImage': 'Upload image',
    'marketplace.aiLabs': 'AI Labs',
    'marketplace.needHelp': 'Need help choosing?',
    'marketplace.needHelpDesc': 'Chat with our AI guide for a personalized recommendation in 60 seconds.',
    'marketplace.provider': 'Provider',
    'marketplace.pricingModel': 'Pricing model',
    'marketplace.maxPrice': 'Max price /1M tokens',
    'marketplace.upTo': 'Up to ${value}',
    'marketplace.minRating': 'Min rating',
    'marketplace.licence': 'Licence',
    'marketplace.modelsFound': '{count} models found',
    'marketplace.showingJson': 'Showing JSON-backed models across providers, use cases, and pricing bands.',
    'marketplace.sortRelevance': 'Sort: Relevance',
    'marketplace.updatedDaily': 'Updated daily',
    'marketplace.loadingModels': 'Loading models...',
    'marketplace.fetchingCatalog': 'Fetching the latest catalog from the API.',
    'marketplace.noModels': 'No models found',
    'marketplace.adjustFilters': 'Try adjusting your filters to see more results.',

    'agents.title': 'Agent Builder',
    'agents.connected': 'Connected to API-backed agents',
    'agents.localSession': 'Session stored locally until you sign in',
    'agents.loadingAgents': 'Loading agents...',
    'agents.savedAgents': '{count} saved agents',
    'agents.savedAgentsLabel': 'Saved agents',
    'agents.manageWorkspace': 'Manage your workspace',
    'agents.searchAgents': 'Search agents and templates...',
    'agents.noAgents': 'No agents yet. Create one in the center panel.',
    'agents.buildTitle': 'Build an AI agent',
    'agents.buildSubtitle': 'Pick a model, define the role, attach the tools, and save the agent to your backend account.',
    'agents.prototypeNotice': 'You can still prototype locally, but signing in will save agents to the API-backed account store.',
    'agents.agentName': 'Agent name',
    'agents.agentNamePlaceholder': 'Customer Support Agent',
    'agents.model': 'Model',
    'agents.systemPrompt': 'System prompt',
    'agents.systemPromptPlaceholder': 'Describe the agent role, tone, guardrails, and behavior...',
    'agents.tools': 'Tools',
    'agents.createAgent': 'Create agent',
    'agents.saving': 'Saving...',
    'agents.selectedForAgent': 'Selected for this agent',
    'agents.chooseModelHint': 'Choose a model from the form to see its details here.',
    'agents.quickDelete': 'Delete',

    'login.backendEnabled': 'Backend auth enabled',
    'login.secureSession': 'Secure session',
    'login.signedInNotice': 'You are signed in. This page will stay open so you can keep using the form or switch accounts.',
    'login.title': 'Sign in to NexusAI',
    'login.subtitle': 'Continue into Chat Hub, Get Started, and your saved workspace with one login. Your session is stored by the backend and checked on page load.',
    'login.keepChatHistory': 'Keep chat history',
    'login.saveModelChoices': 'Save model choices',
    'login.accessSavedAgents': 'Access saved agents',
    'login.demoAccounts': 'Demo accounts',
    'login.accountAccess': 'Account access',
    'login.createAccount': 'Create your account',
    'login.welcomeBack': 'Welcome back',
    'login.switchToSignIn': 'Switch to sign in',
    'login.needAccount': 'Need an account?',
    'login.name': 'Name',
    'login.namePlaceholder': 'Your name',
    'login.email': 'Email',
    'login.emailPlaceholder': 'you@example.com',
    'login.password': 'Password',
    'login.passwordPlaceholder': 'Enter your password',
    'login.hidePassword': 'Hide password',
    'login.showPassword': 'Show password',
    'login.rememberDevice': 'Remember this device',
    'login.forgotPassword': 'Forgot password?',
    'login.pleaseWait': 'Please wait...',
    'login.createAccountCta': 'Create account',
    'login.apiBackedFlow': 'API-backed flow',
    'login.flowStep1': '1. Sign in or create an account.',
    'login.flowStep2': '2. The backend issues a JWT and stores it in the browser.',
    'login.flowStep3': '3. You are redirected to Get Started automatically.',

    'research.title': 'AI Research Feed',
    'research.subtitle': 'Stay updated with the latest developments, breakthroughs, and trends in AI research from leading labs and institutions.',
    'research.loading': 'Loading research feed...',

    'getStarted.title': 'Get Started',
    'getStarted.badgeLoading': 'Loading models from API...',
    'getStarted.badgeReady': 'Guided setup for model selection',
    'getStarted.pickAssistant': 'Pick your assistant',
    'getStarted.searchModels': 'Search 525 models...',
    'getStarted.needHelp': 'Need help choosing?',
    'getStarted.needHelpDesc': 'Ask the guide to compare models for your use case, budget, and speed.',
    'getStarted.heroTitle': 'Welcome! I am here to help you',
    'getStarted.heroSubtitle': 'No tech background needed. Tell me what you would like to achieve and I will help you discover what is possible, step by step.',
    'getStarted.whatWouldYouLike': 'What would you like to do today?',
    'getStarted.orType': 'Or type anything below',
    'getStarted.placeholder': 'Describe your project, ask a question, or just say hi - I am here to help...',
    'getStarted.voiceInput': 'Voice input',
    'getStarted.attachFile': 'Attach file',
    'getStarted.useCases': 'Use cases',
    'getStarted.monitor': 'Monitor the situation',
    'getStarted.prototype': 'Create a prototype',
    'getStarted.businessPlan': 'Build a business plan',
    'getStarted.analyze': 'Analyze & research',
    'getStarted.learn': 'Learn something',
    'getStarted.activeModel': 'Active model',
    'getStarted.currentlySelected': 'Currently selected',
    'getStarted.trendingModels': 'Trending models',
    'getStarted.quickSwitch': 'Quick switch',
    'getStarted.loadingQuickSwitch': 'Loading quick switch models...',
  },
  es: {
    'nav.chatHub': 'Chat',
    'nav.marketplace': 'Mercado',
    'nav.agents': 'Agentes',
    'nav.research': 'Investigacion',
    'nav.models': 'Modelos',
    'common.signIn': 'Entrar',
    'common.getStarted': 'Comenzar',
    'common.send': 'Enviar',
    'common.chat': 'Chat',
    'landing.title.pre': 'Encuentra tu',
    'landing.title.highlight': 'modelo de IA',
    'landing.title.post': 'con descubrimiento guiado',
    'landing.subtitle': 'No necesitas saber nada de IA para empezar. Haz clic abajo y nosotros hacemos el resto contigo.',
    'chat.voiceToVoice': 'Voz a voz',
    'chat.audioToText': 'Audio a texto',
    'chat.documentUpload': 'Subir documento',
    'chat.addImage': 'Agregar imagen',
    'marketplace.title': 'Mercado de Modelos',
    'agents.title': 'Constructor de Agentes',
    'login.title': 'Entrar a NexusAI',
    'research.title': 'Novedades de Investigacion IA',
    'getStarted.title': 'Comenzar',
  },
  fr: {
    'nav.chatHub': 'Chat',
    'nav.marketplace': 'Marche',
    'nav.agents': 'Agents',
    'nav.research': 'Recherche',
    'nav.models': 'Modeles',
    'common.signIn': 'Connexion',
    'common.getStarted': 'Commencer',
    'common.send': 'Envoyer',
    'common.chat': 'Chat',
    'landing.title.pre': 'Trouvez votre',
    'landing.title.highlight': 'modele IA',
    'landing.title.post': 'avec decouverte guidee',
    'chat.voiceToVoice': 'Voix vers voix',
    'chat.audioToText': 'Audio en texte',
    'chat.documentUpload': 'Televerser un document',
    'chat.addImage': 'Ajouter une image',
    'marketplace.title': 'Marche des Modeles',
    'agents.title': 'Creation d Agents',
    'login.title': 'Connexion a NexusAI',
    'research.title': 'Flux Recherche IA',
    'getStarted.title': 'Commencer',
  },
  de: {
    'nav.chatHub': 'Chat',
    'nav.marketplace': 'Marktplatz',
    'nav.agents': 'Agenten',
    'nav.research': 'Forschung',
    'nav.models': 'Modelle',
    'common.signIn': 'Anmelden',
    'common.getStarted': 'Loslegen',
    'common.send': 'Senden',
    'common.chat': 'Chat',
    'landing.title.pre': 'Finde dein perfektes',
    'landing.title.highlight': 'KI-Modell',
    'landing.title.post': 'mit gefuhrter Entdeckung',
    'chat.voiceToVoice': 'Sprache zu Sprache',
    'chat.audioToText': 'Audio zu Text',
    'chat.documentUpload': 'Dokument hochladen',
    'chat.addImage': 'Bild hinzufugen',
    'marketplace.title': 'Modell Marktplatz',
    'agents.title': 'Agent Builder',
    'login.title': 'Bei NexusAI anmelden',
    'research.title': 'KI Forschungsfeed',
    'getStarted.title': 'Loslegen',
  },
  ar: {
    'nav.chatHub': 'مركز الدردشة',
    'nav.marketplace': 'السوق',
    'nav.agents': 'الوكلاء',
    'nav.research': 'الابحاث',
    'nav.models': 'النماذج',
    'common.signIn': 'تسجيل الدخول',
    'common.getStarted': 'ابدأ',
    'common.send': 'ارسال',
    'common.chat': 'دردشة',
    'landing.title.pre': 'اعثر على',
    'landing.title.highlight': 'نموذج الذكاء الاصطناعي',
    'landing.title.post': 'المناسب لك',
    'chat.voiceToVoice': 'صوت الى صوت',
    'chat.audioToText': 'صوت الى نص',
    'chat.documentUpload': 'رفع مستند',
    'chat.addImage': 'اضافة صورة',
    'marketplace.title': 'سوق النماذج',
    'agents.title': 'منشئ الوكلاء',
    'login.title': 'تسجيل الدخول الى NexusAI',
    'research.title': 'موجز ابحاث الذكاء الاصطناعي',
    'getStarted.title': 'ابدأ',
  },
};

type LanguageContextValue = {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  languages: LanguageOption[];
  direction: 'ltr' | 'rtl';
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore<LanguageCode>(
    subscribeLanguage,
    getStoredLanguage,
    () => 'en',
  );

  const setLanguage = (nextLanguage: LanguageCode) => {
    if (typeof window === 'undefined') {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, nextLanguage);
    window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY, newValue: nextLanguage }));
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => {
    const merged = { ...dictionaries.en, ...(dictionaries[language] ?? {}) };

    return {
      language,
      setLanguage,
      t: (key, vars) => {
        const template = merged[key] ?? dictionaries.en[key] ?? key;
        if (!vars) {
          return template;
        }

        return Object.entries(vars).reduce(
          (result, [name, value]) => result.replaceAll(`{${name}}`, String(value)),
          template,
        );
      },
      languages,
      direction: language === 'ar' ? 'rtl' : 'ltr',
    };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }

  return context;
}
