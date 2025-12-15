"use client";

import { useState, useEffect, useCallback } from 'react';
import type { EnvelopeData } from '@/lib/types';
import { goldenFortune, getRandomFortune } from '@/lib/fortunes';
import { FortuneModal } from './fortune-modal';
import { EnvelopeIcon } from '@/components/envelope-icon';
import { motion } from 'framer-motion';

interface EnvelopeGridProps {
  initialEnvelopes: EnvelopeData[];
}

const ENVELOPE_STATE_KEY = 'fortuneEnvelopeState_v2';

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
      }
    } catch (error) {
      console.error("Failed to parse envelope state from localStorage", error);
    }
    setIsLoaded(true);
  }, []);

  const saveState = useCallback((state: { isOpened: boolean; selectedFortune: string | null; isCurrentGolden: boolean }) => {
    try {
      localStorage.setItem(ENVELOPE_STATE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Failed to save envelope state to localStorage", error);
    }
  }, []);
  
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

    // Open modal after animation
    setTimeout(() => {
        setIsModalOpen(true);
    }, 1500); // 1000ms for paper slide + 500ms for flap

    saveState({
      isOpened: true,
      selectedFortune: newFortune,
      isCurrentGolden: newIsGolden
    });
  };

  const handlePaperClick = () => {
    if (isOpened) {
      setIsModalOpen(true);
    }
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

  // Determine if the pre-saved state is golden, or if the initial envelope is golden
  const isEffectivelyGolden = isOpened ? isCurrentGolden : envelope.isGolden;

  return (
    <div className="w-full flex justify-center">
      <motion.div
        key={envelope.id}
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        className="w-40 h-32 md:w-52 md:h-40"
        onClick={!isOpened ? () => handleEnvelopeClick(envelope) : undefined}
        aria-label={`ซองจดหมาย`}
        style={{ perspective: "1000px", cursor: isOpened ? 'default' : 'pointer' }}
      >
        <EnvelopeIcon
          isGoldenPaper={isEffectivelyGolden}
          isOpened={isOpened}
          onPaperClick={handlePaperClick}
          fortune={selectedFortune}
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
