import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { QUESTION_INDEX, chapterIcon, chapterIds, fold, optionLabel } from '../lib/data.js'
import { cx } from './ui.jsx'
import LessonIcon from './LessonIcon.jsx'
import { ExerciseStar } from './Question.jsx'

const MAX_DROPDOWN_RESULTS = 30

// Tìm không cần gõ dấu: "doppler", "dong chay tang", "song T"…
function searchIds(ids, query, limit = Infinity) {
  const q = fold(query.trim())
  if (q.length < 2) return []
  const out = []
  for (const id of ids) {
    const { question, chapterId, chapterName } = QUESTION_INDEX[id]
    const textMatch = fold(question.text).includes(q)
    const optMatch = !textMatch && question.options.some((o) => fold(optionLabel(o)).includes(q))
    if (textMatch || optMatch) {
      out.push({ id, chapterId, chapterName, question, matchedIn: textMatch ? 'question' : 'answer' })
      if (out.length >= limit) break
    }
  }
  return out
}

/**
 * Ô tìm kiếm ở trang ôn câu hỏi — khớp đề bài và phương án, không phân biệt dấu.
 *
 * Phạm vi "Bài này": lọc thẳng danh sách câu bên dưới (qua `onScopeFilterChange`).
 * Phạm vi "Tất cả": hiện danh sách kết quả mọi bài; chọn một câu để nhảy tới.
 */
export default function StudySearch({ chapterId, onScopeFilterChange }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [scope, setScope] = useState(chapterId === 'all' ? 'all' : 'chapter')
  const [open, setOpen] = useState(false)

  const isChapterScope = scope === 'chapter' && chapterId !== 'all'

  const chapterResults = useMemo(
    () => (isChapterScope ? searchIds(chapterIds(chapterId), query) : []),
    [isChapterScope, chapterId, query]
  )
  const allResults = useMemo(
    () => (!isChapterScope ? searchIds(chapterIds('all'), query, MAX_DROPDOWN_RESULTS) : []),
    [isChapterScope, query]
  )

  useEffect(() => {
    if (!onScopeFilterChange) return
    if (isChapterScope && query.trim().length >= 2) onScopeFilterChange(chapterResults.map((r) => r.id))
    else onScopeFilterChange(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isChapterScope, chapterResults, query])

  const showDropdown = !isChapterScope && open && query.trim().length >= 2

  function goTo(result) {
    const idx = Math.max(chapterIds(result.chapterId).indexOf(result.id), 0)
    setQuery('')
    setOpen(false)
    navigate(`/study/${result.chapterId}/${idx}`)
  }

  return (
    <div className="relative mb-3.5">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            placeholder="Tìm câu hỏi hoặc đáp án (không cần dấu)…"
            className="w-full rounded-[11px] border border-border bg-surface px-3.5 py-2.5 text-[0.88rem] text-text placeholder:text-text-muted focus:border-primary focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-text-muted hover:text-text"
              aria-label="Xóa tìm kiếm"
            >
              ✕
            </button>
          )}
        </div>
        {chapterId !== 'all' && query.trim().length >= 2 && (
          <div className="flex flex-shrink-0 rounded-[11px] border border-border bg-surface p-0.5 text-[0.76rem] font-semibold">
            {[
              ['chapter', 'Bài này'],
              ['all', 'Tất cả'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setScope(id)}
                className={cx(
                  'rounded-[8px] px-2.5 py-2 cursor-pointer whitespace-nowrap',
                  scope === id ? 'bg-primary text-white' : 'text-text-muted'
                )}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {showDropdown && (
        <div className="absolute z-20 mt-1.5 max-h-[420px] w-full overflow-y-auto rounded-[13px] border border-border bg-surface shadow-soft">
          {allResults.length === 0 ? (
            <div className="px-4 py-3.5 text-[0.85rem] text-text-muted">Không tìm thấy câu hỏi nào phù hợp.</div>
          ) : (
            allResults.map((r) => (
              <button
                key={r.id}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => goTo(r)}
                className="block w-full cursor-pointer border-b border-border px-4 py-3 text-left last:border-b-0 hover:bg-primary-soft"
              >
                <div className="mb-1 flex items-center gap-1.5 text-[0.7rem] font-bold uppercase text-primary">
                  <LessonIcon icon={chapterIcon(r.chapterId)} />
                  {r.chapterName}
                  {r.matchedIn === 'answer' && (
                    <span className="rounded-full bg-warning-soft px-1.5 py-0.5 text-[0.65rem] font-bold normal-case text-warning">
                      khớp đáp án
                    </span>
                  )}
                </div>
                <div className="line-clamp-2 text-[0.86rem] leading-snug text-text">
                  {r.question.text}
                  <ExerciseStar question={r.question} />
                </div>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  )
}
