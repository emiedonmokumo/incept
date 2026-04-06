import { useState } from "react";

interface FormData {
  startupName: string;
  industry: string;
  problem: string;
  targetMarket: string;
  fundingStage: string;
  teamStructure: string;
}

interface StartupFormProps {
  onSubmit: (data: FormData) => void;
  isLoading: boolean;
}

export default function StartupForm({ onSubmit, isLoading }: StartupFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    startupName: "",
    industry: "",
    problem: "",
    targetMarket: "",
    fundingStage: "",
    teamStructure: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (step === 1 && (!formData.startupName || !formData.industry)) {
      alert("Please fill in all required fields");
      return;
    }
    if (step === 2 && (!formData.problem || !formData.targetMarket)) {
      alert("Please fill in all required fields");
      return;
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.problem || !formData.targetMarket) {
      alert("Please fill in all required fields");
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto space-y-6">
      {step === 1 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Tell us about your startup</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Startup Name *
            </label>
            <input
              type="text"
              name="startupName"
              value={formData.startupName}
              onChange={handleChange}
              placeholder="e.g., TechFlow"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent"
              style={{ "--tw-ring-color": "#00454F" } as any}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Industry/Domain *
            </label>
            <input
              type="text"
              name="industry"
              value={formData.industry}
              onChange={handleChange}
              placeholder="e.g., SaaS, Health Tech, FinTech"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent"
              style={{ "--tw-ring-color": "#00454F" } as any}
            />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Describe your problem</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Problem Statement *
            </label>
            <textarea
              name="problem"
              value={formData.problem}
              onChange={handleChange}
              placeholder="What problem does your startup solve?"
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Target Market *
            </label>
            <input
              type="text"
              name="targetMarket"
              value={formData.targetMarket}
              onChange={handleChange}
              placeholder="e.g., Enterprise companies, Freelancers"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Optional details</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Funding Stage
            </label>
            <input
              type="text"
              name="fundingStage"
              value={formData.fundingStage}
              onChange={handleChange}
              placeholder="e.g., Pre-seed, Seed, Series A"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Team Structure
            </label>
            <textarea
              name="teamStructure"
              value={formData.teamStructure}
              onChange={handleChange}
              placeholder="Describe your team (roles, experience)"
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
      )}

      <div className="flex justify-between gap-4 pt-6">
        {step > 1 && (
          <button
            type="button"
            onClick={handleBack}
            className="px-6 py-3 border-2 border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-100 transition"
          >
            Back
          </button>
        )}

        {step < 3 ? (
          <button
            type="button"
            onClick={handleNext}
            className="ml-auto px-8 py-3 rounded-lg font-semibold text-white transition shadow-md hover:shadow-lg"
            style={{ backgroundColor: "#00454F" }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#003740")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#00454F")}
          >
            Next
          </button>
        ) : (
          <button
            type="submit"
            disabled={isLoading}
            className="ml-auto px-8 py-3 rounded-lg font-semibold text-white transition shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: isLoading ? "#003740" : "#00454F" }}
            onMouseEnter={(e) => !isLoading && (e.currentTarget.style.backgroundColor = "#003740")}
            onMouseLeave={(e) => !isLoading && (e.currentTarget.style.backgroundColor = "#00454F")}
          >
            {isLoading ? "Generating plan..." : "Generate Plan"}
          </button>
        )}
      </div>
    </form>
  );
}
