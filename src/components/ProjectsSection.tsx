import { useState } from "react";
import { ProjectPanel } from "./ProjectPanel";
import { ArchitectureDrawer, type ArchitectureData } from "./ArchitectureDrawer";

const PROJECTS = [
  {
    title: "DATA GENIE",
    subtitle: "Federated NLP Query Engine",
    description: "An intelligent query engine that translates natural language into optimized federated SQL queries, utilizing advanced LLMs and high-performance execution backends.",
    metrics: ["Sub-200ms response time", "95%+ accuracy"],
    tags: ["FastAPI", "Llama 3.1", "Docker", "Railway"],
    visualType: "datagenie" as const,
    architecture: {
      title: "Data Genie Architecture",
      points: [
        "Llama 3.1 70B accessed via inference APIs for NL-to-SQL generation.",
        "FastAPI backend for asynchronous request handling and sub-200ms processing.",
        "Federated query engine capable of spanning multiple data silos seamlessly.",
        "Containerized with Docker and deployed entirely on Railway."
      ],
      githubLink: "https://github.com/DOUBLEAKASHSINGH"
    }
  },
  {
    title: "NIRF Analyzer",
    subtitle: "Predictive Analytics Engine",
    description: "A machine learning pipeline designed to analyze and predict NIRF rankings based on institutional parameters, providing actionable insights for universities.",
    metrics: ["R² = 0.94", "93% accuracy", "Correctly predicted IIIT Delhi rank"],
    tags: ["Python", "Scikit-learn", "Polynomial Regression"],
    visualType: "nirf" as const,
    architecture: {
      title: "NIRF Analytics Pipeline",
      points: [
        "Data pipeline ingests historical NIRF metrics and institutional data.",
        "Feature engineering pipeline normalizes and weights critical parameters.",
        "Polynomial Regression model trained using Scikit-learn (R² = 0.94).",
        "Successfully forecasted the exact ranking tier for IIIT Delhi."
      ],
      githubLink: "https://github.com/DOUBLEAKASHSINGH"
    }
  },
  {
    title: "SocialApp",
    subtitle: "Secure Full-Stack Platform",
    description: "A secure, scalable social networking application built with rigorous security practices, focusing on data privacy, vulnerability patching, and robust authentication.",
    metrics: ["Custom real-time messaging", "Patched 10 vulnerabilities (XSS, Session Hijacking)"],
    tags: ["Angular", "MySQL", "JWT", "Metasploit"],
    visualType: "socialapp" as const,
    architecture: {
      title: "SocialApp Architecture & Security",
      points: [
        "Angular frontend utilizing strict CSP and input sanitization.",
        "Express.js & MySQL backend with parameterized queries preventing SQLi.",
        "JWT-based session management with HttpOnly secure cookies.",
        "Audited using Metasploit; identified and patched 10 critical security vectors."
      ],
      githubLink: "https://github.com/DOUBLEAKASHSINGH"
    }
  }
];

export const ProjectsSection = () => {
  const [drawerData, setDrawerData] = useState<ArchitectureData | null>(null);

  return (
    <>
      <div className="relative bg-background flex flex-col gap-16 w-full">
        {PROJECTS.map((project, idx) => (
          <ProjectPanel
            key={idx}
            title={project.title}
            subtitle={project.subtitle}
            description={project.description}
            metrics={project.metrics}
            tags={project.tags}
            visualType={project.visualType}
            onViewArchitecture={() => setDrawerData(project.architecture)}
          />
        ))}
      </div>

      <ArchitectureDrawer 
        isOpen={!!drawerData}
        data={drawerData}
        onClose={() => setDrawerData(null)}
      />
    </>
  );
};
