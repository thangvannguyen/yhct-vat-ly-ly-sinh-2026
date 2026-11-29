// Lưu tiến độ vào localStorage.
//
// Tiền tố khoá phải là `vlls_` (KHÔNG dùng `vskst_`/`shdt_`/`hs_` của các web môn
// khác): các site cùng chạy trên origin thangvannguyen.github.io nên dùng chung
// localStorage — trùng khoá là tiến trình của các môn đè lên nhau.
export const PROGRESS_KEY = 'vlls_progress_v1'
export const HISTORY_KEY = 'vlls_quiz_history_v1'
export const THEME_KEY = 'vlls_theme_v1'
export const MODE_KEY = 'vlls_view_mode_v1'
export const EXPLAIN_KEY = 'vlls_auto_explain_v1'

function readJSON(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* bộ nhớ bị chặn (tab ẩn danh) — bỏ qua */
  }
}

// ---- progress: qid -> { correct, wrong, lastResult } -----------------------
export function getProgress() {
  return readJSON(PROGRESS_KEY, {})
}

export function recordAnswer(qid, isCorrect) {
  const p = getProgress()
  const entry = p[qid] || { correct: 0, wrong: 0 }
  if (isCorrect) entry.correct++
  else entry.wrong++
  entry.lastResult = isCorrect ? 'correct' : 'wrong'
  p[qid] = entry
  write(PROGRESS_KEY, JSON.stringify(p))
  return p
}

// ---- lịch sử kiểm tra (mới nhất trước, tối đa 30 lần) ------------------------
export function getHistory() {
  return readJSON(HISTORY_KEY, [])
}

export function pushHistory(entry) {
  let h = getHistory()
  h.unshift(entry)
  if (h.length > 30) h = h.slice(0, 30)
  write(HISTORY_KEY, JSON.stringify(h))
}

// ---- giao diện sáng / tối ----------------------------------------------------
export function getStoredTheme() {
  try {
    return localStorage.getItem(THEME_KEY)
  } catch {
    return null
  }
}
export function setStoredTheme(theme) {
  write(THEME_KEY, theme)
}

// ---- chế độ hiển thị: 'full' (cả đề trên một trang, mặc định) | 'simple' (từng câu) ----
export function getStoredMode() {
  try {
    return localStorage.getItem(MODE_KEY) || 'full'
  } catch {
    return 'full'
  }
}
export function setStoredMode(mode) {
  write(MODE_KEY, mode)
}

// ---- tự hiện giải thích sau khi trả lời (mặc định: bật) ----------------------
export function getStoredAutoExplain() {
  try {
    const v = localStorage.getItem(EXPLAIN_KEY)
    return v === null ? true : v === '1'
  } catch {
    return true
  }
}
export function setStoredAutoExplain(on) {
  write(EXPLAIN_KEY, on ? '1' : '0')
}
