"use client";

import { useState } from 'react';
import type { EnvelopeData } from '@/lib/types';
import { goldenFortune, getRandomFortune } from '@/lib/fortunes';
import { FortuneModal } from './fortune-modal';
import { EnvelopeIcon } from '@/components/envelope-icon';
import { motion } from 'framer-motion';

interface EnvelopeGridProps {
  initialEnvelopes: EnvelopeData[];
}

export function EnvelopeGrid({ initialEnvelopes }: EnvelopeGridProps) {
  const [openedEnvelopes, setOpenedEnvelopes] = useState<Set<number>>(new Set());
  const [selectedFortune, setSelectedFortune] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCurrentGolden, setIsCurrentGolden] = useState(false);

  const handleEnvelopeClick = (envelope: EnvelopeData) => {
    if (openedEnvelopes.has(envelope.id)) {
      return;
    }

    const newOpened = new Set(openedEnvelopes);
    newOpened.add(envelope.id);
    setOpenedEnvelopes(newOpened);
    
    setIsCurrentGolden(envelope.isGolden);

    if (envelope.isGolden) {
      setSelectedFortune(goldenFortune);
    } else {
      setSelectedFortune(getRandomFortune());
    }

    setIsModalOpen(true);
  };

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.01,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <div className="w-full">
      <motion.div 
        className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 xl:grid-cols-16 gap-2 sm:gap-4 p-4 md:p-8"
        variants={gridVariants}
        initial="hidden"
        animate="visible"
      >
        {initialEnvelopes.slice(0, 200).map((envelope) => (
          <motion.div
            key={envelope.id}
            variants={itemVariants}
            className="aspect-[4/3] cursor-pointer"
            onClick={() => handleEnvelopeClick(envelope)}
            aria-label={`ซองจดหมาย ${envelope.id + 1}`}
          >
            <EnvelopeIcon
              isGolden={envelope.isGolden}
              isOpened={openedEnvelopes.has(envelope.id)}
            />
          </motion.div>
        ))}
      </motion.div>

      <p className="text-center text-sm text-muted-foreground mt-4">
        แสดง 200 จาก 2000 ซอง
      </p>

      <FortuneModal
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        fortune={selectedFortune}
        isGolden={isCurrentGolden}
      />
    </div>
  );
}
