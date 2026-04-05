/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Clock, Shield, Sparkles } from 'lucide-react';

interface ServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: any;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ isOpen, onClose, service }) => {
  if (!service) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-on-surface/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-2xl bg-surface rounded-[2.5rem] comic-border sticker-shadow overflow-hidden"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-10 w-12 h-12 bg-white rounded-full comic-border sticker-shadow-sm flex items-center justify-center text-on-surface hover:bg-primary hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="grid md:grid-cols-2">
              <div className="h-64 md:h-full relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent md:hidden" />
              </div>

              <div className="p-8 md:p-12">
                <div className={`inline-block ${service.color} comic-border px-4 py-1.5 rounded-full text-xs font-black text-on-surface mb-6 sticker-shadow-sm uppercase`}>
                  {service.title}
                </div>
                <h2 className="font-headline text-3xl font-black text-on-surface mb-6 leading-tight">
                  {service.title}
                </h2>
                
                <div className="space-y-6 mb-8">
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 shrink-0 bg-secondary-container rounded-xl comic-border flex items-center justify-center text-secondary">
                      <Sparkles size={20} />
                    </div>
                    <div>
                      <h4 className="font-headline font-black text-sm text-on-surface">What to Expect</h4>
                      <p className="text-sm text-on-surface/70 font-medium">{service.details.whatToExpect}</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 shrink-0 bg-primary-container rounded-xl comic-border flex items-center justify-center text-primary">
                      <Shield size={20} />
                    </div>
                    <div>
                      <h4 className="font-headline font-black text-sm text-on-surface">Hero Mission</h4>
                      <p className="text-sm text-on-surface/70 font-medium">{service.details.heroMission}</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 shrink-0 bg-tertiary-container rounded-xl comic-border flex items-center justify-center text-tertiary">
                      <Clock size={20} />
                    </div>
                    <div>
                      <h4 className="font-headline font-black text-sm text-on-surface">Duration</h4>
                      <p className="text-sm text-on-surface/70 font-medium">{service.details.duration}</p>
                    </div>
                  </div>
                </div>

                <button className="w-full bg-primary text-white font-headline font-black py-4 rounded-2xl comic-border sticker-shadow press-interaction">
                  BOOK THIS ADVENTURE
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
