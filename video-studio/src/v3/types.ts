export type VideoLang = 'ar' | 'en';

export interface Localized<T = string> {
  ar: T;
  en?: T;
}

export type ChapterMode = 'editorial' | 'scada';

export interface WhisperAnchorSpec {
  key: string;
  keywords: string[];
  /** Approximate fraction (0..1) inside the chapter used for silent draft choreography before Whisper sync. */
  approxRatio: number;
}

export interface V3ScriptChapter {
  id: string;
  number: string;
  mode: ChapterMode;
  title: Localized;
  narrationAr: string;
  narrationEn?: string;
  estimatedWordsAr: number;
  estimatedDurationSec: number;
  anchors: WhisperAnchorSpec[];
}

export interface V3LessonScript {
  lessonId: string;
  courseCode: string;
  version: 'v3';
  defaultLang: VideoLang;
  targetVoiceEngine: 'voicetut-local' | 'gemini-tts';
  recommendedSpeaker: string;
  speakingRateWpm: number;
  totalEstimatedSec: number;
  shortScriptAr: string;
  shortScriptEn?: string;
  chapters: V3ScriptChapter[];
}

export interface V3ChapterTiming {
  id: string;
  mode: ChapterMode;
  startFrame: number;
  durationFrames: number;
  subBeats: Record<string, number>;
}

export interface V3TimingsManifest {
  lessonId: string;
  version: 'v3';
  status: 'draft' | 'whisper-synced';
  fps: number;
  totalFrames: number;
  audioSrc?: string;
  chapters: V3ChapterTiming[];
}

export interface V3ChapterProps {
  lang?: VideoLang;
  subBeats?: Record<string, number>;
}
