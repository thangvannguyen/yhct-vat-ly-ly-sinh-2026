import rawData from '../../data/questions.json'

// ---- source data -----------------------------------------------------------
// data/questions.json được sinh bởi data/build_questions.py: 6 bài lý thuyết
// (file Word) + 4 đề bài tập "Kiểm tra định kỳ" (ảnh chụp đề, đáp án do script tính).
export const PARTS = rawData.parts || []
export const LESSONS = rawData.lessons || []
/** Bài có câu hỏi — mọi bài đều có, giữ tên cũ cho dễ đọc ở các trang câu hỏi. */
export const CHAPTERS = LESSONS.filter((l) => l.questions.length > 0)

/** id -> { question, chapterId, chapterShort, chapterName, index } */
export const QUESTION_INDEX = {}
/** chapterId -> [questionId] theo thứ tự tài liệu */
export const CHAPTER_QUESTIONS = {}
/** mọi id câu hỏi theo thứ tự tài liệu */
export const ALL_IDS = []

LESSONS.forEach((ch) => {
  CHAPTER_QUESTIONS[ch.id] = []
  ch.questions.forEach((q, index) => {
    // Dữ liệu lưu đáp án là nguyên văn phương án trong `correct`; UI dùng chỉ số.
    const idx = q.correct == null ? -1 : q.options.indexOf(q.correct)
    q.correctIndex = idx === -1 ? null : idx
    QUESTION_INDEX[q.id] = {
      question: q,
      chapterId: ch.id,
      chapterShort: ch.short,
      chapterName: ch.name,
      index,
    }
    CHAPTER_QUESTIONS[ch.id].push(q.id)
    ALL_IDS.push(q.id)
  })
})

export const TOTAL_QUESTIONS = ALL_IDS.length
export const EXERCISE_COUNT = ALL_IDS.filter((id) => QUESTION_INDEX[id].question.exercise).length

/** Câu của một bài (hoặc 'all'), giữ thứ tự tài liệu. */
export function chapterIds(chapterId) {
  return chapterId === 'all' ? ALL_IDS : CHAPTER_QUESTIONS[chapterId] || []
}

// ---- helpers ----------------------------------------------------------------
export function chapterById(id) {
  return LESSONS.find((c) => c.id === id)
}

/** Tên rút gọn — dùng ở tab, chip, nhãn câu hỏi. */
export function chapterShortOf(id) {
  const ch = chapterById(id)
  return ch ? ch.short || ch.title : ''
}

/** "Bài 1 · Năng lượng sinh học" hoặc "Đề 261". */
export function chapterNameOf(id) {
  return (chapterById(id) || {}).name || ''
}

export function chapterIcon(id) {
  return (chapterById(id) || {}).icon || 'svg:nguyen-tu'
}

export function partOf(id) {
  return (chapterById(id) || {}).part
}

/** [{ part, lessons }] theo đúng thứ tự trong lessons.meta.json. */
export const LESSON_TREE = PARTS.map((part) => ({
  part,
  lessons: LESSONS.filter((l) => l.part === part.id),
})).filter((p) => p.lessons.length)

export const THEORY_IDS = LESSONS.filter((l) => l.part === 'ly-thuyet').map((l) => l.id)
export const EXERCISE_LESSON_IDS = LESSONS.filter((l) => l.part === 'bai-tap').map((l) => l.id)

export function isGraded(q) {
  return q.correctIndex !== null && q.correctIndex !== undefined
}

/** Chỉ câu có đáp án mới được đưa vào bài kiểm tra có chấm điểm. */
export function getEligibleIds(ids) {
  const out = []
  ids.forEach((cid) => {
    chapterIds(cid).forEach((id) => {
      if (isGraded(QUESTION_INDEX[id].question)) out.push(id)
    })
  })
  return out
}

/** Câu bài tập thuộc một dạng công thức — dùng ở trang Công thức. */
export function questionsOfDang(num) {
  return ALL_IDS.filter((id) => QUESTION_INDEX[id].question.dang?.num === num)
}

export function letterFor(i) {
  return String.fromCharCode(65 + i)
}

// Phương án mang sẵn tiền tố "A. ", "B. " của tài liệu; UI tự đánh chữ cái theo
// vị trí hiển thị (thay đổi khi trộn) nên bỏ tiền tố gốc.
export function optionLabel(opt) {
  return String(opt).replace(/^[A-Za-z]\.\s*/, '')
}

export function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Hình trong public/ ("images/x.png") hoặc URL đầy đủ. */
export function imageSrc(image) {
  if (!image) return null
  if (/^https?:\/\//i.test(image)) return image
  return import.meta.env.BASE_URL + image.replace(/^\.?\/?/, '')
}

/** Bỏ dấu tiếng Việt để tìm kiếm không cần gõ dấu. */
export function fold(s) {
  return String(s)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
}
