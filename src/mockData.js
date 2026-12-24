import { PLDC_PACK_ID, PLDC_COURSE, PLDC_LESSONS, PLDC_QUESTIONS } from './data/pldc/index.js';
import { SINHLY_PACK_ID, SINHLY_COURSE, SINHLY_LESSONS, SINHLY_QUESTIONS } from './data/sinhly/index.js';
import { TLDD_PACK_ID, TLDD_COURSE, TLDD_LESSONS, TLDD_QUESTIONS } from './data/tldd/index.js';
import { GPH_PACK_ID, GPH_COURSE, GPH_LESSONS, GPH_QUESTIONS } from './data/giaiphau/index.js';

export const BUILT_IN_PACKS = [
  {
    packId: PLDC_PACK_ID,
    courses: [PLDC_COURSE],
    lessons: PLDC_LESSONS,
    questions: PLDC_QUESTIONS
  },
  {
    packId: SINHLY_PACK_ID,
    courses: [SINHLY_COURSE],
    lessons: SINHLY_LESSONS,
    questions: SINHLY_QUESTIONS
  },
  {
    packId: TLDD_PACK_ID,
    courses: [TLDD_COURSE],
    lessons: TLDD_LESSONS,
    questions: TLDD_QUESTIONS
  },
  {
    packId: GPH_PACK_ID,
    courses: [GPH_COURSE],
    lessons: GPH_LESSONS,
    questions: GPH_QUESTIONS
  }
];

// Built-in initial data representing PostgreSQL tables: COURSES, LESSONS, QUESTIONS, QUESTION_OPTIONS
export const COURSES = [PLDC_COURSE, SINHLY_COURSE, TLDD_COURSE, GPH_COURSE];

export const LESSONS = [...PLDC_LESSONS, ...SINHLY_LESSONS, ...TLDD_LESSONS, ...GPH_LESSONS];

export const MOCK_QUESTIONS = [...PLDC_QUESTIONS, ...SINHLY_QUESTIONS, ...TLDD_QUESTIONS, ...GPH_QUESTIONS];
