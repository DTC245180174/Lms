import {
  BUILT_IN_PACKS,
  COURSES as initialCourses,
  LESSONS as initialLessons,
  MOCK_QUESTIONS as initialQuestions
} from '../mockData';

// Keys for LocalStorage
export const STORAGE_KEYS = {
  COURSES: 'lms_courses_v2',
  LESSONS: 'lms_lessons_v2',
  QUESTIONS: 'lms_questions_v2',
  HISTORY: 'lms_history_v2',
  SEEDED_PACKS: 'lms_seeded_packs_v2'
};

// Clear legacy v1 mock cache if present in user's browser
try {
  localStorage.removeItem('lms_courses_v1');
  localStorage.removeItem('lms_lessons_v1');
  localStorage.removeItem('lms_questions_v1');
  localStorage.removeItem('lms_history_v1');
} catch (e) {}

// Merge newly bundled built-in course packs once for returning users without overwriting existing user data
function ensureBuiltInPacksSeeded() {
  try {
    const rawPacks = localStorage.getItem(STORAGE_KEYS.SEEDED_PACKS);
    const parsedPacks = rawPacks ? JSON.parse(rawPacks) : [];
    const seededPacks = Array.isArray(parsedPacks) ? parsedPacks : [];

    const pendingPacks = BUILT_IN_PACKS.filter(pack => !seededPacks.includes(pack.packId));
    if (pendingPacks.length === 0) {
      return;
    }

    const readList = (key) => {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : null;
      } catch (e) {
        return null;
      }
    };

    const mergeById = (existing, incoming) => {
      const base = Array.isArray(existing) ? existing : [];
      const existingIds = new Set(base.map(item => item.id));
      const missing = (incoming || []).filter(item => !existingIds.has(item.id));
      return [...base, ...missing];
    };

    let courses = readList(STORAGE_KEYS.COURSES);
    let lessons = readList(STORAGE_KEYS.LESSONS);
    let questions = readList(STORAGE_KEYS.QUESTIONS);

    for (const pack of pendingPacks) {
      courses = mergeById(courses, pack.courses);
      lessons = mergeById(lessons, pack.lessons);
      questions = mergeById(questions, pack.questions);
    }

    localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
    localStorage.setItem(STORAGE_KEYS.LESSONS, JSON.stringify(lessons));
    localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
    localStorage.setItem(
      STORAGE_KEYS.SEEDED_PACKS,
      JSON.stringify([...seededPacks, ...pendingPacks.map(p => p.packId)])
    );
  } catch (e) {}
}

// Initialize State from LocalStorage or built-in data
export function getInitialCourses() {
  ensureBuiltInPacksSeeded();
  const saved = localStorage.getItem(STORAGE_KEYS.COURSES);
  if (saved) {
    try { return JSON.parse(saved); } catch (e) {}
  }
  return initialCourses || [];
}

export function getInitialLessons() {
  ensureBuiltInPacksSeeded();
  const saved = localStorage.getItem(STORAGE_KEYS.LESSONS);
  if (saved) {
    try { return JSON.parse(saved); } catch (e) {}
  }
  return initialLessons || [];
}

export function getInitialQuestions() {
  ensureBuiltInPacksSeeded();
  const saved = localStorage.getItem(STORAGE_KEYS.QUESTIONS);
  if (saved) {
    try { return JSON.parse(saved); } catch (e) {}
  }
  return initialQuestions || [];
}

export function getInitialHistory() {
  const saved = localStorage.getItem(STORAGE_KEYS.HISTORY);
  if (saved) {
    try { return JSON.parse(saved); } catch (e) {}
  }
  return [];
}

export function getCourseHistory(courseId) {
  const allHistory = getInitialHistory();
  if (!courseId) return allHistory;
  return allHistory.filter(item => item.courseId === courseId);
}

export function calculateCourseStats(courseId, historyList = null) {
  const allHistory = historyList || getInitialHistory();
  const filtered = courseId ? allHistory.filter(item => item.courseId === courseId) : allHistory;
  const count = filtered.length;

  if (count === 0) {
    return {
      attempts: 0,
      avgScore: '0.0',
      maxScore: '0.0',
      totalQuestions: 0,
      totalCorrect: 0,
      accuracy: 0
    };
  }

  const sumScore = filtered.reduce((acc, cur) => acc + (parseFloat(cur.score10) || 0), 0);
  const maxScore = Math.max(...filtered.map(cur => parseFloat(cur.score10) || 0));
  const totalQuestions = filtered.reduce((acc, cur) => acc + (parseInt(cur.totalQuestions, 10) || 0), 0);
  const totalCorrect = filtered.reduce((acc, cur) => acc + (parseInt(cur.correctCount, 10) || 0), 0);
  const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  return {
    attempts: count,
    avgScore: (sumScore / count).toFixed(1),
    maxScore: maxScore.toFixed(1),
    totalQuestions,
    totalCorrect,
    accuracy
  };
}

export function saveCoursesToStorage(courses) {
  localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
}

export function saveLessonsToStorage(lessons) {
  localStorage.setItem(STORAGE_KEYS.LESSONS, JSON.stringify(lessons));
}

export function saveQuestionsToStorage(questions) {
  localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
}

export function saveHistoryToStorage(history) {
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
}

export function addHistoryItem(item) {
  const current = getInitialHistory();
  const updated = [item, ...current];
  saveHistoryToStorage(updated);
  return updated;
}

export function clearCourseHistoryFromStorage(courseId) {
  const current = getInitialHistory();
  const updated = current.filter(item => item.courseId !== courseId);
  saveHistoryToStorage(updated);
  return updated;
}

export function clearHistoryFromStorage() {
  localStorage.removeItem(STORAGE_KEYS.HISTORY);
  return [];
}

export function clearAllStorageData() {
  localStorage.removeItem(STORAGE_KEYS.COURSES);
  localStorage.removeItem(STORAGE_KEYS.LESSONS);
  localStorage.removeItem(STORAGE_KEYS.QUESTIONS);
  localStorage.removeItem(STORAGE_KEYS.HISTORY);
  localStorage.removeItem(STORAGE_KEYS.SEEDED_PACKS);
}
