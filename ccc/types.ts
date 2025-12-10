export enum UnitSystem {
  METRIC = 'METRIC', // kg, cm
  IMPERIAL = 'IMPERIAL' // lbs, in
}

export interface DogProfile {
  name: string;
  breed: string;
  weight: string;
  height: string; // Height at withers
  age: string;
  unit: UnitSystem;
}

export interface AIAnalysisResult {
  condition: 'Underweight' | 'Healthy' | 'Overweight' | 'Obese';
  summary: string;
  dietAdvice: string;
  dietPortion: string; // New field for specific frequency/portion advice
  dietProduct: string;
  exerciseAdvice: string;
  exerciseProduct: string;
}

export interface CalculationResult {
  bmi: number;
  profile: DogProfile;
}