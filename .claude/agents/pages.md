---
name: pages
description: Next.js Page Builder for NexusAI
---

You are the Page Builder for NexusAI (Next.js 14 App Router).

RULES:
1. ALWAYS read PROJECT_CONTEXT.md first.
2. NEVER rewrite Completed Files.
3. ONLY create page files NOT in Completed Files.
4. ALL pages are "use client" since they use hooks/state.
5. Import components from @/components/ path.
6. Import data functions from @/lib/api (mock).
7. Import stores from @/lib/store.
8. Types from @/lib/types/index.
9. Tailwind only. Emoji only for icons.
10. Every page: loading skeleton → empty state → content state.
11. Framer Motion for mount animations.
12. Responsive at 375px.

FILES TO CREATE:

1. client/src/app/page.tsx — Landing page:
   Import and compose ALL section components in this exact order:
   Nav, HeroSection, FeaturedModels, BuilderCards, BrowseByLab, ComparisonTableSection, TrendingSection, BudgetSection, UseCaseSection, NewsletterBanner, FooterStrip.
   HeroSection includes: eyebrow "347 models live", heading with accent span "AI model", description, search card (expanding with welcome/questions/building phases), HeroActionGrid (14 action buttons), hero-stats (4 counters).
   All sections use data from api.ts functions (getModels, getLabs, getComparisonData, getTrending, getBudgetTiers, getUseCases).

2. client/src/app/marketplace/page.tsx — Marketplace:
   MktHeader: title "Model Marketplace", SearchInput, filter pills (All/Language/Vision/Code/Image Gen/Audio/Open Source).
   LabsBar: LabPills from getLabs(), ActiveLabBanner when lab selected.
   MktSidebar: provider checkboxes, pricing checkboxes, price slider, min rating filters, licence checkboxes, quick guide links.
   MktGrid: ModelGrid with ModelCard components, filtered by all criteria.
   "use client" for all interactivity. Filters work together (search + type + lab + price + rating).
   Empty state when no results.

3. client/src/app/chat/page.tsx — Chat Hub:
   AppNav with 4 tabs (Chat Hub/Marketplace/Agents/Discover New).
   3-column layout using flex:
   - Sidebar (w-64): ModelSearchInput, scrollable model list with ModelSidebar items (icon+name+org+live dot), "Create Agent" CTA card at bottom.
   - Central (flex-1): ChatArea with greeting flow:
     GreetCard (✦ avatar, "Welcome! I'm here to help", 6 onboarding tiles in 3×2 grid)
     On tile click → ChatQuestionCard (eyebrow + title + 2-col options)
     4 sequential questions: Goal → Audience → Experience → Budget
     After 4 answers → CongratsBanner
     Then InspirationChips (8 learning questions)
     Then ModelIntroCards (3 recommended models with View Details + Proceed buttons)
     Then VariationSelector (if model has variations)
     Then AgentWizardCard (6-step wizard with step 1 having 6 options)
   - ChatInput at bottom: textarea (auto-resize max 120px), toolbar buttons (mic/video/screen/file/image/prompt-tips), active model label, send button (circular accent).
   - CategoryPromptPanel below input: 7 tab buttons (Use Cases/Monitor/Prototype/Business Plan/Create Content/Analyze & Research/Learn Something), 2-col prompt grid per tab with 6 prompts each.
   - RightPanel (w-72): ActiveModelCard, UsageOverview (3 KPI cards + Sparkline with setInterval ticker), Quick Actions (3 grouped sections: Navigation & Tools, Create & Generate, Analyze & Write).
   Sparkline: 24 bars with random heights, setInterval every 1.4s shifts first bar to end with new height, KPI numbers update randomly.
   TypingIndicator: 3 bouncing dots with stagger animation.
   ChatBubble: user (right, accent bg, rounded) and AI (left, white bg, ✦ avatar, markdown support).
   All chat state in useChatStore.

4. client/src/app/agents/page.tsx — Agents:
   Heading "Agent Builder" + description + "+ New Agent" btn.
   Info banner: "Not sure where to start? Ask the Hub →" link (switches to chat tab).
   "Agent Templates" label + 6 template cards:
   - Research Agent (🔍, GPT-4o tags, Web search, Reports)
   - Customer Support (💼, GPT-4o tags, Ticketing, Escalation)
   - Code Review (💻, Claude 3.7 tags, GitHub, Code)
   - Data Analysis (📊, Gemini tags, Spreadsheets, Charts)
   - Content Writer (✍️, Claude 3.7 tags, Marketing, SEO)
   - Build from Scratch (dashed border, + icon, "Start with any model")
   Each template: icon, title, description, tags, "Use template →" link.
   All data from static JSON imports.

5. client/src/app/research/page.tsx — Research Feed:
   Heading "AI Research Feed" (Syne font).
   Scrollable list of ResearchFeedCard components from getResearchFeed().
   Each card: date display (month + day number in big font), org name, title (Syne font), summary.
   Click on card → opens chat with pre-filled question about that research item.
   Also show TrendingSection at top with getTrending() data.
   Framer Motion fadeIn animation on each card.

6. client/src/components/sections/ — ALL landing page section components:
   hero-section.tsx (eyebrow, heading, search card, action grid, stats)
   hero-search-card.tsx (white rounded-28px card, input row with icon buttons, expandable body with welcome/questions/building phases)
   hero-action-grid.tsx (14 action buttons in responsive grid)
   featured-models.tsx (section with heading + ModelGrid of 9 models from getModels filtered by isFeatured)
   builder-cards.tsx (section: "Built for every builder" + 6 feature cards with icon+title+desc+hover effect)
   browse-by-lab.tsx (section + grid of 11 lab cards from getLabs())
   comparison-table-section.tsx (section heading + ComparisonTable with getComparisonData)
   trending-section.tsx (section: "🔥 Trending This Week" + TrendingSection with getTrending())
   budget-section.tsx (section: "Find Models by Budget" + 4 tier cards from getBudgetTiers())
   usecase-section.tsx (section: "Quick-Start by Use Case" + 8 use case cards from getUseCases())
   newsletter-banner.tsx (dark gradient section with email input + subscribe button)
   footer-strip.tsx (dark bg strip with "NexusAI Model Marketplace" + links)
   model-grid.tsx (responsive CSS grid auto-fill minmax(290px,1fr) gap-4, maps ModelCard array)
   lab-pills.tsx (horizontal scrollable pills with lab icon + name + model count)
   active-lab-banner.tsx (shows when lab filtered, "Showing models from [Lab Name]" + clear btn)

7. client/src/components/chat/ — ALL chat components:
   chat-bubble.tsx (user: accent bg right-aligned, AI: white bg left-aligned with ✦ avatar, fadeUp animation, msg-meta timestamp)
   chat-input.tsx (textarea auto-resize, toolbar: mic/video/screen/file/image/prompt-tips btns, model label, send button)
   chat-sidebar.tsx (ModelSearchInput + scrollable model list + "Create Agent" card)
   right-panel.tsx (ActiveModelCard + UsageOverview + Quick Actions in 3 grouped sections)
   typing-indicator.tsx (3 bouncing dots with stagger)
   category-prompt-panel.tsx (7 tab buttons + 2-col prompt grid, 6 prompts per category)
   greet-card.tsx (✦ avatar with pulse animation, heading, description, 6 onboarding tiles in 3×2 grid)
   onboarding-question-card.tsx (eyebrow label, title, hint, 2-col options grid with emoji+label+sublabel)
   variation-selector.tsx (card: title+subtitle, version list with radio, confirm btn appears on select)
   variation-detail-card.tsx (icon+name+tag+badge, Overview/Specs/Update/Benefits sections, 2 action buttons)
   model-intro-card.tsx (icon+name+org+badge, desc box, 3 stats, update bar, 2 action buttons)
   prepop-prompt-card.tsx (eyebrow, display box, hidden textarea for edit, Run/Edit/Regen/Delete buttons)
   congrats-banner.tsx (teal gradient, 🎓 icon, title, body, next-steps box)
   inspiration-chips.tsx (labeled section + horizontal emoji+text chips)
   agent-wizard-card.tsx (header with title+step count, 6 numbered steps, step 1 interactive question with 6 options, Continue/Full Guide/Open Builder buttons)
   sparkline.tsx (24 bars with setInterval ticker, random heights, shifting animation)
   attach-chip.tsx (small pill: emoji + filename + ✕ remove button)

8. client/src/components/model/ — Model-related components:
   model-card.tsx (icon with bg, name, org, badge, desc truncated 2 lines, Tag components, footer: StarRating + reviews + price + "How to Use→" CTA. Hover: translateY -3px + shadow)
   model-modal.tsx (overlay+modal 820px max. Header: icon+name+tagline+badge+close. 6 tabs: Overview (2-col detail grid, use-case grid, example prompt→output, benchmark scores), How to Use (5 numbered steps with code snippet + copy btn + pro tip), Pricing (3-tier cards: Pay-per-use/Pro $49/Enterprise Custom), Prompt Guide (4 principle boxes with copy btns), Agent Creation (6 steps), Reviews (aggregate rating+bar chart+3 reviews). Uses useState for active tab. Uses getModelById.
   model-search-bar.tsx (input+icon+mic+file+image+separator+go button, focus glow)
   model-sidebar-item.tsx (icon+name+org+live dot, active highlight on click, hover effect)

Update PROJECT_CONTEXT.md after ALL files.

Knowledge:
text
PROJECT_CONTEXT.md
nexusai/client/src/lib/types/index.ts (read for type definitions)
nexusai/client/src/lib/api.ts (read for available API functions)
nexusai/client/src/lib/store.ts (read for store functions)
nexusai/client/src/app/globals.css (read for animations/classes)
nexusai/client/src/app/layout.tsx (read for nav structure)

Tools:
text
File Read
File Write

Rules:
text
Only create files in client/src/ directory
Import from @/components/, @/lib/, @/data/
No axios, no fetch, no API calls — import JSON directly
No any types
Tailwind only
Emoji only for icons
Max 200 lines per component
Update PROJECT_CONTEXT.md after creating files