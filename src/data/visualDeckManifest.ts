import type { VisualDeckData } from './visualDeck';
import lessonCmrp01Deck from './visual-decks/cmrp/lesson-cmrp-0-1.json';
import lessonCmrp11Deck from './visual-decks/cmrp/lesson-cmrp-1-1.json';
import lessonCmrp12Deck from './visual-decks/cmrp/lesson-cmrp-1-2.json';
import lessonCmrp21Deck from './visual-decks/cmrp/lesson-cmrp-2-1.json';
import lessonCmrp22Deck from './visual-decks/cmrp/lesson-cmrp-2-2.json';
import lessonCmrp23Deck from './visual-decks/cmrp/lesson-cmrp-2-3.json';
import lessonCmrp24Deck from './visual-decks/cmrp/lesson-cmrp-2-4.json';
import lessonCmrp31Deck from './visual-decks/cmrp/lesson-cmrp-3-1.json';
import lessonCmrp32Deck from './visual-decks/cmrp/lesson-cmrp-3-2.json';
import lessonCmrp33Deck from './visual-decks/cmrp/lesson-cmrp-3-3.json';
import lessonCmrp41Deck from './visual-decks/cmrp/lesson-cmrp-4-1.json';
import lessonCmrp42Deck from './visual-decks/cmrp/lesson-cmrp-4-2.json';
import lessonCmrp43Deck from './visual-decks/cmrp/lesson-cmrp-4-3.json';
import lessonCmrp44Deck from './visual-decks/cmrp/lesson-cmrp-4-4.json';
import lessonCmrp45Deck from './visual-decks/cmrp/lesson-cmrp-4-5.json';
import lessonCmrp51Deck from './visual-decks/cmrp/lesson-cmrp-5-1.json';
import lessonCmrp52Deck from './visual-decks/cmrp/lesson-cmrp-5-2.json';
import lessonCmrp53Deck from './visual-decks/cmrp/lesson-cmrp-5-3.json';
import lessonCmrp61Deck from './visual-decks/cmrp/lesson-cmrp-6-1.json';
import lessonCmrp62Deck from './visual-decks/cmrp/lesson-cmrp-6-2.json';
import lessonCmrp63Deck from './visual-decks/cmrp/lesson-cmrp-6-3.json';
import lessonCmrp71Deck from './visual-decks/cmrp/lesson-cmrp-7-1.json';

const visualDecksMap: Record<string, VisualDeckData> = {
  'lesson-cmrp-0-1': lessonCmrp01Deck as VisualDeckData,
  'lesson-cmrp-1-1': lessonCmrp11Deck as VisualDeckData,
  'lesson-cmrp-1-2': lessonCmrp12Deck as VisualDeckData,
  'lesson-cmrp-2-1': lessonCmrp21Deck as VisualDeckData,
  'lesson-cmrp-2-2': lessonCmrp22Deck as VisualDeckData,
  'lesson-cmrp-2-3': lessonCmrp23Deck as VisualDeckData,
  'lesson-cmrp-2-4': lessonCmrp24Deck as VisualDeckData,
  'lesson-cmrp-3-1': lessonCmrp31Deck as VisualDeckData,
  'lesson-cmrp-3-2': lessonCmrp32Deck as VisualDeckData,
  'lesson-cmrp-3-3': lessonCmrp33Deck as VisualDeckData,
  'lesson-cmrp-4-1': lessonCmrp41Deck as VisualDeckData,
  'lesson-cmrp-4-2': lessonCmrp42Deck as VisualDeckData,
  'lesson-cmrp-4-3': lessonCmrp43Deck as VisualDeckData,
  'lesson-cmrp-4-4': lessonCmrp44Deck as VisualDeckData,
  'lesson-cmrp-4-5': lessonCmrp45Deck as VisualDeckData,
  'lesson-cmrp-5-1': lessonCmrp51Deck as VisualDeckData,
  'lesson-cmrp-5-2': lessonCmrp52Deck as VisualDeckData,
  'lesson-cmrp-5-3': lessonCmrp53Deck as VisualDeckData,
  'lesson-cmrp-6-1': lessonCmrp61Deck as VisualDeckData,
  'lesson-cmrp-6-2': lessonCmrp62Deck as VisualDeckData,
  'lesson-cmrp-6-3': lessonCmrp63Deck as VisualDeckData,
  'lesson-cmrp-7-1': lessonCmrp71Deck as VisualDeckData,
};

export function getVisualDeck(lessonId: string): VisualDeckData | null {
  return visualDecksMap[lessonId] ?? null;
}

export function hasVisualDeck(lessonId: string): boolean {
  return Boolean(visualDecksMap[lessonId]);
}
