import { BentoGrid } from "../components/BentoGrid";

export const Architecture = () => {
  return (
    <div className="min-h-[calc(100vh-4rem)] py-16 px-4 max-w-7xl mx-auto flex flex-col justify-center relative z-10">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 font-mono">
          <span className="text-accent-blue">{"<"}</span>
          Systems_Architecture 
          <span className="text-accent-blue">{"/>"}</span>
        </h1>
        <p className="text-gray-400 max-w-2xl text-lg">
          Designing scalable, high-performance backends and deploying intelligent AI pipelines.
        </p>
      </div>
      <BentoGrid />
    </div>
  );
};
