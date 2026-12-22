import { SL_CH1_ID, SL_CH1_QUESTIONS } from './ch1.js';
import { SL_CH2_ID, SL_CH2_QUESTIONS } from './ch2.js';
import { SL_CH3_ID, SL_CH3_QUESTIONS } from './ch3.js';
import { SL_CH4_ID, SL_CH4_QUESTIONS } from './ch4.js';
import { SL_CH5_ID, SL_CH5_QUESTIONS } from './ch5.js';
import { SL_CH6_ID, SL_CH6_QUESTIONS } from './ch6.js';

export const SINHLY_PACK_ID = 'sinhly-150-v1';
export const SINHLY_COURSE_ID = 'c-sinhly-01';

export const SINHLY_LESSONS = [
  {
    id: SL_CH1_ID,
    courseId: SINHLY_COURSE_ID,
    lessonNumber: 1,
    title: 'Chương 1: Sinh lý học tế bào'
  },
  {
    id: SL_CH2_ID,
    courseId: SINHLY_COURSE_ID,
    lessonNumber: 2,
    title: 'Chương 2: Sinh lý máu'
  },
  {
    id: SL_CH3_ID,
    courseId: SINHLY_COURSE_ID,
    lessonNumber: 3,
    title: 'Chương 3: Sinh lý hệ tuần hoàn'
  },
  {
    id: SL_CH4_ID,
    courseId: SINHLY_COURSE_ID,
    lessonNumber: 4,
    title: 'Chương 4: Sinh lý hệ tiêu hóa'
  },
  {
    id: SL_CH5_ID,
    courseId: SINHLY_COURSE_ID,
    lessonNumber: 5,
    title: 'Chương 5: Sinh lý hệ tiết niệu'
  },
  {
    id: SL_CH6_ID,
    courseId: SINHLY_COURSE_ID,
    lessonNumber: 6,
    title: 'Chương 6: Sinh lý hệ sinh sản'
  }
];

const RAW_QUESTIONS = [
  ...SL_CH1_QUESTIONS,
  ...SL_CH2_QUESTIONS,
  ...SL_CH3_QUESTIONS,
  ...SL_CH4_QUESTIONS,
  ...SL_CH5_QUESTIONS,
  ...SL_CH6_QUESTIONS
];

export const SINHLY_QUESTIONS = RAW_QUESTIONS.map((q) => ({
  ...q,
  imageUrl: null,
  explanation: q.explanation || 'Đáp án đúng được tổng hợp theo tài liệu ôn tập môn Sinh lý.'
}));

export const SINHLY_COURSE = {
  id: SINHLY_COURSE_ID,
  code: 'SINHLY',
  title: 'Sinh lý học',
  description: 'Bộ đề trắc nghiệm 150 câu môn Sinh lý gồm 6 chương: Tế bào, Máu, Tuần hoàn, Tiêu hóa, Tiết niệu và Sinh sản.',
  lessonsCount: SINHLY_LESSONS.length,
  questionsCount: SINHLY_QUESTIONS.length
};
