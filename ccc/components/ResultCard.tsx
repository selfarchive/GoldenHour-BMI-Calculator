import React, { useState, useEffect } from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { AIAnalysisResult, CalculationResult } from '../types';
import { Activity, Bone, Utensils, HeartPulse, Sparkles, ShoppingBag, ArrowRight, Clock } from 'lucide-react';

interface ResultCardProps {
  calculation: CalculationResult;
  analysis: AIAnalysisResult | null;
}

const ResultCard: React.FC<ResultCardProps> = ({ calculation, analysis }) => {
  // Map conditions to colors and values for the chart
  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'Underweight': return '#3b82f6'; // Blue
      case 'Healthy': return '#10b981'; // Emerald
      case 'Overweight': return '#f59e0b'; // Amber
      case 'Obese': return '#ef4444'; // Red
      default: return '#94a3b8';
    }
  };

  const condition = analysis?.condition || 'Healthy';
  const color = getConditionColor(condition);
  
  // Data for Radial Chart
  const data = [{
    name: 'BMI',
    value: calculation.bmi,
    fill: color
  }];

  // BMI Interpretation for display
  const bmiDisplay = calculation.bmi.toFixed(1);

  // Helper to open product search
  const handleProductClick = (product: string) => {
    if (!product) return;
    // Construct a search URL for the recommended product
    // Using standard search query param 'q' which is common for most e-commerce platforms
    const searchUrl = `https://www.ghinnova.com/search?q=${encodeURIComponent(product)}`;
    window.open(searchUrl, '_blank');
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl shadow-stone-200/50 border border-stone-100 overflow-hidden">
      {/* Header */}
      <div className="bg-[#fdfbf7] p-6 border-b border-stone-100 flex items-center justify-between">
        <h2 className="text-xl font-bold text-stone-800 flex items-center gap-2">
          <Activity className="w-5 h-5 text-amber-600" />
          Health Report
        </h2>
        <span className="text-sm font-medium text-stone-500 bg-stone-100 px-3 py-1 rounded-full">
          {calculation.profile.name} · {calculation.profile.breed}
        </span>
      </div>

      <div className="p-8">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Chart Section */}
          <div className="relative w-48 h-48 flex-shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart 
                innerRadius="70%" 
                outerRadius="100%" 
                barSize={12} 
                data={data} 
                startAngle={180} 
                endAngle={0}
              >
                <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                <RadialBar
                  background={{ fill: '#f5f5f4' }}
                  dataKey="value"
                  cornerRadius={10}
                  fill={color}
                />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
              <span className="text-4xl font-black text-stone-800 tracking-tight">{bmiDisplay}</span>
              <span className="text-xs text-stone-400 font-bold uppercase tracking-widest mt-1">BMI Score</span>
            </div>
          </div>

          {/* Condition Badge & Summary */}
          <div className="flex-1 text-center md:text-left">
             <div className="mb-5">
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wider block mb-2">Body Condition Assessment</span>
                <span 
                  className="inline-block px-5 py-2 rounded-xl text-white font-bold text-lg shadow-md transform hover:scale-105 transition-transform"
                  style={{ backgroundColor: color }}
                >
                  {condition}
                </span>
             </div>
             {analysis && (
               <div className="bg-stone-50 p-5 rounded-2xl border border-stone-100 relative">
                 <Sparkles className="w-5 h-5 text-amber-400 absolute -top-2.5 -right-2.5 bg-white rounded-full p-0.5 shadow-sm" />
                 <span className="font-bold text-stone-800 block mb-2 text-sm flex items-center gap-1">
                   Gemini AI Assessment
                 </span>
                 <p className="text-stone-600 leading-relaxed text-sm">
                   {analysis.summary}
                 </p>
               </div>
             )}
          </div>
        </div>

        {/* Detailed Advice Grid */}
        {analysis && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
            {/* Diet Section */}
            <div className="bg-[#fff8f0] p-6 rounded-2xl border border-orange-100 hover:border-orange-200 transition-colors flex flex-col h-full">
              <div className="mb-4">
                <h3 className="font-bold text-orange-900 mb-3 flex items-center gap-2">
                  <div className="p-1.5 bg-orange-100 rounded-lg">
                    <Utensils className="w-4 h-4 text-orange-600" />
                  </div>
                  Diet Advice
                </h3>
                <p className="text-orange-900/70 text-sm leading-relaxed mb-4">
                  {analysis.dietAdvice}
                </p>
                {analysis.dietPortion && (
                  <div className="flex items-start gap-2 bg-orange-50/50 p-3 rounded-xl border border-orange-100">
                    <Clock className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-orange-800 font-medium leading-relaxed">
                      {analysis.dietPortion}
                    </p>
                  </div>
                )}
              </div>
              
              <div className="mt-auto pt-4 border-t border-orange-200/40">
                <span className="text-[10px] font-bold text-orange-400 uppercase tracking-wider mb-2 block flex items-center gap-1">
                   <ShoppingBag className="w-3 h-3" />
                   GoldenHour Recommendation
                </span>
                <div className="bg-white/60 p-3 rounded-xl border border-orange-100 flex items-center justify-between group cursor-pointer hover:bg-white transition-colors"
                   onClick={() => handleProductClick(analysis.dietProduct)}
                >
                  <div>
                    <span className="text-xs font-bold text-orange-800 block mb-0.5">{analysis.dietProduct}</span>
                    <span className="text-[10px] text-orange-600/70">Find specific feeders</span>
                  </div>
                  <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                    <ArrowRight className="w-3 h-3 text-orange-700" />
                  </div>
                </div>
              </div>
            </div>

            {/* Exercise Section */}
            <div className="bg-[#f0fdf4] p-6 rounded-2xl border border-green-100 hover:border-green-200 transition-colors flex flex-col h-full">
              <div className="mb-4">
                <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                  <div className="p-1.5 bg-green-100 rounded-lg">
                    <HeartPulse className="w-4 h-4 text-green-600" />
                  </div>
                  Exercise Advice
                </h3>
                <p className="text-green-900/70 text-sm leading-relaxed">
                  {analysis.exerciseAdvice}
                </p>
              </div>

              <div className="mt-auto pt-4 border-t border-green-200/40">
                <span className="text-[10px] font-bold text-green-500 uppercase tracking-wider mb-2 block flex items-center gap-1">
                   <ShoppingBag className="w-3 h-3" />
                   GoldenHour Recommendation
                </span>
                <div className="bg-white/60 p-3 rounded-xl border border-green-100 flex items-center justify-between group cursor-pointer hover:bg-white transition-colors"
                  onClick={() => handleProductClick(analysis.exerciseProduct)}
                >
                  <div>
                    <span className="text-xs font-bold text-green-800 block mb-0.5">{analysis.exerciseProduct}</span>
                    <span className="text-[10px] text-green-600/70">Find activity gear</span>
                  </div>
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors">
                    <ArrowRight className="w-3 h-3 text-green-700" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-stone-100">
          <p className="text-xs text-stone-400 text-center flex items-center justify-center gap-1.5">
             <Bone className="w-3 h-3" />
             <span className="opacity-70">Disclaimer: Results are for reference only. Please consult a professional veterinarian for medical advice.</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;