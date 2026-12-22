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
      "Realtime Leaflet GIS mapping & Supabase synchronization",
      "Automated Resend email & Twilio SMS Amber Alert dispatch"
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
    description: "Built a production-ready, multi-agent AI startup operating system utilizing a LangGraph and FastAPI backend to automate business planning (TAM/SAM sizing, SWOT analysis, revenue models).",
    metrics: [
      "Autonomous multi-agent LangGraph workflow pipeline",
      "ChromaDB Vector DB for RAG context retrieval",
      "FastAPI microservices architecture"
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
    id: "vulnerability-detection",
    title: "Autonomous Vulnerability Detection",
    subtitle: "GNN + Transformer Code Security",
    badge: "PyTorch + GNNs",
    gradient: "from-rose-950/80 via-slate-900/90 to-purple-950/80",
    description: "Engineered an automated vulnerability analysis pipeline combining Graph Neural Networks and Transformers to parse source-code graphs and detect exploit reachability.",
    metrics: [
      "Benchmarked across 10,000+ CVE entries",
      "Improved baseline detection accuracy by 14%+",
      "Sub-second decision latency via iterative optimization"
    ],
    tags: ["PyTorch", "Python", "Graph Neural Networks", "Transformers", "AST / Code Graphs"],
    githubUrl: "https://github.com/terminator-010",
    architectureDetails: {
      overview: "Parses source code into AST/control-flow graphs and feeds them into a hybrid GNN + Transformer pipeline to score exploit reachability and prioritize vulnerabilities.",
      highlights: [
        "Source-code graph parsing for exploit reachability analysis",
        "14%+ accuracy improvement over baseline across 10,000+ CVEs",
        "Optimized inference pipeline maintaining sub-second decision latency"
      ],
      techStack: "Python → Source Code Graph Parser → PyTorch GNN + Transformer → Risk Prioritizer"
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
    description: "A cloud-based Pi-integrated smart surveillance system for personal spaces. Features a mobile application front-end and a web application admin panel.",
    metrics: [
      "Raspberry Pi IoT camera stream integration",
      "AWS Kinesis Video Streams cloud pipeline",
      "Published research paper at IEEE ICSCC 2023"
    ],
    tags: ["Raspberry Pi", "AWS Kinesis", "React", "Flutter", "React Native", "IoT", "AWS"],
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
