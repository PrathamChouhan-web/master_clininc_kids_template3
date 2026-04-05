/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  icon: string;
  index: number;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, icon, index }) => {
  const IconComponent = (Icons as any)[icon] || Icons.Activity;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5, x: -5 }}
      className="bg-white p-8 rounded-xl comic-border sticker-shadow flex flex-col items-center text-center gap-4 group"
    >
      <div className="w-16 h-16 rounded-full bg-secondary-fixed comic-border flex items-center justify-center text-on-surface">
        <IconComponent size={32} strokeWidth={2.5} />
      </div>
      <div>
        <h4 className="font-headline text-3xl font-black text-on-surface">{value}</h4>
        <p className="text-on-surface-variant font-bold uppercase tracking-tighter text-xs">{label}</p>
      </div>
    </motion.div>
  );
};
