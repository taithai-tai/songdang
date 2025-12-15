"use client";

import { useState, useEffect } from 'react';
import type { EnvelopeData } from '@/lib/types';
import { goldenFortune, getRandomFortune } from '@/lib/fortunes';
import { FortuneModal } from './fortune-modal';
import { EnvelopeIcon } from '@/components/envelope-icon';
import { motion } from 'framer-motion';

interface EnvelopeGridProps {
  initialEnvelopes: EnvelopeData[];
}

const ENVELOPE_STATE_KEY = 'fortuneEnvelopeState';

export function EnvelopeGrid({ initialEnvelopes }: EnvelopeGridProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [selectedFortune, setSelectedFortune] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCurrentGolden, setIsCurrentGolden] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedState = localStorage.getItem(ENVELOPE_STATE_KEY);
      if (savedState) {
        const { isOpened, selectedFortune, isCurrentGolden } = JSON.parse(savedState);
        setIsOpened(isOpened);
        setSelectedFortune(selectedFortune);
        setIsCurrentGolden(isCurrentGolden);
        if (isOpened) {
          setIsModalOpen(true);
        }
      }
    } catch (error) {
      console.error("Failed to parse envelope state from localStorage", error);
    }
    setIsLoaded(true);
  }, []);

  const saveState = (state: { isOpened: boolean; selectedFortune: string | null; isCurrentGolden: boolean }) => {
    try {
      localStorage.setItem(ENVELOPE_STATE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Failed to save envelope state to localStorage", error);
    }
  };
  
  const handleEnvelopeClick = (envelope: EnvelopeData) => {
    if (isOpened) {
      setIsModalOpen(true);
      return;
    }

    const newIsGolden = envelope.isGolden;
    const newFortune = newIsGolden ? goldenFortune : getRandomFortune();

    setIsOpened(true);
    setIsCurrentGolden(newIsGolden);
    setSelectedFortune(newFortune);
    setIsModalOpen(true);

    saveState({
      isOpened: true,
      selectedFortune: newFortune,
      isCurrentGolden: newIsGolden
    });
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  const envelope = initialEnvelopes[0];
  
  if (!isLoaded) {
    return null; // Don't render until state is loaded from localStorage
  }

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
          isGolden={isCurrentGolden || envelope.isGolden}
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
