import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "Resume Analysis",
    description: "Analyze your resume using AI.",
  },
  {
    title: "ATS Score",
    description: "Check how ATS-friendly your resume is.",
  },
  {
    title: "AI Suggestions",
    description: "Receive AI-powered improvements.",
  },
];

export default function FeatureSection() {
  return (
    <section className="mt-16">
      <h2 className="text-3xl font-bold text-center">Features</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
}
