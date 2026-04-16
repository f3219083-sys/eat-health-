import React, { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, RefreshCw, Utensils, Loader2 } from 'lucide-react';
import { MealType, UserProfile, FoodAnalysis } from '../types';
import { analyzeFood } from '../lib/gemini';
import { cn } from '../lib/utils';

interface ScannerProps {
  profile: UserProfile;
  onResult: (result: FoodAnalysis) => void;
}

const MEAL_TYPES: { value: MealType; label: string; icon: string }[] = [
  { value: 'breakfast', label: 'Breakfast', icon: '🍳' },
  { value: 'lunch', label: 'Lunch', icon: '🥗' },
  { value: 'dinner', label: 'Dinner', icon: '🍲' },
  { value: 'snack', label: 'Snack', icon: '🍎' },
];

export default function Scanner({ profile, onResult }: ScannerProps) {
  const webcamRef = useRef<Webcam>(null);
  const [mealType, setMealType] = useState<MealType>('lunch');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const capture = useCallback(async () => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (!imageSrc) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      // Extract base64 data
      const base64Data = imageSrc.split(',')[1];
      const result = await analyzeFood(base64Data, profile, mealType);
      onResult(result);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze image. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  }, [webcamRef, profile, mealType, onResult]);

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto overflow-hidden bg-black sm:rounded-3xl shadow-2xl relative">
      {/* Camera View */}
      <div className="relative flex-1 bg-gray-900 overflow-hidden">
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          videoConstraints={{
            facingMode: 'environment',
            width: { ideal: 1280 },
            height: { ideal: 720 }
          }}
          className="w-full h-full object-cover"
          mirrored={false}
          imageSmoothing={true}
          forceScreenshotSourceSize={false}
          disablePictureInPicture={true}
          onUserMedia={() => {}}
          onUserMediaError={() => {}}
          screenshotQuality={0.92}
        />
        
        {/* Overlay UI */}
        <div className="absolute inset-0 pointer-events-none border-[20px] border-black/20">
          <div className="w-full h-full border-2 border-white/30 rounded-2xl flex items-center justify-center">
            <div className="w-64 h-64 border-2 border-orange-500/50 rounded-3xl relative">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-orange-500 rounded-tl-xl" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-orange-500 rounded-tr-xl" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-orange-500 rounded-bl-xl" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-orange-500 rounded-br-xl" />
            </div>
          </div>
        </div>

        {isAnalyzing && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Loader2 className="w-12 h-12 text-orange-500" />
            </motion.div>
            <p className="text-white mt-4 font-medium">Analyzing your meal...</p>
          </div>
        )}
      </div>

      {/* Controls Bar */}
      <div className="bg-white p-6 pb-10 sm:pb-6 rounded-t-3xl -mt-6 z-10">
        {/* Meal Type Selector */}
        <div className="flex justify-between items-center mb-6 bg-gray-100 p-1 rounded-2xl overflow-x-auto no-scrollbar">
          {MEAL_TYPES.map((type) => (
            <button
              key={type.value}
              onClick={() => setMealType(type.value)}
              className={cn(
                "flex-1 flex items-center justify-center py-2 px-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap",
                mealType === type.value 
                  ? "bg-white text-orange-600 shadow-sm" 
                  : "text-gray-500 hover:text-gray-700"
              )}
            >
              <span className="mr-1.5">{type.icon}</span>
              {type.label}
            </button>
          ))}
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={capture}
            disabled={isAnalyzing}
            className="w-20 h-20 bg-orange-600 rounded-full flex items-center justify-center shadow-lg shadow-orange-200 active:scale-95 transition-all disabled:opacity-50"
          >
            <div className="w-16 h-16 border-4 border-white/30 rounded-full flex items-center justify-center">
              <Camera className="text-white w-8 h-8" />
            </div>
          </button>
        </div>

        {error && (
          <p className="text-red-500 text-center mt-4 text-sm font-medium">{error}</p>
        )}
      </div>
    </div>
  );
}
