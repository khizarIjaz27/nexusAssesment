import { Injectable } from '@nestjs/common';
import { ModelsService } from '../models/models.service';
import { DiscoverDto } from './dto/discover.dto';

type DiscoveryIntent =
  | 'search'
  | 'image'
  | 'audio'
  | 'video'
  | 'slides'
  | 'infographic'
  | 'quiz'
  | 'flashcards'
  | 'mindmap'
  | 'data'
  | 'write'
  | 'code'
  | 'document'
  | 'agents'
  | 'explore';

const ACTION_LIBRARY: Record<string, { intent: DiscoveryIntent; title: string; summary: string; prompt: string; route: string }> = {
  'create image': {
    intent: 'image',
    title: 'Image generation',
    summary: 'Best image models and a prompt starter for your visual idea.',
    prompt: 'Create a detailed image-generation prompt for my idea. Include subject, style, lighting, composition, and negative prompts.',
    route: '/chat',
  },
  'generate audio': {
    intent: 'audio',
    title: 'Audio generation',
    summary: 'Voice, narration, and sound prompt guidance.',
    prompt: 'Help me generate audio for my project. Give me a voice script, tone guidance, and recommended audio model.',
    route: '/chat',
  },
  'create video': {
    intent: 'video',
    title: 'Video generation',
    summary: 'Storyboard and model recommendations for video creation.',
    prompt: 'Help me create a video for my idea. Break it into scenes and recommend the best video model.',
    route: '/chat',
  },
  'create slides': {
    intent: 'slides',
    title: 'Slides',
    summary: 'Deck planning and presentation-ready prompt help.',
    prompt: 'Help me create a presentation deck. Give me a structure, slide titles, and talking points.',
    route: '/chat',
  },
  'create infographs': {
    intent: 'infographic',
    title: 'Infographics',
    summary: 'Visual summary ideas and the best model fit.',
    prompt: 'Help me create an infographic. Suggest a layout, sections, and concise copy.',
    route: '/chat',
  },
  'create quiz': {
    intent: 'quiz',
    title: 'Quizzes',
    summary: 'Question generation for learning and assessment.',
    prompt: 'Help me create a quiz. Generate questions, answers, and difficulty levels.',
    route: '/chat',
  },
  'create flashcards': {
    intent: 'flashcards',
    title: 'Flashcards',
    summary: 'Study set generation for recall and revision.',
    prompt: 'Help me create flashcards. Turn my topic into short question-answer cards.',
    route: '/chat',
  },
  'create mind map': {
    intent: 'mindmap',
    title: 'Mind maps',
    summary: 'Idea structuring and concept mapping.',
    prompt: 'Help me create a mind map. Organize my topic into branches and subtopics.',
    route: '/chat',
  },
  'analyze data': {
    intent: 'data',
    title: 'Data analysis',
    summary: 'Models suited for spreadsheets, CSVs, and reports.',
    prompt: 'Help me analyze my data and summarize the key insights. Recommend the best model for long context and analysis.',
    route: '/chat',
  },
  'write content': {
    intent: 'write',
    title: 'Writing',
    summary: 'Content drafts, emails, posts, and stories.',
    prompt: 'Help me write content. Give me a polished draft and recommend the best model for writing.',
    route: '/chat',
  },
  'code generation': {
    intent: 'code',
    title: 'Code generation',
    summary: 'Best coding models and prompt guidance.',
    prompt: 'Help me with code generation and debugging. Recommend the best coding model and produce a clear implementation plan.',
    route: '/chat',
  },
  'document analysis': {
    intent: 'document',
    title: 'Document analysis',
    summary: 'PDF and document extraction guidance.',
    prompt: 'Help me analyze this document. Extract key information, summarize it, and recommend the best large-context model.',
    route: '/chat',
  },
  'ai agents': {
    intent: 'agents',
    title: 'AI agents',
    summary: 'Agent workflow planning and model selection.',
    prompt: 'Help me build an AI agent. Recommend the best model, tools, and system prompt structure.',
    route: '/agents',
  },
  'just exploring': {
    intent: 'explore',
    title: 'Exploration',
    summary: 'A gentle tour of what you can do with AI.',
    prompt: 'I am just exploring what AI can do. Show me the best starting points and recommend models by use case.',
    route: '/get-started',
  },
};

@Injectable()
export class DiscoveryService {
  constructor(private readonly modelsService: ModelsService) {}

  private detectIntent(text: string): DiscoveryIntent {
    const q = text.toLowerCase();
    if (/(image|art|illustration|design|photo)/.test(q)) return 'image';
    if (/(audio|voice|sound|speech|podcast)/.test(q)) return 'audio';
    if (/(video|clip|movie|film)/.test(q)) return 'video';
    if (/(slide|presentation|deck)/.test(q)) return 'slides';
    if (/(infograph|infographic)/.test(q)) return 'infographic';
    if (/(quiz|test|assessment)/.test(q)) return 'quiz';
    if (/(flashcard|study card)/.test(q)) return 'flashcards';
    if (/(mind map|mindmap|brainstorm|outline)/.test(q)) return 'mindmap';
    if (/(data|csv|spreadsheet|report|analytics|analyze|analyse)/.test(q)) return 'data';
    if (/(code|debug|program|develop|build app|website)/.test(q)) return 'code';
    if (/(write|content|email|post|blog|story)/.test(q)) return 'write';
    if (/(document|pdf|paper|file|extract)/.test(q)) return 'document';
    if (/(agent|workflow|automation|bot)/.test(q)) return 'agents';
    if (/(explor|what can ai|show me)/.test(q)) return 'explore';
    return 'search';
  }

  private buildActionFromText(text: string) {
    const key = Object.keys(ACTION_LIBRARY).find((candidate) => text.toLowerCase().includes(candidate));
    if (key) return ACTION_LIBRARY[key];
    return null;
  }

  async getActions() {
    return {
      success: true,
      data: [
        {
          id: 'create-image',
          label: 'Create image',
          sub: 'Art, photos, designs',
          intent: 'image',
          prompt: ACTION_LIBRARY['create image'].prompt,
        },
        {
          id: 'generate-audio',
          label: 'Generate Audio',
          sub: 'Voice, narration, sound',
          intent: 'audio',
          prompt: ACTION_LIBRARY['generate audio'].prompt,
        },
        {
          id: 'create-video',
          label: 'Create video',
          sub: 'Short clips, demos',
          intent: 'video',
          prompt: ACTION_LIBRARY['create video'].prompt,
        },
        {
          id: 'create-slides',
          label: 'Create slides',
          sub: 'Decks, presentations',
          intent: 'slides',
          prompt: ACTION_LIBRARY['create slides'].prompt,
        },
        {
          id: 'create-infographs',
          label: 'Create Infographs',
          sub: 'Visual summaries',
          intent: 'infographic',
          prompt: ACTION_LIBRARY['create infographs'].prompt,
        },
        {
          id: 'create-quiz',
          label: 'Create quiz',
          sub: 'Tests, training, learning',
          intent: 'quiz',
          prompt: ACTION_LIBRARY['create quiz'].prompt,
        },
        {
          id: 'create-flashcards',
          label: 'Create Flashcards',
          sub: 'Study sets, recall',
          intent: 'flashcards',
          prompt: ACTION_LIBRARY['create flashcards'].prompt,
        },
        {
          id: 'create-mindmap',
          label: 'Create Mind map',
          sub: 'Ideas, planning, structure',
          intent: 'mindmap',
          prompt: ACTION_LIBRARY['create mind map'].prompt,
        },
        {
          id: 'analyze-data',
          label: 'Analyze Data',
          sub: 'CSV, PDF, reports',
          intent: 'data',
          prompt: ACTION_LIBRARY['analyze data'].prompt,
        },
        {
          id: 'write-content',
          label: 'Write content',
          sub: 'Posts, emails, stories',
          intent: 'write',
          prompt: ACTION_LIBRARY['write content'].prompt,
        },
        {
          id: 'code-generation',
          label: 'Code Generation',
          sub: 'Build, debug, refactor',
          intent: 'code',
          prompt: ACTION_LIBRARY['code generation'].prompt,
        },
        {
          id: 'document-analysis',
          label: 'Document Analysis',
          sub: 'Extract key info',
          intent: 'document',
          prompt: ACTION_LIBRARY['document analysis'].prompt,
        },
      ],
    };
  }

  async resolve(input: DiscoverDto) {
    const text = `${input.query ?? ''} ${input.action ?? ''} ${input.source ?? ''}`.trim();
    const actionInfo = this.buildActionFromText(text) ?? ACTION_LIBRARY[input.action?.toLowerCase() ?? ''] ?? null;
    const intent = actionInfo?.intent ?? this.detectIntent(text || input.query || 'search');
    const searchText = input.query?.trim() || input.action?.trim() || text;

    const modelsResponse = searchText
      ? await this.modelsService.search({ search: searchText })
      : await this.modelsService.findAll(
          {
            search: '',
            lab: '',
            types: '',
            priceMax: undefined as any,
            minRating: undefined as any,
            sort: '',
          } as any,
          { page: 1, limit: 12 },
        );

    const models = Array.isArray(modelsResponse.data) ? modelsResponse.data : [];
    const suggestedModels = models.slice(0, 6);

    const prompt = actionInfo?.prompt ?? this.buildDefaultPrompt(intent, input.query ?? '');
    const route = actionInfo?.route ?? (intent === 'agents' ? '/agents' : intent === 'search' ? '/get-started' : '/chat');

    return {
      success: true,
      data: {
        intent,
        title: actionInfo?.title ?? 'Model discovery',
        summary: actionInfo?.summary ?? 'Recommended models and next steps based on your query.',
        prompt,
        route,
        query: input.query ?? '',
        source: input.source ?? 'search',
        suggestedModels,
      },
    };
  }

  private buildDefaultPrompt(intent: DiscoveryIntent, query: string) {
    const base = query
      ? `Help me with: ${query}.`
      : 'Help me explore the best AI models for my task.';

    const intentPrompts: Record<DiscoveryIntent, string> = {
      search: 'Recommend the best AI models for this query and explain why.',
      image: 'Create a strong image-generation prompt and recommend the best image model.',
      audio: 'Create a voice/audio generation prompt and recommend the best audio model.',
      video: 'Create a storyboard and recommend the best video model.',
      slides: 'Create a presentation outline and recommend the best slide-friendly model.',
      infographic: 'Create a visual summary plan and recommend the best model for it.',
      quiz: 'Create a quiz outline and recommend the best model for structured question generation.',
      flashcards: 'Create flashcards and recommend the best model for study content.',
      mindmap: 'Create a mind map outline and recommend the best model for brainstorming.',
      data: 'Analyze the data use case and recommend the best long-context model.',
      write: 'Draft polished content and recommend the best writing model.',
      code: 'Recommend the best coding model and outline the implementation plan.',
      document: 'Summarize and extract key information from the document, then recommend the best model.',
      agents: 'Recommend the best agent-ready model and outline tools and system prompt structure.',
      explore: 'Show me the best starting point for exploring AI models.',
    };

    return `${base} ${intentPrompts[intent]}`.trim();
  }
}
