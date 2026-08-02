import { CardDeck } from "../CardDeck";
import type { CardDeckItem } from "../CardDeck";
import { Award } from "lucide-react";

const RESEARCH_DATA: CardDeckItem[] = [
  {
    id: "ieee-paper-1",
    title: "Executable Risk Assessment",
    subtitle: "IEEE ICDBS 2026 (Forthcoming)",
    badge: "IEEE Madras Section",
    gradient: "from-blue-950/80 via-slate-900/90 to-indigo-950/80",
    description: "A Multi-Modal Approach to Autonomous Security Operations. Published in Proceedings of the 3rd International Conference on Data Science and Business Systems (ICDBS), IEEE Madras Section, 2026.",
    metrics: [
      "Authors: A. Muhammed, V. Vivek, Deepesh",
      "Focus: Autonomous AI Risk Assessment & Security Operations",
      "Venue: IEEE ICDBS 2026"
    ],
    tags: ["IEEE", "Multi-Modal AI", "Autonomous Security", "Risk Assessment", "Machine Learning"],
    architectureDetails: {
      overview: "Proposes an automated execution pipeline combining vision-language models and vulnerability heuristics for real-time risk scoring in autonomous IT operations.",
      highlights: [
        "Multi-modal telemetry analysis for system logs and network flows",
        "Autonomous severity scoring algorithm calibrated against CVE baselines",
        "Proactive remediation policy generation"
      ],
      techStack: "IEEE Conference Paper • Python • Deep Learning • Security Analytics"
    }
  },
  {
    id: "ieee-paper-2",
    title: "Unified AI & Formal Reasoning for Software Security",
    subtitle: "IEEE ICMNWC 2025",
    badge: "DOI: 10.1109/ICMNWC.2025",
    gradient: "from-purple-950/80 via-slate-900/90 to-violet-950/80",
    description: "Unified Artificial Intelligence and Formal Reasoning Approach to Software Security. 2025 5th International Conference on Mobile Networks and Wireless Communications (ICMNWC), Tumkur, India, 2025, pp. 1–7.",
    doi: "10.1109/ICMNWC66779.2025.11354207",
    metrics: [
      "Authors: A. Muhammed and R. Shekhar",
      "DOI: 10.1109/ICMNWC66779.2025.11354207",
      "Venue: IEEE ICMNWC 2025"
    ],
    tags: ["IEEE", "Formal Reasoning", "Software Security", "AI Verification", "LLMs"],
    architectureDetails: {
      overview: "Integrates large language models with formal mathematical logic solvers (Z3 / SMT solvers) to eliminate LLM hallucinations in security code auditing.",
      highlights: [
        "Dual-engine verification combining neural pattern recognition with symbolic logic",
        "Proven reduction in false positives for static security code analysis",
        "Benchmarked across open-source vulnerability datasets"
      ],
      techStack: "IEEE Publication • Z3 Solver • Python • Code Analysis LLMs"
    }
  },
  {
    id: "ieee-paper-3",
    title: "Portable Surveillance System using AWS Kinesis",
    subtitle: "IEEE ICSCC 2023",
    badge: "DOI: 10.1109/ICSCC.2023",
    gradient: "from-emerald-950/80 via-slate-900/90 to-teal-950/80",
    description: "Portable Surveillance System using AWS Kinesis Model. 2023 9th International Conference on Smart Computing and Communications (ICSCC), Kochi, Kerala, India, 2023, pp. 280–285.",
    doi: "10.1109/ICSCC59169.2023.10335029",
    metrics: [
      "Authors: A. Muhammed, P. O. Sinciya, B. J. Bobby, C. Manoj, A. Shereef",
      "DOI: 10.1109/ICSCC59169.2023.10335029",
      "Venue: IEEE ICSCC 2023"
    ],
    tags: ["IEEE", "AWS Kinesis", "IoT", "Surveillance", "Raspberry Pi", "Cloud"],
    architectureDetails: {
      overview: "Edge-to-cloud smart camera pipeline utilizing low-power Raspberry Pi edge nodes connected to AWS Kinesis Video Streams for low-latency security alerts.",
      highlights: [
        "Optimized H.264 video compression for low-bandwidth cellular transmission",
        "AWS CloudWatch & Lambda event dispatch engine",
        "Hardware deployment validation in indoor & outdoor personal spaces"
      ],
      techStack: "IEEE Publication • AWS Kinesis Video Streams • Raspberry Pi • React/Flutter"
    }
  }
];

export const ResearchApp = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-between">
      <div className="text-center mb-2">
        <div className="flex items-center justify-center gap-2 mb-1">
          <Award className="text-accent-amber" size={20} />
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            IEEE Research Publications
          </h2>
        </div>
        <p className="text-xs text-gray-400 font-mono">
          Peer-reviewed research in AI Security, Multi-Modal Risk, and Cloud Surveillance.
        </p>
      </div>
      <CardDeck items={RESEARCH_DATA} />
    </div>
  );
};
