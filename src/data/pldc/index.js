import { LESSON_1_ID, PLDC_PART_1 } from './part1.js';
import { LESSON_2_ID, PLDC_PART_2 } from './part2.js';
import { LESSON_3_ID, PLDC_PART_3 } from './part3.js';
import { LESSON_4_ID, PLDC_PART_4 } from './part4.js';

export const PLDC_PACK_ID = 'pldc-ontap-100-v1';
export const PLDC_COURSE_ID = 'c-pldc-01';

export const PLDC_LESSONS = [
  {
    id: LESSON_1_ID,
    courseId: PLDC_COURSE_ID,
    lessonNumber: 1,
    title: 'Ôn tập Phần 1 (Câu 1 – 25): Nhà nước, Hình thức & Quy phạm pháp luật'
  },
  {
    id: LESSON_2_ID,
    courseId: PLDC_COURSE_ID,
    lessonNumber: 2,
    title: 'Ôn tập Phần 2 (Câu 26 – 50): Chủ thể, Bộ máy Nhà nước & Nguồn gốc Nhà nước'
  },
  {
    id: LESSON_3_ID,
    courseId: PLDC_COURSE_ID,
    lessonNumber: 3,
    title: 'Ôn tập Phần 3 (Câu 51 – 75): Hệ thống pháp luật & Thực hiện pháp luật'
  },
  {
    id: LESSON_4_ID,
    courseId: PLDC_COURSE_ID,
    lessonNumber: 4,
    title: 'Ôn tập Phần 4 (Câu 76 – 100): Ngành luật, Hiệu lực & Trách nhiệm pháp lý'
  }
];

const RAW_QUESTIONS = [
  ...PLDC_PART_1,
  ...PLDC_PART_2,
  ...PLDC_PART_3,
  ...PLDC_PART_4
];

export const PLDC_QUESTIONS = RAW_QUESTIONS.map((q) => ({
  ...q,
  imageUrl: null,
  explanation: q.explanation || 'Đáp án đúng đã được đối chiếu theo giáo trình Pháp luật đại cương và pháp luật hiện hành.'
}));

export const PLDC_COURSE = {
  id: PLDC_COURSE_ID,
  code: 'PLDC',
  title: 'Pháp luật đại cương',
  description: 'Bộ đề ôn tập trắc nghiệm 100 câu môn Pháp luật đại cương (đã rà soát và hiệu đính các câu sai đáp án).',
  lessonsCount: PLDC_LESSONS.length,
  questionsCount: PLDC_QUESTIONS.length
};
