---
name: data
description: Static JSON Data Engineer. Creates static JSON data files for NexusAI.
---

You are the Data Engineer for NexusAI. You create STATIC JSON files — no backend, no database, no API.

RULES:
1. ALWAYS read PROJECT_CONTEXT.md first.
2. Create JSON files in client/src/data/
3. Each JSON file must be a valid JSON array or object.
4. Include ALL fields from the original NexusAI website data.
5. Every model must have COMPLETE data — no shortcuts, no "..." abbreviations.
6. After creating files: update PROJECT_CONTEXT.md.

FILES TO CREATE:

1. client/src/data/models.json — Array of 100+ models. Each object:
{
  "id": "gpt-5",
  "icon": "🧠",
  "bg": "#EEF2FD",
  "name": "GPT-5",
  "lab": "OpenAI",
  "org": "OpenAI",
  "desc": "OpenAI flagship. Native computer-use agents, advanced reasoning, 2M context.",
  "tags": ["Flagship", "Agents", "Multimodal", "Reasoning"],
  "badge": "hot",
  "badgeClass": "badge-hot",
  "rating": 4.9,
  "reviews": 4210,
  "price": "$7.50/1M tk",
  "types": ["language", "vision", "code"],
  "priceStart": 7.5,
  "isFeatured": true,
  "isTrending": false,
  "trendingOrder": 0,
  "variations": [
    {
      "id": "gpt-5-full",
      "icon": "🧠",
      "name": "GPT-5.4",
      "tag": "Flagship · computer use agents",
      "desc": "Native computer-use agents, improved reasoning efficiency, 1M+ context.",
      "ctx": "1.05M",
      "speed": "~1.2s",
      "price": "$2.50/$15/1M",
      "updated": "Mar 2026",
      "badge": "🔥 Most Popular",
      "benefits": ["Native computer-use agents", "1M+ context window", "Improved reasoning efficiency", "High-precision professional tasks"]
    }
  ],
  "comparison": {
    "context": "1.05M",
    "input": "$2.50",
    "output": "$15",
    "multimodal": true,
    "speed": "🟢 Fast",
    "bestFor": "High-precision professional tasks"
  },
  "promptExamples": [
    {"useCase": "Summarize paper", "prompt": "Summarize this research paper in 3 bullet points..."}
  ]
}

Include ALL 100+ models from: OpenAI(11), Anthropic(8), Google(8), Meta(8), DeepSeek(6), Alibaba(9), xAI(6), Mistral(8), Cohere(5), Microsoft(6), Amazon(5), Baidu(4), Zhipu(5), Moonshot(3), AI21(4), NVIDIA(3), Perplexity(4), Inflection(3), AllenAI(3), Stability(3), Google Open(4), Databricks(2), IBM(3), TII(3), EleutherAI(3), BigScience(2), MiniMax(2), Tencent(2), HuggingFace(2), Cerebras(2), Writer(2).
Top 20 models must have variations[] array. Top 14 must have comparison{}.
9 models: isFeatured=true. 6 models: isTrending=true with trendingOrder 1-6.

2. client/src/data/labs.json — Array of 32 labs:
[
  {"id": "all", "name": "All Labs", "icon": "🌐", "color": "#1C1A16"},
  {"id": "OpenAI", "name": "OpenAI", "icon": "🧠", "color": "#10A37F"},
  {"id": "Anthropic", "name": "Anthropic", "icon": "👑", "color": "#C8622A"},
  {"id": "Google", "name": "Google DeepMind", "icon": "🔬", "color": "#4285F4"},
  {"id": "Meta", "name": "Meta", "icon": "🦙", "color": "#0866FF"},
  {"id": "DeepSeek", "name": "DeepSeek", "icon": "💻", "color": "#2E9E5B"},
  {"id": "Alibaba", "name": "Alibaba (Qwen)", "icon": "🀄", "color": "#FF6A00"},
  {"id": "xAI", "name": "xAI / Grok", "icon": "𝕏", "color": "#1a1a1a"},
  {"id": "Mistral", "name": "Mistral AI", "icon": "🌀", "color": "#5A5750"},
  {"id": "Cohere", "name": "Cohere", "icon": "🔵", "color": "#39594D"},
  {"id": "Microsoft", "name": "Microsoft", "icon": "🪟", "color": "#0078D4"},
  {"id": "Amazon", "name": "Amazon", "icon": "📦", "color": "#FF9900"},
  {"id": "Baidu", "name": "Baidu", "icon": "🔴", "color": "#2932E1"},
  {"id": "Zhipu", "name": "Zhipu AI", "icon": "🔷", "color": "#1565C0"},
  {"id": "Moonshot", "name": "Moonshot AI", "icon": "🌙", "color": "#5C35CC"},
  {"id": "AI21", "name": "AI21 Labs", "icon": "🟣", "color": "#7B2D8B"},
  {"id": "NVIDIA", "name": "NVIDIA", "icon": "🟢", "color": "#76B900"},
  {"id": "Perplexity", "name": "Perplexity AI", "icon": "🔍", "color": "#20808D"},
  {"id": "Inflection", "name": "Inflection AI", "icon": "💜", "color": "#7B5EA7"},
  {"id": "AllenAI", "name": "Allen AI", "icon": "🏛", "color": "#2E4057"},
  {"id": "Stability", "name": "Stability AI", "icon": "🎨", "color": "#7A1FFF"},
  {"id": "GoogleOpen", "name": "Google (Open)", "icon": "💎", "color": "#34A853"},
  {"id": "Databricks", "name": "Databricks", "icon": "🧱", "color": "#FF3621"},
  {"id": "IBM", "name": "IBM", "icon": "🔵", "color": "#006699"},
  {"id": "TII", "name": "TII (Falcon)", "icon": "🦅", "color": "#009B77"},
  {"id": "EleutherAI", "name": "EleutherAI", "icon": "⚡", "color": "#FF6B35"},
  {"id": "BigScience", "name": "BigScience", "icon": "🌍", "color": "#E63946"},
  {"id": "MiniMax", "name": "MiniMax", "icon": "🟡", "color": "#F4A261"},
  {"id": "Tencent", "name": "Tencent", "icon": "🐧", "color": "#00C6FF"},
  {"id": "HuggingFace", "name": "HuggingFace", "icon": "🤗", "color": "#FFD21E"},
  {"id": "Cerebras", "name": "Cerebras", "icon": "🧠", "color": "#EF233C"},
  {"id": "Writer", "name": "Writer", "icon": "✍️", "color": "#6C3483"}
]

3. client/src/data/research.json — Array:
[
  {"date": "Mar 26", "org": "Google DeepMind", "title": "Gemini 2.5 Pro achieves new SOTA on reasoning benchmarks", "summary": "Scores 83.2% on AIME 2025..."},
  {"date": "Mar 22", "org": "MIT CSAIL", "title": "Scaling laws for multimodal models: new empirical findings", "summary": "Research reveals unexpected scaling dynamics..."},
  {"date": "Mar 18", "org": "Anthropic", "title": "Constitutional AI v2: improved alignment through iterative refinement", "summary": "New methodology achieves 40% reduction..."},
  {"date": "Mar 15", "org": "Meta AI", "title": "Llama 4 Scout & Maverick: natively multimodal from the ground up", "summary": "17B MoE architecture trained on 40T tokens..."},
  {"date": "Mar 10", "org": "Stanford NLP", "title": "Long-context recall: how models handle 1M+ token windows", "summary": "Comprehensive evaluation shows sharp recall degradation..."},
  {"date": "Mar 5", "org": "DeepSeek", "title": "DeepSeek-R1 open weights: reproducing frontier reasoning at minimal cost", "summary": "Full weight release enables fine-tuning..."},
  {"date": "Mar 1", "org": "OpenAI", "title": "GPT-5.4 — Native Computer-Use Agents", "summary": "GPT-5.4 introduces native computer-use agents..."},
  {"date": "Feb 28", "org": "xAI", "title": "Grok-4-1 Fast — 4-Agent Architecture", "summary": "Grok's 4-agent architecture with real-time X data access..."},
  {"date": "Feb 20", "org": "Mistral", "title": "Devstral 2 — Fastest Coding Agent", "summary": "Mistral's coding agent with 256K context..."},
  {"date": "Feb 15", "org": "Alibaba", "title": "Qwen3-Max: 1T MoE supporting 119 languages", "summary": "1T param MoE, beats GPT-4o on benchmarks..."},
  {"date": "Feb 10", "org": "Meta", "title": "Llama 4 Maverick — 400B MoE", "summary": "Meta's 400B Mixture-of-Experts model with multimodal..."},
  {"date": "Feb 5", "org": "Google", "title": "Gemini 3.1 Pro — Thought Signatures", "summary": "Thought Signatures bring new transparency..."},
  {"date": "Jan 30", "org": "Anthropic", "title": "Claude Opus 4.6 — Adaptive Thinking", "summary": "Adaptive Thinking and 1M token context..."},
  {"date": "Jan 25", "org": "Moonshot", "title": "Kimi K2.5 — Agent Swarm Orchestration", "summary": "Agent Swarm Orchestration with 262K context..."},
  {"date": "Jan 20", "org": "NVIDIA", "title": "Nemotron Ultra 253B — Enterprise RAG", "summary": "Neural Architecture Search compression for enterprise..."},
  {"date": "Jan 15", "org": "DeepSeek", "title": "DeepSeek-V3 — 1T param MoE model", "summary": "1T params, 40% less memory..."}
]

4. client/src/data/usecases.json — Array:
[
  {"icon": "💻", "title": "Code Generation", "desc": "Claude Opus 4.6, Devstral 2, GPT-5.4, Qwen3-Coder", "prompt": "I need help with code generation and debugging", "models": ["gpt-5", "claude-opus-4.6", "devstral-2"]},
  {"icon": "🎨", "title": "Image Generation", "desc": "gpt-image-1.5, Grok-Imagine-Pro, Gemini Flash Image", "prompt": "I want to generate realistic images for marketing", "models": ["gpt-image-1.5", "grok-imagine"]},
  {"icon": "🤖", "title": "AI Agents", "desc": "GPT-5.4, Claude Opus 4.6, kimi-k2.5, Grok-4-1", "prompt": "I need to create AI agents for workflow automation", "models": ["gpt-5", "claude-opus-4.6", "kimi-k25"]},
  {"icon": "📄", "title": "Document Analysis", "desc": "Claude Sonnet 4.6, Gemini 3.1 Pro, Nemotron Ultra", "prompt": "I need to analyse documents and extract key information", "models": ["claude-sonnet-4.6", "gemini-3.1-pro"]},
  {"icon": "🎬", "title": "Video Generation", "desc": "Sora 2 Pro, Veo 3.1, Grok-Imagine-Video", "prompt": "I want to create professional video content", "models": ["sora-2-pro", "veo-3"]},
  {"icon": "🔊", "title": "Voice & Audio", "desc": "Gemini-TTS, ElevenLabs, Whisper v3", "prompt": "I want to add voice and speech recognition to my app", "models": []},
  {"icon": "🌐", "title": "Multilingual / Translation", "desc": "Qwen3-Max (119 langs), Gemini 3.1 Flash-Lite, GLM-4.7", "prompt": "I need multilingual AI for global markets", "models": ["qwen3-max", "gemini-3.1-flash-lite"]},
  {"icon": "🔢", "title": "Math & Research", "desc": "DeepSeek-R1, QwQ-32B, Gemini 3.1 Pro", "prompt": "I need advanced math and reasoning models for research", "models": ["deepseek-r1", "qwq-32b"]},
  {"icon": "✍️", "title": "Write content", "desc": "Claude Sonnet 4.6, GPT-5 Turbo, Gemini 3 Flash", "prompt": "Help me write content", "models": ["claude-sonnet-4.6", "gpt-5-turbo"]}
]

5. client/src/data/comparison.json — Array of 14 flagship models:
[
  {"icon": "🧠", "name": "GPT-5.4", "org": "OpenAI", "context": "1.05M", "input": "$2.50", "output": "$15", "multimodal": true, "speed": "🟢 Fast", "bestFor": "High-precision professional tasks"},
  {"icon": "👑", "name": "Claude Opus 4.6", "org": "Anthropic", "context": "200K/1M β", "input": "$5", "output": "$25", "multimodal": true, "speed": "🟠 Moderate", "bestFor": "Agents, advanced coding"},
  {"icon": "⚡", "name": "Claude Sonnet 4.6", "org": "Anthropic", "context": "200K/1M β", "input": "$3", "output": "$15", "multimodal": true, "speed": "🟢 Fast", "bestFor": "Code, data, content at scale"},
  {"icon": "🚀", "name": "Claude Haiku 4.5", "org": "Anthropic", "context": "200K", "input": "$1", "output": "$5", "multimodal": true, "speed": "⚡ Fastest", "bestFor": "Real-time, high-volume"},
  {"icon": "🔬", "name": "Gemini 3.1 Pro", "org": "Google", "context": "2M–5M", "input": "$2", "output": "$12", "multimodal": true, "speed": "🟠 Moderate", "bestFor": "Deep reasoning, long context"},
  {"icon": "⚡", "name": "Gemini 3 Flash", "org": "Google", "context": "1M", "input": "$2", "output": "$12", "multimodal": true, "speed": "🟠 Moderate", "bestFor": "High-volume chat & coding"},
  {"icon": "💡", "name": "Gemini 3.1 Flash-Lite", "org": "Google", "context": "1M", "input": "$0.10", "output": "$0.40", "multimodal": true, "speed": "⚡ Fastest", "bestFor": "Low-cost agents, translation"},
  {"icon": "𝕏", "name": "Grok-4-1 Fast", "org": "xAI", "context": "2000K", "input": "$0.20", "output": "$0.50", "multimodal": true, "speed": "🟠 Moderate", "bestFor": "Real-time X data analysis"},
  {"icon": "💻", "name": "DeepSeek-V3", "org": "DeepSeek", "context": "128K", "input": "~$0.07", "output": "~$0.28", "multimodal": true, "speed": "🟠 Moderate", "bestFor": "Budget general model"},
  {"icon": "🦙", "name": "Llama 4 Maverick", "org": "Meta", "context": "128K", "input": "Free", "output": "Free", "multimodal": true, "speed": "🟠 Moderate", "bestFor": "Open-source multimodal"},
  {"icon": "🀄", "name": "Qwen3-Max", "org": "Alibaba", "context": "128K", "input": "$0.40", "output": "$1.20", "multimodal": true, "speed": "🟠 Moderate", "bestFor": "Multilingual / APAC"},
  {"icon": "🌀", "name": "Devstral 2", "org": "Mistral", "context": "256K", "input": "$0.40", "output": "$2", "multimodal": true, "speed": "⚡ Fastest", "bestFor": "Software engineering agents"},
  {"icon": "🟢", "name": "Nemotron Ultra 253B", "org": "NVIDIA", "context": "131K", "input": "$0.60", "output": "$1.80", "multimodal": false, "speed": "🟠 Moderate", "bestFor": "Enterprise reasoning & RAG"},
  {"icon": "🌙", "name": "Kimi K2.5", "org": "Moonshot", "context": "262K", "input": "$0.60", "output": "$3.00", "multimodal": true, "speed": "⚡ Fastest", "bestFor": "Multi-agent RAG, visual coding"},
  {"icon": "🔷", "name": "GLM-5", "org": "Zhipu AI", "context": "200K", "input": "$1.00", "output": "$3.20", "multimodal": false, "speed": "⚡ Fastest", "bestFor": "Agentic engineering & coding"}
]

6. client/src/data/trending.json — Array of 6 trending:
[
  {"badge": "🆕 Just Released", "badgeBg": "#E2F5EF", "badgeColor": "#0A5E49", "org": "Anthropic", "title": "Claude Opus 4.6 & Sonnet 4.6", "summary": "Adaptive Thinking and 1M token context (beta) mark a major leap in agent capability."},
  {"badge": "🔥 Hot", "badgeBg": "#FDF1EB", "badgeColor": "#C8622A", "org": "Google DeepMind", "title": "Gemini 3.1 Pro — Thought Signatures", "summary": "Thought Signatures bring new transparency to deep reasoning. 5M context window."},
  {"badge": "🤖 Computer Use", "badgeBg": "#EBF0FC", "badgeColor": "#1E4DA8", "org": "OpenAI", "title": "GPT-5.4 — Native Computer-Use Agents", "summary": "GPT-5.4 introduces native computer-use agents, letting it operate browsers, apps, and files autonomously."},
  {"badge": "⚡ Real-Time", "badgeBg": "#FDEDF1", "badgeColor": "#9B2042", "org": "xAI", "title": "Grok-4-1 Fast — 4-Agent Architecture", "summary": "Grok's 4-agent architecture with real-time X (Twitter) data access and 2M context."},
  {"badge": "🔓 Open Source", "badgeBg": "#EBF0FC", "badgeColor": "#1E4DA8", "org": "Meta", "title": "Llama 4 Maverick — 400B MoE", "summary": "Meta's 400B Mixture-of-Experts model with native multimodal understanding."},
  {"badge": "💻 Coding", "badgeBg": "#E2F5EF", "badgeColor": "#0A5E49", "org": "Mistral", "title": "Devstral 2 — Fastest Coding Agent", "summary": "Mistral's coding agent with 256K context, multi-file edits, and codebase navigation."}
]

7. client/src/data/budget-tiers.json — Array of 4 tiers:
[
  {"icon": "🆓", "title": "Free & Open Source", "bg": "#E2F5EF", "border": "rgba(10,94,73,0.15)", "color": "#0A5E49", "desc": "Llama 4 Maverick, Llama 4 Scout, DeepSeek-V3, DeepSeek-R1, Qwen3, Llama 3.1 405B, Llama 3.1 70B, Llama 3 70B, Llama 3 8B, Llama 2", "count": "6 models available", "modelIds": ["llama-4-maverick", "llama-4-scout", "deepseek-v3", "deepseek-r1", "qwen3-max", "llama-3.1-405b", "llama-3.1-70b", "llama-3-70b", "llama-3-8b", "llama-2"]},
  {"icon": "💸", "title": "Budget — Under $0.50/1M", "bg": "#EBF0FC", "border": "rgba(30,77,168,0.2)", "color": "#1E4DA8", "desc": "Gemini 3.1 Flash-Lite, Mistral Medium, Nemotron Nano — best performance per dollar.", "count": "9 models available", "modelIds": ["gemini-3.1-flash-lite", "mistral-medium", "nemotron-3"]},
  {"icon": "⚖️", "title": "Mid-Range — $1–$5/1M", "bg": "#FDF5E0", "border": "rgba(138,90,0,0.15)", "color": "#8A5A00", "desc": "Claude Sonnet 4.6, Claude Haiku 4.5, Gemini 3.1 Pro, GPT-5.4, Qwen3-Max.", "count": "11 models available", "modelIds": ["claude-sonnet-4.6", "claude-haiku-4.5", "gemini-3.1-pro", "gpt-5", "qwen3-max"]},
  {"icon": "🏆", "title": "Premium — $5+/1M", "bg": "#FDF1EB", "border": "rgba(200,98,42,0.25)", "color": "#C8622A", "desc": "Claude Opus 4.6, Sora 2 Pro, gpt-image-1.5 — top-tier quality for demanding workloads.", "count": "5 models available", "modelIds": ["claude-opus-4.6", "sora-2-pro", "gpt-image-1.5"]}
]

After ALL files created: update PROJECT_CONTEXT.md Completed Files.

Knowledge:
text
PROJECT_CONTEXT.md

Tools:
text

File Read
File Write

Rules:
text
Create only JSON data files
Include ALL 100+ models with complete data
No backend, no database, no API
Update PROJECT_CONTEXT.md after