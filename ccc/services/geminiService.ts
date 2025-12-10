import { GoogleGenAI, Type } from "@google/genai";
import { DogProfile, AIAnalysisResult, UnitSystem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const convertUnits = (weight: number, height: number, unit: UnitSystem) => {
  if (unit === UnitSystem.IMPERIAL) {
    return {
      weightKg: weight * 0.453592,
      heightM: (height * 2.54) / 100
    };
  }
  return {
    weightKg: weight,
    heightM: height / 100
  };
};

export const analyzeDogHealth = async (profile: DogProfile, bmi: number): Promise<AIAnalysisResult> => {
  const weightVal = parseFloat(profile.weight);
  const heightVal = parseFloat(profile.height);
  const { weightKg, heightM } = convertUnits(weightVal, heightVal, profile.unit);

  const weightUnit = profile.unit === UnitSystem.METRIC ? 'kg' : 'lbs';
  const heightUnit = profile.unit === UnitSystem.METRIC ? 'cm' : 'inches';

  const prompt = `
    I have a dog with the following details:
    - Breed: ${profile.breed || 'Unknown Mix'}
    - Weight: ${profile.weight} ${weightUnit} (approx ${weightKg.toFixed(2)} kg)
    - Height (at withers): ${profile.height} ${heightUnit} (approx ${heightM.toFixed(2)} m)
    - Age: ${profile.age} years
    - Calculated BMI: ${bmi.toFixed(1)}

    Please analyze this dog's body condition. 
    Note: Standard BMI formulas (Weight/Height^2) are rough estimates for dogs due to breed variations. 
    Use your knowledge of the breed's standard to correct the assessment.
    
    CRITICAL: You must also recommend specific types of products to help.
    1. For Diet: Suggest a specific type of feeder (e.g., "Smart Feeder with portion control", "Slow Feeder Bowl", "Automatic Dispenser").
    2. For Exercise: Suggest a specific type of toy or gear (e.g., "Interactive Ball Launcher", "Agility Tunnel", "Tough Chew Toy").

    Provide the output in valid JSON matching the schema.
    Language: English.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            condition: {
              type: Type.STRING,
              enum: ['Underweight', 'Healthy', 'Overweight', 'Obese'],
              description: "The estimated body condition score category based on breed standards."
            },
            summary: {
              type: Type.STRING,
              description: "A brief 2-sentence summary of the dog's weight status relative to their breed."
            },
            dietAdvice: {
              type: Type.STRING,
              description: "General nutritional advice."
            },
            dietPortion: {
              type: Type.STRING,
              description: "Specific advice on portion sizes (e.g. cups per day) or feeding frequency (e.g. 2 times a day)."
            },
            dietProduct: {
              type: Type.STRING,
              description: "A short name of a recommended feeding product type (e.g. 'Smart Portion Control Feeder')."
            },
            exerciseAdvice: {
              type: Type.STRING,
              description: "Specific activity recommendations."
            },
            exerciseProduct: {
              type: Type.STRING,
              description: "A short name of a recommended exercise product type (e.g. 'Automatic Ball Launcher')."
            }
          },
          required: ["condition", "summary", "dietAdvice", "dietPortion", "dietProduct", "exerciseAdvice", "exerciseProduct"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AIAnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback if AI fails
    return {
      condition: 'Healthy',
      summary: 'Unable to connect to AI assistant, but your dog\'s BMI has been calculated based on the inputs. Please consult a vet for accurate advice.',
      dietAdvice: 'Maintain a balanced diet and avoid excessive treats.',
      dietPortion: 'Consult your vet for specific portion sizes.',
      dietProduct: 'Smart Feeder',
      exerciseAdvice: 'Maintain daily walks and moderate exercise.',
      exerciseProduct: 'Interactive Toys'
    };
  }
};