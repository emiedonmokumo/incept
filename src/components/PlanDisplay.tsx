interface PlanData {
  valueProposition: string;
  businessModel: string;
  keyMilestones: string[];
  recommendedTools: string[];
}

interface PlanDisplayProps {
  plan: PlanData;
  startupName: string;
  onReset: () => void;
}

export default function PlanDisplay({ plan, startupName, onReset }: PlanDisplayProps) {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
          {startupName} Startup Plan
        </h1>
        <p className="text-gray-600">Your AI-generated roadmap to success</p>
      </div>

      {/* Value Proposition */}
      <section className="bg-white border-l-4 rounded-lg p-6 shadow-sm" style={{ borderLeftColor: "#00454F" }}>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Value Proposition</h2>
        <p className="text-gray-700 leading-relaxed">{plan.valueProposition}</p>
      </section>

      {/* Business Model */}
      <section className="bg-white border-l-4 rounded-lg p-6 shadow-sm" style={{ borderLeftColor: "#00454F" }}>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Business Model</h2>
        <p className="text-gray-700 leading-relaxed">{plan.businessModel}</p>
      </section>

      {/* Key Milestones */}
      <section className="bg-white border-l-4 rounded-lg p-6 shadow-sm" style={{ borderLeftColor: "#00454F" }}>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Milestones</h2>
        <ul className="space-y-2">
          {plan.keyMilestones.map((milestone, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium text-white" style={{ backgroundColor: "#00454F" }}>
                {index + 1}
              </span>
              <span className="text-gray-700">{milestone}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Recommended Tools */}
      <section className="bg-white border-l-4 rounded-lg p-6 shadow-sm" style={{ borderLeftColor: "#00454F" }}>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Recommended Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {plan.recommendedTools.map((tool, index) => (
            <div key={index} className="flex items-center gap-2">
              <span style={{ color: "#00454F" }}>✓</span>
              <span className="text-gray-700">{tool}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="pt-8 flex justify-center">
        <button
          onClick={onReset}
          className="px-8 py-3 text-white rounded-lg font-semibold transition shadow-md hover:shadow-lg"
          style={{ backgroundColor: "#00454F" }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#003740")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#00454F")}
        >
          Generate Another Plan
        </button>
      </div>
    </div>
  );
}
