import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserProfile, Goal } from '../types';
import { User, Target, ChevronRight } from 'lucide-react';

interface ProfileFormProps {
  onComplete: (profile: UserProfile) => void;
}

const GOALS: { value: Goal; label: string; description: string }[] = [
  { value: 'get-stronger', label: 'Get Stronger', description: 'Focus on muscle building and strength' },
  { value: 'lose-fat', label: 'Lose Fat', description: 'Focus on calorie deficit and fat burning' },
  { value: 'muscle-gain', label: 'Muscle Gain', description: 'Clean bulking and hypertrophy' },
  { value: 'general-health', label: 'General Health', description: 'Balanced nutrition for longevity' },
];

export default function ProfileForm({ onComplete }: ProfileFormProps) {
  const [age, setAge] = useState<string>('');
  const [goal, setGoal] = useState<Goal | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (age && goal) {
      const selectedGoal = GOALS.find(g => g.value === goal);
      onComplete({
        age: parseInt(age),
        goal,
        goalDescription: selectedGoal?.label || goal,
      });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto p-6 bg-white rounded-3xl shadow-xl border border-gray-100"
    >
      <div className="mb-8 text-center">
        <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <User className="text-orange-600 w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Create Your Profile</h1>
        <p className="text-gray-500 mt-2">Tell us about yourself to get personalized advice</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">How old are you?</label>
          <div className="relative">
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Enter your age"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">What is your primary goal?</label>
          <div className="grid grid-cols-1 gap-3">
            {GOALS.map((g) => (
              <button
                key={g.value}
                type="button"
                onClick={() => setGoal(g.value)}
                className={`flex items-start p-4 rounded-xl border-2 transition-all text-left ${
                  goal === g.value 
                    ? 'border-orange-500 bg-orange-50' 
                    : 'border-gray-100 bg-gray-50 hover:border-gray-200'
                }`}
              >
                <div className={`p-2 rounded-lg mr-3 ${goal === g.value ? 'bg-orange-200' : 'bg-gray-200'}`}>
                  <Target className={`w-5 h-5 ${goal === g.value ? 'text-orange-700' : 'text-gray-600'}`} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{g.label}</div>
                  <div className="text-xs text-gray-500">{g.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={!age || !goal}
          className="w-full py-4 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center group"
        >
          Get Started
          <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </form>
    </motion.div>
  );
}
