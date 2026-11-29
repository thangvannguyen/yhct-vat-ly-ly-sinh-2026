import { QUESTION_INDEX, getEligibleIds, shuffle } from './data.js'

/**
 * Tạo một bài thi thử. Phương án của mỗi câu luôn được trộn; thứ tự câu được
 * trộn trừ khi `keepOrder`.
 *
 * timeLimit: số giây, hoặc null nếu không tính giờ.
 */
export function buildQuiz({ ids, scope, timeLimit = null, keepOrder = false }) {
  const order = keepOrder ? ids : shuffle(ids)
  const items = order.map((qid) => {
    const q = QUESTION_INDEX[qid].question
    const perm = shuffle(q.options.map((_, i) => i))
    return {
      qid,
      displayOptions: perm.map((origI) => q.options[origI]),
      correctDisplayIndex: perm.indexOf(q.correctIndex),
      picked: null,
    }
  })
  return { scope, items, currentIndex: 0, result: null, timeLimit, startedAt: Date.now() }
}

/** Bài thi tự chọn: lấy ngẫu nhiên `count` câu từ các bài đã chọn. */
export function buildCustomQuiz({ lessonIds, count, perQuestion, scope }) {
  const picked = shuffle(getEligibleIds(lessonIds)).slice(0, count)
  return buildQuiz({ ids: picked, scope, timeLimit: perQuestion ? Math.round(picked.length * perQuestion) : null })
}

export function formatClock(sec) {
  const s = Math.max(0, Math.round(sec))
  const m = Math.floor(s / 60)
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

export function formatDuration(sec) {
  const s = Math.max(0, Math.round(sec))
  const m = Math.floor(s / 60)
  return m ? `${m} phút ${s % 60} giây` : `${s} giây`
}
