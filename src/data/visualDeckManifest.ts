import type { VisualDeckData } from './visualDeck';
import lessonCmrp11Deck from './visual-decks/cmrp/lesson-cmrp-1-1.json';
import lessonCmrp12Deck from './visual-decks/cmrp/lesson-cmrp-1-2.json';

const visualDecksMap: Record<string, VisualDeckData> = {
  'lesson-cmrp-1-1': lessonCmrp11Deck as VisualDeckData,
  'lesson-cmrp-1-2': lessonCmrp12Deck as VisualDeckData,
};

export function getVisualDeck(lessonId: string): VisualDeckData | null {
  return visualDecksMap[lessonId] ?? null;
}

export function hasVisualDeck(lessonId: string): boolean {
  return Boolean(visualDecksMap[lessonId]);
}
