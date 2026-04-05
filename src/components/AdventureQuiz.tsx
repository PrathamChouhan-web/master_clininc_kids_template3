/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { clinicData } from '../config/clinicData';

interface AdventureQuizProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdventureQuiz: React.FC<AdventureQuizProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const handleOptionSelect = (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);
    
    if (step < clinicData.quiz.questions.length - 1) {
      setStep(step + 1);
    } else {
      setIsComplete(true);
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers([]);
    setIsComplete(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        className="absolute inset-0 bg-on-surface/60 backdrop-blur-sm"
      />
      
      <motion.div
        initial={{ scale: 0.9, opacity: 0, rotate: -2 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        className="relative w-full max-w-lg bg-surface rounded-[2.5rem] comic-border sticker-shadow p-8 md:p-12 overflow-hidden"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 w-10 h-10 bg-white rounded-full comic-border sticker-shadow-sm flex items-center justify-center text-on-surface hover:bg-primary hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <AnimatePresence mode="wait">
          {!isComplete ? (
            <motion.div
              key={step}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="flex flex-col h-full"
            >
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-primary-container comic-border px-3 py-1 rounded-full text-xs font-black text-primary">
                    STEP {step + 1} OF {clinicData.quiz.questions.length}
                  </span>
                </div>
                <h2 className="font-headline text-3xl font-black text-on-surface leading-tight">
                  {clinicData.quiz.questions[step].text}
                </h2>
              </div>

              <div className="grid gap-4">
                {clinicData.quiz.questions[step].options.map((option, i) => (
                  <button
                    key={i}
                    onClick={() => handleOptionSelect(option)}
                    className="w-full text-left bg-white p-5 rounded-2xl comic-border sticker-shadow-sm hover:sticker-shadow hover:bg-secondary-container transition-all font-headline font-bold text-on-surface flex items-center justify-between group"
                  >
                    {option}
                    <ArrowRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center"
            >
              <div className="w-24 h-24 bg-secondary-container rounded-full comic-border sticker-shadow flex items-center justify-center mx-auto mb-8 text-secondary">
                <CheckCircle2 size={48} />
              </div>
              <h2 className="font-headline text-4xl font-black text-on-surface mb-4">Adventure Ready!</h2>
              <p className="text-on-surface/70 font-medium mb-10 leading-relaxed">
                Based on your answers, we recommend a <span className="text-primary font-black">"{answers[2]}"</span> for your {answers[0]} hero. 
                Our team is ready to make it magical!
              </p>
              <div className="flex flex-col gap-4">
                <button className="w-full bg-primary text-white font-headline font-black py-5 rounded-2xl comic-border sticker-shadow press-interaction text-xl">
                  BOOK THIS MISSION
                </button>
                <button 
                  onClick={resetQuiz}
                  className="text-on-surface/40 font-headline font-black text-sm hover:text-on-surface transition-colors"
                >
                  START OVER
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Decorative Sparkles */}
        <div className="absolute -bottom-4 -left-4 text-tertiary-container opacity-20 -z-10">
          <Sparkles size={120} />
        </div>
      </motion.div>
    </div>
  );
};
