import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle, ArrowRight, Flame, Zap, Info, RefreshCw } from 'lucide-react';
import { FoodAnalysis } from '../types';

interface AnalysisResultProps {
  result: FoodAnalysis;
  onReset: () => void;
}

export default function AnalysisResult({ result, onReset }: AnalysisResultProps) {
  const isGood = result.isGood;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
    >
      {/* Header Status */}
      <div className={`p-8 text-center ${isGood ? 'bg-green-50' : 'bg-orange-50'}`}>
        <div className="flex justify-center mb-4">
          {isGood ? (
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle2 className="text-green-600 w-12 h-12" />
            </div>
          ) : (
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center">
              <XCircle className="text-orange-600 w-12 h-12" />
            </div>
          )}
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-1">{result.foodName}</h2>
        <p className={`text-lg font-semibold ${isGood ? 'text-green-600' : 'text-orange-600'}`}>
          {isGood ? 'Perfect for your goal!' : 'Could be better...'}
        </p>
        
        <div className="mt-4 flex items-center justify-center gap-2">
          {[...Array(10)].map((_, i) => (
            <div 
              key={i} 
              className={`w-2 h-6 rounded-full ${i < result.rating ? (isGood ? 'bg-green-500' : 'bg-orange-500') : 'bg-gray-200'}`} 
            />
          ))}
          <span className="ml-2 font-bold text-gray-700">{result.rating}/10</span>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded-2xl flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg mr-3">
              <Flame className="text-orange-600 w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">Calories</div>
              <div className="font-bold text-gray-900">{result.caloriesEstimate || 'N/A'}</div>
            </div>
          </div>
          <div className="bg-gray-50 p-4 rounded-2xl flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg mr-3">
              <Zap className="text-blue-600 w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">Protein</div>
              <div className="font-bold text-gray-900">{result.macrosEstimate?.protein || 'N/A'}</div>
            </div>
          </div>
        </div>

        {/* Reasoning */}
        <div className="space-y-3">
          <div className="flex items-center text-gray-900 font-bold">
            <Info className="w-5 h-5 mr-2 text-gray-400" />
            Why this?
          </div>
          <p className="text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-2xl italic">
            "{result.reasoning}"
          </p>
        </div>

        {/* Suggestion */}
        {!isGood && (
          <div className="bg-orange-600 p-6 rounded-3xl text-white shadow-lg shadow-orange-100">
            <div className="flex items-center mb-3 font-bold">
              <ArrowRight className="w-5 h-5 mr-2" />
              Better Alternative
            </div>
            <p className="text-orange-50 leading-relaxed font-medium">
              {result.suggestion}
            </p>
          </div>
        )}

        {/* Action */}
        <button
          onClick={onReset}
          className="w-full py-4 border-2 border-gray-200 text-gray-600 font-bold rounded-2xl hover:bg-gray-50 transition-all flex items-center justify-center"
        >
          <RefreshCw className="mr-2 w-5 h-5" />
          Scan Another Food
        </button>
      </div>
    </motion.div>
  );
}
