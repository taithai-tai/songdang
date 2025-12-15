import type { EnvelopeData } from './types';

const TOTAL_ENVELOPES = 2000;
const GOLDEN_ENVELOPES = 100;

// Fisher-Yates shuffle to randomize golden envelope positions
function shuffle(array: number[]): number[] {
  let currentIndex = array.length, randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }

  return array;
}

// Generate envelopes on the server to ensure consistency for a session
// This function runs once per page load.
let generatedEnvelopes: EnvelopeData[] | null = null;

export function generateEnvelopes(): EnvelopeData[] {
  if (generatedEnvelopes) {
      // In a real app, you might want a more sophisticated cache invalidation
      // but for this demo, generating once is fine.
      // return generatedEnvelopes;
  }

  const envelopeIds = Array.from({ length: TOTAL_ENVELOPES }, (_, i) => i);
  const shuffledIds = shuffle(envelopeIds);
  const goldenIds = new Set(shuffledIds.slice(0, GOLDEN_ENVELOPES));

  const envelopes = Array.from({ length: TOTAL_ENVELOPES }, (_, i) => ({
    id: i,
    isGolden: goldenIds.has(i),
  }));

  generatedEnvelopes = envelopes;
  return envelopes;
}
