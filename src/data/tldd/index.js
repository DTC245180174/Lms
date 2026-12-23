import { TLDD_L1_ID, TLDD_PART_1 } from './part1.js';
import { TLDD_L2_ID, TLDD_PART_2 } from './part2.js';
import { TLDD_L3_ID, TLDD_PART_3 } from './part3.js';
import { TLDD_L4_ID, TLDD_PART_4 } from './part4.js';
import { TLDD_L5_ID, TLDD_PART_5 } from './part5.js';
import { TLDD_L6_ID, TLDD_PART_6 } from './part6.js';

export const TLDD_PACK_ID = 'tldd-300-v1';
export const TLDD_COURSE_ID = 'c-tldd-01';

export const TLDD_LESSONS = [
  {
    id: TLDD_L1_ID,
    courseId: TLDD_COURSE_ID,
    lessonNumber: 1,
    title: 'Phần 1 (Câu 1 – 50): Lịch sử y học, Tâm lý học & Y đức cơ bản'
  },
  {
    id: TLDD_L2_ID,
    courseId: TLDD_COURSE_ID,
    lessonNumber: 2,
    title: 'Phần 2 (Câu 51 – 100): Tâm lý lứa tuổi & Kỹ năng giao tiếp y khoa'
  },
  {
    id: TLDD_L3_ID,
    courseId: TLDD_COURSE_ID,
    lessonNumber: 3,
    title: 'Phần 3 (Câu 101 – 150): Tâm lý người bệnh theo chuyên khoa'
  },
  {
    id: TLDD_L4_ID,
    courseId: TLDD_COURSE_ID,
    lessonNumber: 4,
    title: 'Phần 4 (Câu 151 – 200): Stress, Bệnh y sinh & Tâm lý trị liệu'
  },
  {
    id: TLDD_L5_ID,
    courseId: TLDD_COURSE_ID,
    lessonNumber: 5,
    title: 'Phần 5 (Câu 201 – 250): Nguyên tắc Y đức & Đạo đức nghiên cứu'
  },
  {
    id: TLDD_L6_ID,
    courseId: TLDD_COURSE_ID,
    lessonNumber: 6,
    title: 'Phần 6 (Câu 251 – 300): Thực hành lâm sàng, Liên ngành & Cộng đồng'
  }
];

export const TLDD_QUESTIONS = [
  ...TLDD_PART_1,
  ...TLDD_PART_2,
  ...TLDD_PART_3,
  ...TLDD_PART_4,
  ...TLDD_PART_5,
  ...TLDD_PART_6
];

export const TLDD_COURSE = {
  id: TLDD_COURSE_ID,
  code: 'TLDD',
  title: 'Tâm lý và đạo đức y học',
  description: 'Bộ đề trắc nghiệm 300 câu ôn tập môn Tâm lý và đạo đức y học gồm 6 phần.',
  lessonsCount: TLDD_LESSONS.length,
  questionsCount: TLDD_QUESTIONS.length
};
