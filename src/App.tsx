/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import ProfileForm from './components/ProfileForm';
import Scanner from './components/Scanner';
import AnalysisResult from './components/AnalysisResult';
import { UserProfile, FoodAnalysis } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Apple } from 'lucide-react';

export default function App() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [analysis, setAnalysis] = useState<FoodAnalysis | null>(null);

  const reset = () => {
    setAnalysis(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="p-6 flex items-center justify-between max-w-4xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="bg-orange-600 p-2 rounded-xl">
            <Apple className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-gray-900">NutriScan <span className="text-orange-600">AI</span></span>
        </div>
        
        {profile && (
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-bold text-gray-700">{profile.goalDescription}</span>
          </div>
        )}
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8">
        <AnimatePresence mode="wait">
          {!profile ? (
            <motion.div
              key="profile"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full"
            >
              <ProfileForm onComplete={setProfile} />
            </motion.div>
          ) : !analysis ? (
            <motion.div
              key="scanner"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full h-[600px] max-w-2xl"
            >
              <Scanner profile={profile} onResult={setAnalysis} />
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full"
            >
              <AnalysisResult result={analysis} onReset={reset} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="p-8 text-center text-gray-400 text-xs font-medium uppercase tracking-widest">
        Powered by Gemini AI • Personalized Nutrition
      </footer>
    </div>
  );
}
