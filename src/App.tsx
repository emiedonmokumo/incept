import { useState } from "react";
import StartupForm from "./components/StartupForm";
import PlanDisplay from "./components/PlanDisplay";
import type { GeneratedPlan } from "./api/generatePlan";
import { generatePlan } from "./api/generatePlan";
import "./index.css";

function App() {
  const [plan, setPlan] = useState<GeneratedPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [startupName, setStartupName] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (formData: {
    startupName: string;
    industry: string;
    problem: string;
    targetMarket: string;
    fundingStage: string;
    teamStructure: string;
  }) => {
    try {
      setError(null);
      setIsLoading(true);
      setStartupName(formData.startupName);

      const generatedPlan = await generatePlan(formData);
      setPlan(generatedPlan);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to generate plan. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setPlan(null);
    setStartupName("");
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary">Incept</h1>
              <p className="text-gray-600 text-sm mt-1">
                Transforming your startup ideas into actionable plans instantly.
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {!plan ? (
          <div className="flex items-center justify-center">
            <StartupForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>
        ) : (
          <PlanDisplay plan={plan} startupName={startupName} onReset={handleReset} />
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600 text-sm">
          <p>© 2026 Incept. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
