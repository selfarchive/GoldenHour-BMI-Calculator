import React, { useState } from 'react';
import DogForm from './components/DogForm';
import ResultCard from './components/ResultCard';
import { DogProfile, CalculationResult, AIAnalysisResult, UnitSystem } from './types';
import { analyzeDogHealth, convertUnits } from './services/geminiService';
import { PawPrint } from 'lucide-react';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [analysis, setAnalysis] = useState<AIAnalysisResult | null>(null);
  const [imgError, setImgError] = useState(false);

  const calculateBMI = (weight: number, height: number, unit: UnitSystem): number => {
    const { weightKg, heightM } = convertUnits(weight, height, unit);
    // Standard formula: weight (kg) / height (m)^2
    return weightKg / (heightM * heightM);
  };

  const handleCalculate = async (profile: DogProfile) => {
    setLoading(true);
    setResult(null);
    setAnalysis(null);

    try {
      const weight = parseFloat(profile.weight);
      const height = parseFloat(profile.height);
      
      if (isNaN(weight) || isNaN(height) || height === 0) {
        alert("Please enter valid numbers");
        setLoading(false);
        return;
      }

      const bmi = calculateBMI(weight, height, profile.unit);
      
      const calcResult: CalculationResult = {
        bmi,
        profile
      };
      setResult(calcResult);

      // Call AI for context
      const aiResult = await analyzeDogHealth(profile, bmi);
      setAnalysis(aiResult);

    } catch (error) {
      console.error(error);
      alert("An error occurred during calculation");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfbf7] text-stone-800 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-10 text-center flex flex-col items-center">
          <div className="mb-6 relative">
            {!imgError ? (
               <img 
               src="./logo.png" 
               alt="GoldenHour Logo" 
               className="h-28 md:h-36 w-auto object-contain drop-shadow-sm"
               onError={() => setImgError(true)}
             />
            ) : (
              <div className="inline-flex items-center justify-center p-4 bg-amber-100 rounded-full shadow-md mb-2">
                <PawPrint className="w-10 h-10 text-amber-700" />
              </div>
            )}
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-stone-800 tracking-tight mb-3">
            <span className="text-amber-700">BMI</span> Dog Health Assistant
          </h1>
          <p className="text-stone-500 max-w-lg mx-auto leading-relaxed">
            Smart Body Mass Index analysis powered by Gemini AI.
            <br className="hidden md:inline"/>
            More than just numbers, it's health advice that understands them.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form */}
          <div className={`lg:col-span-${result ? '5' : '12'} transition-all duration-700 ease-in-out`}>
            <div className={`${result ? '' : 'max-w-xl mx-auto'}`}>
              <DogForm onCalculate={handleCalculate} isLoading={loading} />
            </div>
          </div>

          {/* Right Column: Result */}
          {result && (
            <div className="lg:col-span-7 animate-fade-in-up">
              <ResultCard calculation={result} analysis={analysis} />
            </div>
          )}
        </div>

        {/* Info Section */}
        {!result && (
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
             <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-bold text-amber-800 mb-3 text-lg">Why BMI?</h3>
                <p className="text-stone-600 leading-relaxed">Being overweight shortens a dog's life and increases the risk of arthritis, diabetes, and heart disease. Regular monitoring is key to a long, healthy life.</p>
             </div>
             <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-bold text-amber-800 mb-3 text-lg">How AI Helps?</h3>
                <p className="text-stone-600 leading-relaxed">Traditional BMI formulas treat all breeds the same. AI adjusts the assessment based on specific breed standards (e.g., a Bulldog vs. a Greyhound).</p>
             </div>
             <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-bold text-amber-800 mb-3 text-lg">How to Measure?</h3>
                <p className="text-stone-600 leading-relaxed">Use a scale for weight. For height, measure the vertical distance from the ground to the top of the shoulder blades (withers) while standing.</p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;