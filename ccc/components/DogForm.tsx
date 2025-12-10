import React, { useState } from 'react';
import { DogProfile, UnitSystem } from '../types';
import { Ruler, Weight, Dog, Calendar } from 'lucide-react';

interface DogFormProps {
  onCalculate: (profile: DogProfile) => void;
  isLoading: boolean;
}

const DogForm: React.FC<DogFormProps> = ({ onCalculate, isLoading }) => {
  const [profile, setProfile] = useState<DogProfile>({
    name: '',
    breed: '',
    weight: '',
    height: '',
    age: '',
    unit: UnitSystem.METRIC,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCalculate(profile);
  };

  const handleChange = (field: keyof DogProfile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const toggleUnit = (unit: UnitSystem) => {
    setProfile(prev => ({ ...prev, unit }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl shadow-stone-200/50 border border-stone-100">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-bold text-stone-800 flex items-center gap-3">
          <div className="p-2 bg-amber-100 rounded-lg text-amber-700">
            <Dog className="w-5 h-5" />
          </div>
          Dog Profile
        </h2>
        <div className="flex bg-stone-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => toggleUnit(UnitSystem.METRIC)}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
              profile.unit === UnitSystem.METRIC ? 'bg-white text-amber-700 shadow-sm' : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            Metric
          </button>
          <button
            type="button"
            onClick={() => toggleUnit(UnitSystem.IMPERIAL)}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
              profile.unit === UnitSystem.IMPERIAL ? 'bg-white text-amber-700 shadow-sm' : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            Imperial
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Name */}
        <div className="col-span-2 md:col-span-1">
          <label className="block text-sm font-semibold text-stone-600 mb-2">Name</label>
          <input
            type="text"
            required
            className="w-full px-4 py-3 border border-stone-200 rounded-xl bg-stone-50 focus:bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all placeholder:text-stone-400"
            placeholder="e.g., Buddy"
            value={profile.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />
        </div>

        {/* Breed */}
        <div className="col-span-2 md:col-span-1">
          <label className="block text-sm font-semibold text-stone-600 mb-2">Breed (Important)</label>
          <input
            type="text"
            required
            className="w-full px-4 py-3 border border-stone-200 rounded-xl bg-stone-50 focus:bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all placeholder:text-stone-400"
            placeholder="e.g., Golden Retriever, Poodle"
            value={profile.breed}
            onChange={(e) => handleChange('breed', e.target.value)}
          />
        </div>

        {/* Weight */}
        <div>
          <label className="block text-sm font-semibold text-stone-600 mb-2 flex items-center gap-1">
            <Weight className="w-4 h-4 text-amber-600" /> Weight ({profile.unit === UnitSystem.METRIC ? 'kg' : 'lbs'})
          </label>
          <input
            type="number"
            step="0.1"
            required
            min="0"
            className="w-full px-4 py-3 border border-stone-200 rounded-xl bg-stone-50 focus:bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all placeholder:text-stone-400"
            placeholder="0.0"
            value={profile.weight}
            onChange={(e) => handleChange('weight', e.target.value)}
          />
        </div>

        {/* Height */}
        <div>
          <label className="block text-sm font-semibold text-stone-600 mb-2 flex items-center gap-1">
            <Ruler className="w-4 h-4 text-amber-600" /> Height ({profile.unit === UnitSystem.METRIC ? 'cm' : 'inches'})
          </label>
          <input
            type="number"
            step="0.1"
            required
            min="0"
            className="w-full px-4 py-3 border border-stone-200 rounded-xl bg-stone-50 focus:bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all placeholder:text-stone-400"
            placeholder="Ground to shoulder"
            value={profile.height}
            onChange={(e) => handleChange('height', e.target.value)}
          />
        </div>

        {/* Age */}
        <div className="col-span-2">
          <label className="block text-sm font-semibold text-stone-600 mb-2 flex items-center gap-1">
            <Calendar className="w-4 h-4 text-amber-600" /> Age (years)
          </label>
          <input
            type="number"
            step="0.5"
            required
            min="0"
            className="w-full px-4 py-3 border border-stone-200 rounded-xl bg-stone-50 focus:bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all placeholder:text-stone-400"
            placeholder="e.g., 3"
            value={profile.age}
            onChange={(e) => handleChange('age', e.target.value)}
          />
        </div>
      </div>

      <div className="mt-8">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-stone-900 hover:bg-stone-800 text-amber-50 font-bold py-4 px-6 rounded-xl transition-all shadow-lg hover:shadow-xl shadow-stone-900/10 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 text-lg transform hover:-translate-y-0.5 active:translate-y-0"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-amber-50" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              AI Analyzing...
            </>
          ) : (
            'Analyze'
          )}
        </button>
      </div>
    </form>
  );
};

export default DogForm;