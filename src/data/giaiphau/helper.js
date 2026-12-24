export function buildGphQuestions(lessonId, rows) {
  return rows.map(([num, content, a, b, c, d, ans]) => ({
    id: `q-gph-${num}`,
    lessonId,
    type: 'SINGLE_CHOICE',
    content,
    imageUrl: null,
    explanation: 'Đáp án đúng được đối chiếu theo bộ 230 câu hỏi trắc nghiệm môn Giải phẫu học.',
    options: [
      { id: `opt-gph-${num}-a`, key: 'A', text: a, isCorrect: ans === 'A' },
      { id: `opt-gph-${num}-b`, key: 'B', text: b, isCorrect: ans === 'B' },
      { id: `opt-gph-${num}-c`, key: 'C', text: c, isCorrect: ans === 'C' },
      { id: `opt-gph-${num}-d`, key: 'D', text: d, isCorrect: ans === 'D' }
    ]
  }));
}
