import { useState } from 'react'
import { EXERCISE_COUNT, LESSON_TREE, TOTAL_QUESTIONS, letterFor, optionLabel } from '../lib/data.js'
import { BackLink, Container, SectionTitle, cx } from '../components/ui.jsx'
import LessonIcon from '../components/LessonIcon.jsx'
import { ExerciseStar, FormulaLink, QuestionFigure } from '../components/Question.jsx'

// Đồng bộ với MODES ở scripts/build_downloads.mjs (sinh file lúc build vào public/downloads/).
const MODES = [
  { id: 'none', suffix: '', tab: 'Không đáp án', sub: 'không đáp án' },
  { id: 'answers', suffix: '-dap-an', tab: 'Có đáp án', sub: 'có đáp án' },
  { id: 'explain', suffix: '-giai-thich', tab: 'Có giải thích', sub: 'có đáp án và giải thích' },
]
const fileUrl = (mode, ext) => `${import.meta.env.BASE_URL}downloads/vlls-cau-hoi${mode.suffix}.${ext}`

/** Đánh số câu liên tục 1…N theo thứ tự bài, giống file tải về. */
function numberedTree() {
  let n = 0
  return LESSON_TREE.map(({ part, lessons }) => ({
    part,
    lessons: lessons.map((lesson) => ({ lesson, questions: lesson.questions.map((q) => ({ q, num: ++n })) })),
  }))
}
const TREE = numberedTree()

function DownloadButton({ href, label, sub }) {
  return (
    <a
      href={href}
      download
      className="flex flex-1 items-center gap-2.5 rounded-[13px] border border-border bg-surface px-3.5 py-2.5 font-semibold text-text no-underline transition-[border-color,background] duration-150 hover:border-primary hover:bg-primary-soft"
    >
      <LessonIcon icon="svg:tai-ve" className="text-[1.1rem]" />
      <span className="min-w-0">
        <span className="block text-[0.95rem]">{label}</span>
        <span className="block text-[0.74rem] font-normal text-text-muted">{sub}</span>
      </span>
    </a>
  )
}

function QuestionBlock({ q, num, showAnswers, showExplain }) {
  return (
    <div className="border-b border-border py-3.5 last:border-b-0">
      <p className="m-0 mb-2 leading-snug">
        <strong>Câu {num}.</strong> {q.text}
        <ExerciseStar question={q} />
      </p>
      <QuestionFigure question={q} className="max-w-[560px]" />
      <ol className="m-0 list-none space-y-1 p-0 pl-3 tabular-nums">
        {q.options.map((o, i) => {
          const ok = showAnswers && i === q.correctIndex
          return (
            <li key={i} className={cx('leading-snug', ok && 'font-bold text-success')}>
              <span className={cx('font-semibold', ok ? 'text-success' : 'text-text-muted')}>{letterFor(i)}.</span> {optionLabel(o)}
              {ok && ' ✓'}
            </li>
          )
        })}
      </ol>
      {showExplain && (q.explain || q.tip) && (
        <div className="mt-2.5 ml-3 rounded-[10px] border-l-[3px] border-success bg-success-soft px-3 py-2 text-[0.88rem] leading-snug">
          {q.explain && <p className="m-0 whitespace-pre-line tabular-nums">{q.explain}</p>}
          {q.tip && (
            <p className="m-0 mt-1 text-warning">
              <strong>Mẹo nhớ:</strong> {q.tip}
            </p>
          )}
          <FormulaLink question={q} className="mt-2" />
        </div>
      )}
    </div>
  )
}

/** Toàn bộ câu hỏi trên một trang + tải bản PDF / Word để học offline, in ra giấy. */
export default function AllQuestions() {
  const [modeId, setModeId] = useState('none')
  const mode = MODES.find((m) => m.id === modeId)
  const showAnswers = modeId !== 'none'
  const showExplain = modeId === 'explain'
  const lessonCount = TREE.reduce((s, p) => s + p.lessons.length, 0)

  return (
    <Container>
      <BackLink to="/">← Trang chủ</BackLink>
      <h1 className="m-0 mb-1 text-[1.5rem] font-extrabold tracking-[-0.02em]">Toàn bộ câu hỏi</h1>
      <p className="m-0 text-[0.92rem] text-text-muted">
        {TOTAL_QUESTIONS} câu · {lessonCount} bài/đề — xem trên một trang hoặc tải về để học offline, in ra giấy. Câu có dấu{' '}
        <span className="font-bold text-warning">★</span> là câu bài tập tính toán ({EXERCISE_COUNT} câu).
      </p>

      <div className="mt-4 rounded-card border border-border bg-surface p-4 shadow-soft">
        <div className="mb-3 flex w-full rounded-[12px] border border-border bg-surface-2 p-1" role="tablist">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={modeId === m.id}
              onClick={() => setModeId(m.id)}
              className={cx(
                'flex-1 cursor-pointer whitespace-nowrap rounded-[9px] border-0 px-2.5 py-1.5 text-[0.84rem] font-semibold transition-colors duration-150',
                modeId === m.id ? 'bg-primary text-white shadow-soft-sm' : 'bg-transparent text-text-muted hover:text-text'
              )}
            >
              {m.tab}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-2 min-[520px]:flex-row">
          <DownloadButton href={fileUrl(mode, 'pdf')} label="Tải PDF" sub={mode.sub} />
          <DownloadButton href={fileUrl(mode, 'docx')} label="Tải Word (.docx)" sub={mode.sub} />
        </div>
      </div>

      {TREE.map(({ part, lessons }, pi) => (
        <div key={part.id}>
          <SectionTitle className="!mt-7">
            <LessonIcon icon={part.icon} className="mr-1" />
            Phần {pi + 1} · {part.title}
          </SectionTitle>
          {lessons.map(({ lesson: l, questions }) => (
            <section key={l.id} className="mb-4 rounded-card border border-border bg-surface px-4 py-2 shadow-soft-sm">
              <h3 className="m-0 flex items-center gap-2 border-b border-border py-2.5 text-[1rem] font-bold">
                <LessonIcon icon={l.icon} />
                <span>
                  {l.part === 'bai-tap' ? (
                    l.title
                  ) : (
                    <>
                      <span className="text-text-muted">{l.label} · </span>
                      {l.title}
                    </>
                  )}
                </span>
              </h3>
              {questions.map(({ q, num }) => (
                <QuestionBlock key={q.id} q={q} num={num} showAnswers={showAnswers} showExplain={showExplain} />
              ))}
            </section>
          ))}
        </div>
      ))}
    </Container>
  )
}
