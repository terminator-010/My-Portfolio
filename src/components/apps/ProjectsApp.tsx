import { CardDeck } from "../CardDeck";
import type { CardDeckItem } from "../CardDeck";

const PROJECTS_DATA: CardDeckItem[] = [
  {
    id: "guardian-angel-ai",
    title: "Guardian Angel AI",
    subtitle: "Emergency Safety & Rescue",
    badge: "Gemini 2.0 Vision",
    gradient: "from-blue-950/80 via-slate-900/90 to-cyan-950/80",
    description: "Built an AI-powered emergency child safety & rescue system using Google Gemini 2.0 Vision to assess incident threat severity, injury risks, and facial matching against missing databases.",
    metrics: [
      "Role-based Command Decks (Citizen, Police, Hospital, Volunteer)",
      "Supabase PostgreSQL RLS, custom ENUMs & PL/pgSQL triggers",
      "Gemini 2.0 Vision risk output stored as jsonb + Twilio/Resend alerts"
    ],
    tags: ["Gemini 2.0 Vision", "React", "Supabase", "Express.js", "Leaflet GIS", "Twilio", "Resend"],
    liveUrl: "https://guardian-angel-ai.vercel.app",
    githubUrl: "https://github.com/RohitRathore188/Guardian-Angel-AI",
    architectureDetails: {
      overview: "Multi-modal vision analysis pipeline processing camera feeds & missing database vectors. Triggers real-time Amber Alert workflows via automated webhooks.",
      highlights: [
        "Gemini 2.0 Vision prompt engineering for facial & threat assessment",
        "Role-based WebSocket updates via Supabase Realtime",
        "Geospatial Leaflet dispatch engine for nearby emergency responder routing"
      ],
      techStack: "React + TypeScript → Express.js Backend → Gemini API → Supabase → Twilio/Resend"
    }
  },
  {
    id: "founder-ai",
    title: "Founder AI",
    subtitle: "Multi-Agent Startup OS",
    badge: "LangGraph + ChromaDB",
    gradient: "from-purple-950/80 via-slate-900/90 to-indigo-950/80",
    description: "Built a production-ready, multi-agent AI startup operating system utilizing a 10-agent LangGraph workflow + verification engine and FastAPI backend to automate business planning (TAM/SAM sizing, SWOT analysis, financial modelling) and generate ReportLab PDF reports.",
    metrics: [
      "10 specialized LangGraph agents + verification engine",
      "FastAPI REST API schemas + ReportLab PDF report generation",
      "ChromaDB Vector DB for RAG context retrieval"
    ],
    tags: ["LangGraph", "FastAPI", "React", "TypeScript", "Tailwind CSS", "ChromaDB", "RAG"],
    liveUrl: "https://founder-ai-one.vercel.app/",
    githubUrl: "https://github.com/RohitRathore188/FounderAI",
    architectureDetails: {
      overview: "Stateful agentic DAG powered by LangGraph. Individual agents specialize in TAM/SAM calculation, competitive matrix generation, and financial projections.",
      highlights: [
        "LangGraph state persistence & inter-agent communication memory",
        "ChromaDB embeddings index for domain-specific pitch decks",
        "FastAPI async streaming endpoint for progressive UI rendering"
      ],
      techStack: "React TS Frontend → FastAPI (Python) → LangGraph Agents → ChromaDB Vector Store"
    }
  },
  {
    id: "document-qa-rag",
    title: "Document Q&A RAG Pipeline",
    subtitle: "Chat with PDFs & Grounded Retrieval",
    badge: "LangChain + Gemini 2.5",
    gradient: "from-teal-950/80 via-slate-900/90 to-cyan-950/80",
    description: "Built an end-to-end RAG chatbot over PDFs using recursive chunking (1,000 chars, 200 overlap), all-mpnet-base-v2 embeddings, ChromaDB similarity retrieval, and Gemini 2.5 Flash constrained to retrieved context only.",
    metrics: [
      "Grounding guardrail prevents out-of-context hallucinations",
      "Returns traceable source metadata with every answer",
      "all-mpnet-base-v2 embeddings + ChromaDB vector search"
    ],
    tags: ["LangChain", "ChromaDB", "Hugging Face", "Gemini 2.5 Flash", "RAG"],
    githubUrl: "https://github.com/terminator-010",
    architectureDetails: {
      overview: "End-to-end PDF ingestion and grounded Q&A pipeline ensuring every generated response is strictly derived from retrieved document chunks with source citations.",
      highlights: [
        "Recursive text chunking (1,000 characters, 200 overlap)",
        "Hugging Face all-mpnet-base-v2 embeddings indexed in ChromaDB",
        "Context-only grounding guardrail with source metadata attribution"
      ],
      techStack: "PDF Ingestion → Recursive Chunker → all-mpnet-base-v2 → ChromaDB → Gemini 2.5 Flash"
    }
  },
  {
    id: "skill-career-agent",
    title: "Skill-to-Career Mapping Agent",
    subtitle: "Tool-Calling Job & Market Research Agent",
    badge: "LangChain + Tavily",
    gradient: "from-indigo-950/80 via-slate-900/90 to-blue-950/80",
    description: "Built a tool-calling LangChain agent on Gemini 2.5 Flash that researches live skill demand via Tavily web search and retrieves matching entry-level job listings in India through a custom JSearch API tool.",
    metrics: [
      "Autonomous tool-calling agent on Gemini 2.5 Flash",
      "Live market skill demand research via Tavily web search",
      "Custom JSearch API tool for India entry-level job matching"
    ],
    tags: ["LangChain", "Gemini 2.5 Flash", "Tavily", "JSearch API", "AI Agents"],
    githubUrl: "https://github.com/terminator-010",
    architectureDetails: {
      overview: "Tool-augmented LangChain agent combining web intelligence and structured job-board APIs to map candidate skills to active hiring demand.",
      highlights: [
        "Gemini 2.5 Flash function/tool calling orchestration",
        "Tavily search integration for real-time skill demand signals",
        "Custom JSearch API connector filtering entry-level roles in India"
      ],
      techStack: "LangChain Agent → Gemini 2.5 Flash → Tavily Search Tool + Custom JSearch API"
    }
  },
  {
    id: "vulnerability-detection",
    title: "Autonomous Vulnerability Detection",
    subtitle: "GNN + Transformer Code Security",
    badge: "PyTorch + Render Docker",
    gradient: "from-rose-950/80 via-slate-900/90 to-purple-950/80",
    description: "Developed a Transformer and Graph Neural Network pipeline over code property graphs to assess exploit reachability and prioritize vulnerabilities, deployed as a containerized Docker REST API on Render.",
    metrics: [
      "Benchmarked across 10,000+ CVE entries",
      "Improved baseline detection accuracy by 14%+",
      "Containerized (Docker) REST API deployed on Render"
    ],
    tags: ["PyTorch", "Python", "Graph Neural Networks", "Transformers", "Docker", "Render"],
    githubUrl: "https://github.com/terminator-010",
    architectureDetails: {
      overview: "Parses source code into code property graphs and feeds them into a hybrid GNN + Transformer pipeline deployed as a Dockerized REST API on Render.",
      highlights: [
        "Code property graph parsing for exploit reachability analysis",
        "14%+ accuracy improvement over baseline across 10,000+ CVEs",
        "Containerized Docker REST API deployment on Render"
      ],
      techStack: "Python → Code Property Graphs → PyTorch GNN + Transformer → Docker REST API (Render)"
    }
  },
  {
    id: "llm-finetuning-lab",
    title: "LLM Tooling, CrewAI & LoRA Lab",
    subtitle: "Groq Function Calling, CrewAI & Gemma-3 LoRA",
    badge: "Unsloth + CrewAI + Groq",
    gradient: "from-violet-950/80 via-slate-900/90 to-fuchsia-950/80",
    description: "Applied LLM engineering suite: Llama 3.3 70B (Groq) function-calling loop, Gemma-3 270M 4-bit QLoRA fine-tuning (Unsloth/TRL/PEFT), CrewAI multi-agent game-design team, and Gradio persona Study Assistant.",
    metrics: [
      "4-bit QLoRA fine-tuning of Gemma-3 270M (Unsloth, TRL, PEFT)",
      "Llama 3.3 70B (Groq) multi-step tool-execution loop",
      "CrewAI designer/developer/QA agents + Serper search"
    ],
    tags: ["Unsloth", "PEFT / LoRA", "CrewAI", "Llama 3.3 70B", "Groq", "Gradio"],
    githubUrl: "https://github.com/terminator-010",
    architectureDetails: {
      overview: "Collection of focused LLM systems covering parameter-efficient fine-tuning, structured tool-calling loops, and multi-agent role collaboration.",
      highlights: [
        "Gemma-3 270M fine-tuned with 4-bit quantization & LoRA adapters on Hugging Face dataset",
        "Llama 3.3 70B via Groq selecting and executing external weather API tools",
        "CrewAI multi-agent collaboration + Gradio Gemini persona study assistant"
      ],
      techStack: "Llama 3.3 70B (Groq) • Gemma-3 270M (Unsloth/TRL/PEFT) • CrewAI • Gradio"
    }
  },
  {
    id: "ev-charging-dashboard",
    title: "EV Charging Station Dashboard",
    subtitle: "Geospatial Analytics Engine",
    badge: "Streamlit + Folium",
    gradient: "from-emerald-950/80 via-slate-900/90 to-teal-950/80",
    description: "Built a real-time EV charging station analytics dashboard using Streamlit, Plotly, and Folium to visualize and monitor electric vehicle charging data across Bengaluru.",
    metrics: [
      "Geospatial site analysis across 15 strategic locations",
      "Location-based investment feasibility & ROI assessment",
      "Interactive Plotly telemetry & heatmaps"
    ],
    tags: ["Python", "Streamlit", "Plotly", "Folium GIS", "Pandas", "Geospatial Analytics"],
    githubUrl: "https://github.com/terminator-010/EV-charging-station",
    architectureDetails: {
      overview: "Data-driven site selection framework calculating optimal EV charger density based on grid proximity, traffic density, and projected charging demand.",
      highlights: [
        "Folium interactive map layers with custom EV charger marker clusters",
        "Plotly interactive time-series charging load forecasts",
        "Spatial proximity scoring algorithm for strategic site placement"
      ],
      techStack: "Python → Streamlit UI → Folium GIS → Plotly Express → Pandas Spatial Engine"
    }
  },
  {
    id: "secure-space",
    title: "Secure Space",
    subtitle: "Cloud Surveillance & IoT",
    badge: "AWS Kinesis + Pi",
    gradient: "from-amber-950/80 via-slate-900/90 to-stone-950/80",
    description: "AWS-based intruder detection & Raspberry Pi smart surveillance system (IEEE ICSCC 2023). Evaluates Amazon Rekognition face-similarity scores via AWS Lambda, dispatching Amazon SNS alerts below a 90% threshold with S3 capture storage.",
    metrics: [
      "AWS Lambda + Rekognition (<90% similarity) → Amazon SNS alerts",
      "S3 capture/reference datastore & AWS Kinesis Video Streams",
      "Published research paper at IEEE ICSCC 2023 (Second Author)"
    ],
    tags: ["AWS Lambda", "Rekognition", "SNS", "S3", "AWS Kinesis", "Raspberry Pi", "React"],
    architectureDetails: {
      overview: "Edge video capture on Raspberry Pi streaming to AWS Kinesis Video Streams for low-latency security alerts and cloud archive access.",
      highlights: [
        "Raspberry Pi hardware camera pipeline optimization",
        "AWS Kinesis Video Stream ingestion & event triggering",
        "Cross-platform Flutter mobile alert app & React admin dashboard"
      ],
      techStack: "Raspberry Pi Edge → AWS Kinesis Stream → AWS Lambda → React & Flutter Admin"
    }
  }
];

export const ProjectsApp = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-between">
      <div className="text-center mb-2">
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
          Featured Engineering Projects
        </h2>
        <p className="text-xs text-gray-400 font-mono">
          Explore production multi-agent AI, Vision systems, & Cloud architectures.
        </p>
      </div>
      <CardDeck items={PROJECTS_DATA} />
    </div>
  );
};
