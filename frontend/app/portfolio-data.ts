// Professional facts and destinations transcribed from the supplied resume.
export const projects = [
  {
    title: "MCPilot", subtitle: "Agentic Analytics Platform", category: "AGENTIC AI / DEVOPS", kind: "mcp",
    description: "Ask questions across repositories, builds, deployments, and incidents. An AI-powered analytics platform that brings DevOps context into one conversation.",
    outcome: "Natural-language queries across 5 repositories and 145 operational records.",
    stack: ["FastAPI", "MCP", "PostgreSQL", "Gemini", "Vue 3"],
    details: [
      "Built MCP-based tool orchestration across 5 repositories, 60 builds, 35 deployments, 20 incidents, and 30 issues.",
      "Used Gemini with Groq/OpenAI fallback for resilient LLM execution, and integrated the GitHub API through MCP for live repository, issue, and pull-request analysis.",
      "Built a Vue 3 + TypeScript frontend with multi-chat conversations, contextual execution traces, and operations dashboards.",
    ],
    href: "https://frontend-two-blond-33.vercel.app/", linkLabel: "Explore live app",
  },
  {
    title: "StockLens", subtitle: "Financial Policy Intelligence", category: "AGENTIC RAG / DOCUMENT INTELLIGENCE", kind: "rag",
    description: "An agentic retrieval system for navigating Ministry of Finance and RBI policy documents, using semantic search to make financial publications easier to explore.",
    outcome: "Semantic retrieval over 2024 monthly financial reports.",
    stack: ["Python", "LangChain", "Redis", "Vector Search", "RAG"],
    details: [
      "Built an agentic Retrieval-Augmented Generation system to analyze Ministry of Finance (MoF) and RBI policy documents.",
      "Indexed 2024 monthly financial reports with vector embeddings for semantic search over government publications.",
      "Implemented agentic workflows with Redis caching and vector search to improve query efficiency and response latency.",
    ],
    href: "https://taranpreetsinghsaggu-stocklens-streamlit-app-gwxwsc.streamlit.app/", linkLabel: "Explore live app",
  },
  {
    title: "Autocoder", subtitle: "Local Code Generation System", category: "LOCAL LLMS / DEVELOPER TOOLS", kind: "code",
    description: "A local, fine-tuned LLM pipeline that brings code generation directly into Jupyter. Prompt, stream, and insert generated Python into notebook cells.",
    outcome: "From a %%prompt command to executable notebook code.",
    stack: ["Ollama", "Python", "Jupyter", "GGUF", "CLI"],
    details: [
      "Configured local .gguf models in Ollama using a custom ModelFile for a fine-tuned LLM pipeline.",
      "Developed a Jupyter magic command (%%prompt) to stream responses and automatically insert generated Python into notebook cells.",
      "Implemented an end-to-end workflow with CLI testing and notebook integration for interactive code generation and execution.",
    ],
    href: "https://github.com/TaranpreetSinghSaggu/Autocoder", linkLabel: "View repository",
  },
  {
    title: "Hand Gesture Segmentation", subtitle: "Liquid Neural Networks Research", category: "DEEP LEARNING / TIME SERIES", kind: "lnn",
    description: "Reproduced Liquid Time-Constant networks from scratch to segment hand gestures, and benchmarked their temporal adaptability against an LSTM baseline.",
    outcome: "54.6% validation accuracy with a 23% lower generalization gap.",
    stack: ["PyTorch", "LNN", "LTC", "Time Series", "Evaluation"],
    details: [
      "Explored Liquid Neural Networks, a continuous-time recurrent architecture using Liquid Time Constants for temporal adaptability.",
      "Reproduced the LTC network (Hasani et al., 2020) and implemented hand gesture segmentation on 32-dimensional time-series motion data.",
      "Built custom LTC cells in PyTorch: 54.6% validation accuracy versus 45.0% for LSTM, with a 23% lower generalization gap.",
    ],
    href: "https://github.com/param302/hand-gesture-lnn", linkLabel: "View repository",
  },
];
export const skillGroups = [
  { title: "Languages & fundamentals", skills: ["Python", "C++", "DSA", "OOP", "Linux"] },
  { title: "Machine learning & AI", skills: ["Machine Learning", "Deep Learning", "Data Science", "Generative AI"] },
  { title: "Frameworks & tools", skills: ["PyTorch", "Scikit-learn", "Flask", "FastAPI", "Redis", "LangChain", "NumPy", "Pandas", "Matplotlib", "Git", "SQL"] },
];
