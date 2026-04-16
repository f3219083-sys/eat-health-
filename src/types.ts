export type Goal = 'get-stronger' | 'lose-fat' | 'muscle-gain' | 'general-health';

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface UserProfile {
  age: number;
  goal: Goal;
  goalDescription: string;
}

export interface FoodAnalysis {
  foodName: string;
  isGood: boolean;
  rating: number; // 1-10
  reasoning: string;
  suggestion: string;
  caloriesEstimate?: string;
  macrosEstimate?: {
    protein: string;
    carbs: string;
    fat: string;
  };
}
