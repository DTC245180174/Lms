import { GPH_L1_ID, GPH_PART_1 } from './part1.js';
import { GPH_L2_ID, GPH_PART_2 } from './part2.js';
import { GPH_L3_ID, GPH_PART_3 } from './part3.js';
import { GPH_L4_ID, GPH_PART_4 } from './part4.js';
import { GPH_L5_ID, GPH_PART_5 } from './part5.js';
import { GPH_L6_ID, GPH_PART_6 } from './part6.js';

export const GPH_PACK_ID = 'giaiphau-230-v1';
export const GPH_COURSE_ID = 'c-gph-01';

export const GPH_LESSONS = [
  {
    id: GPH_L1_ID,
    courseId: GPH_COURSE_ID,
    lessonNumber: 1,
    title: 'Phần 1 (Câu 1 – 36): Hệ tiêu hóa'
  },
  {
    id: GPH_L2_ID,
    courseId: GPH_COURSE_ID,
    lessonNumber: 2,
    title: 'Phần 2 (Câu 37 – 72): Hệ nội tiết, Sinh dục & Giác quan'
  },
  {
    id: GPH_L3_ID,
    courseId: GPH_COURSE_ID,
    lessonNumber: 3,
    title: 'Phần 3 (Câu 73 – 96): Hệ hô hấp'
  },
  {
    id: GPH_L4_ID,
    courseId: GPH_COURSE_ID,
    lessonNumber: 4,
    title: 'Phần 4 (Câu 97 – 155): Hệ thần kinh'
  },
  {
    id: GPH_L5_ID,
    courseId: GPH_COURSE_ID,
    lessonNumber: 5,
    title: 'Phần 5 (Câu 156 – 190): Hệ tuần hoàn'
  },
  {
    id: GPH_L6_ID,
    courseId: GPH_COURSE_ID,
    lessonNumber: 6,
    title: 'Phần 6 (Câu 191 – 230): Hệ tiết niệu & Hệ sinh dục'
  }
];

export const GPH_QUESTIONS = [
  ...GPH_PART_1,
  ...GPH_PART_2,
  ...GPH_PART_3,
  ...GPH_PART_4,
  ...GPH_PART_5,
  ...GPH_PART_6
];

export const GPH_COURSE = {
  id: GPH_COURSE_ID,
  code: 'GPH',
  title: 'Giải phẫu học',
  description: 'Bộ 230 câu hỏi trắc nghiệm thi kết thúc học phần môn Giải phẫu học gồm 6 phần theo hệ cơ quan.',
  lessonsCount: GPH_LESSONS.length,
  questionsCount: GPH_QUESTIONS.length
};
