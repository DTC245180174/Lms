export function buildTlddQuestions(lessonId, rows) {
  return rows.map(([num, content, a, b, c, d, ans]) => ({
    id: `q-tldd-${num}`,
    lessonId,
    type: 'SINGLE_CHOICE',
    content,
    imageUrl: null,
    explanation: 'Đáp án đúng được đối chiếu theo bộ câu hỏi ôn tập môn Tâm lý và đạo đức y học.',
    options: [
      { id: `opt-tldd-${num}-a`, key: 'A', text: a, isCorrect: ans === 'A' },
      { id: `opt-tldd-${num}-b`, key: 'B', text: b, isCorrect: ans === 'B' },
      { id: `opt-tldd-${num}-c`, key: 'C', text: c, isCorrect: ans === 'C' },
      { id: `opt-tldd-${num}-d`, key: 'D', text: d, isCorrect: ans === 'D' }
    ]
  }));
}
