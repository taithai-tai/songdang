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
  const [isOpened, setIsOpened] = useState(false);
  const [selectedFortune, setSelectedFortune] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCurrentGolden, setIsCurrentGolden] = useState(false);

  const handleEnvelopeClick = (envelope: EnvelopeData) => {
    if (isOpened) {
      // If already opened, show the modal again with the same fortune.
      setIsModalOpen(true);
      return;
    }

    setIsOpened(true);
    
    setIsCurrentGolden(envelope.isGolden);

    if (envelope.isGolden) {
      setSelectedFortune(goldenFortune);
    } else {
      setSelectedFortune(getRandomFortune());
    }

    setIsModalOpen(true);
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  const envelope = initialEnvelopes[0];

  return (
    <div className="w-full flex justify-center">
      <motion.div
        key={envelope.id}
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        className="w-32 h-24 md:w-40 md:h-32 cursor-pointer"
        onClick={() => handleEnvelopeClick(envelope)}
        aria-label={`ซองจดหมาย`}
      >
        <EnvelopeIcon
          isGolden={envelope.isGolden}
          isOpened={isOpened}
        />
      </motion.div>

      <FortuneModal
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        fortune={selectedFortune}
        isGolden={isCurrentGolden}
      />
    </div>
  );
}
