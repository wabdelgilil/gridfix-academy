import type { VisualDeckData } from './visualDeck';
import lessonCmrp11Deck from './visual-decks/cmrp/lesson-cmrp-1-1.json';
import lessonCmrp12Deck from './visual-decks/cmrp/lesson-cmrp-1-2.json';
import lessonCmrp21Deck from './visual-decks/cmrp/lesson-cmrp-2-1.json';
import lessonCmrp22Deck from './visual-decks/cmrp/lesson-cmrp-2-2.json';
import lessonCmrp23Deck from './visual-decks/cmrp/lesson-cmrp-2-3.json';
import lessonCmrp24Deck from './visual-decks/cmrp/lesson-cmrp-2-4.json';

const visualDecksMap: Record<string, VisualDeckData> = {
  'lesson-cmrp-1-1': lessonCmrp11Deck as VisualDeckData,
  'lesson-cmrp-1-2': lessonCmrp12Deck as VisualDeckData,
  'lesson-cmrp-2-1': lessonCmrp21Deck as VisualDeckData,
  'lesson-cmrp-2-2': lessonCmrp22Deck as VisualDeckData,
  'lesson-cmrp-2-3': lessonCmrp23Deck as VisualDeckData,
  'lesson-cmrp-2-4': lessonCmrp24Deck as VisualDeckData,
};

export function getVisualDeck(lessonId: string): VisualDeckData | null {
  return visualDecksMap[lessonId] ?? null;
}

export function hasVisualDeck(lessonId: string): boolean {
  return Boolean(visualDecksMap[lessonId]);
}
