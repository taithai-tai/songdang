"use client";

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { EnvelopeData } from '@/lib/types';
import { goldenFortune, getRandomFortune } from '@/lib/fortunes';
import { FortuneModal } from './fortune-modal';
import { EnvelopeIcon } from '@/components/envelope-icon';
import { motion } from 'framer-motion';
import {
  useFirestore,
  useCollection,
  addDocumentNonBlocking,
  useMemoFirebase,
} from '@/firebase';
import { collection, limit, query, where } from 'firebase/firestore';


interface EnvelopeGridProps {
  initialEnvelopes: EnvelopeData[];
  userId: string;
}

export function EnvelopeGrid({ initialEnvelopes, userId }: EnvelopeGridProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [selectedFortune, setSelectedFortune] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCurrentGolden, setIsCurrentGolden] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const firestore = useFirestore();

  const userEnvelopesQuery = useMemoFirebase(
    () =>
      userId
        ? query(
            collection(firestore, 'users', userId, 'userEnvelopes'),
            limit(1)
          )
        : null,
    [userId, firestore]
  );
  
  const { data: userEnvelopes, isLoading: isLoadingUserEnvelopes } = useCollection(userEnvelopesQuery);

  useEffect(() => {
    if (!isLoadingUserEnvelopes) {
      const savedEnvelope = userEnvelopes?.[0];
      if (savedEnvelope) {
        setIsOpened(true);
        setSelectedFortune(savedEnvelope.fortuneMessage);
        setIsCurrentGolden(savedEnvelope.isGolden);
      }
      setIsLoaded(true);
    }
  }, [userEnvelopes, isLoadingUserEnvelopes]);

  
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
    
    // Save to Firestore
    const userEnvelopesCol = collection(firestore, 'users', userId, 'userEnvelopes');
    addDocumentNonBlocking(userEnvelopesCol, {
        userId: userId,
        envelopeId: envelope.id.toString(),
        openingDate: new Date().toISOString(),
        fortuneMessage: newFortune,
        isGolden: newIsGolden,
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
  
  if (!isLoaded || isLoadingUserEnvelopes) {
    return null; // Don't render until state is loaded from Firestore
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
        className="w-40 h-52"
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
