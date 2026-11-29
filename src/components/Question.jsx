import { Link } from 'react-router-dom'
import { imageSrc, letterFor, optionLabel } from '../lib/data.js'
import { cx } from './ui.jsx'
import LessonIcon from './LessonIcon.jsx'

export function ChapterTag({ children, className }) {
  return (
    <div className={cx('text-[0.76rem] font-bold uppercase tracking-[0.02em] text-primary mb-2.5', className)}>
      {children}
    </div>
  )
}

/**
 * Dấu ★ sau câu bài tập (tính toán, cần công thức). Không hiện gì với câu lý thuyết.
 */
export function ExerciseStar({ question }) {
  if (!question.exercise) return null
  return (
    <span className="ml-1 font-sans text-warning" title="Câu bài tập — cần tính toán theo công thức">
      ★
    </span>
  )
}

/** Hình đi kèm đề bài (ví dụ 4 hình phẫu thuật cận thị). Bấm để mở cỡ thật. */
export function QuestionFigure({ question, className }) {
  const fig = question.figure
  if (!fig) return null
  const src = imageSrc(fig.src)
  return (
    <a href={src} target="_blank" rel="noreferrer" className={cx('mb-4 block', className)} title="Bấm để xem hình lớn">
      <img
        src={src}
        alt={fig.alt}
        className="w-full rounded-[12px] border border-border bg-white p-1.5"
        loading="lazy"
      />
    </a>
  )
}

/**
 * Một phương án ở chế độ "Đơn giản" (thẻ). `state`: 'idle' | 'selected' | 'correct' | 'incorrect'.
 */
export function SimpleOption({ index, option, state = 'idle', disabled, onClick }) {
  const box = {
    idle: 'border-border bg-surface hover:border-primary hover:bg-primary-soft',
    selected: 'border-primary bg-primary-soft',
    correct: 'border-success bg-success-soft',
    incorrect: 'border-danger bg-danger-soft',
  }[state]
  const letter = {
    idle: 'border-border bg-bg text-text-muted',
    selected: 'border-primary bg-surface text-primary',
    correct: 'border-success bg-success text-white',
    incorrect: 'border-danger bg-danger text-white',
  }[state]
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cx(
        'flex items-start gap-3 text-left w-full px-[15px] py-[13px] rounded-[13px] border-[1.5px] text-[0.95rem] leading-normal text-text tabular-nums transition-[border-color,background] duration-100 cursor-pointer disabled:cursor-default',
        box
      )}
    >
      <span
        className={cx(
          'flex-shrink-0 w-[26px] h-[26px] mt-[1px] rounded-full border-[1.5px] flex items-center justify-center text-[0.78rem] font-bold',
          letter
        )}
      >
        {letterFor(index)}
      </span>
      <span className="pt-0.5">{optionLabel(option)}</span>
    </button>
  )
}

/** Một phương án ở chế độ "Đầy đủ" (dạng đề giấy) — một dòng chữ gọn. */
export function DocOption({ index, option, state = 'idle', disabled, onClick }) {
  const cls = {
    idle: 'text-text hover:bg-primary-soft',
    selected: 'bg-primary-soft text-primary-dark font-bold',
    correct: 'text-success font-bold',
    incorrect: 'text-danger line-through',
  }[state]
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cx(
        'flex gap-1.5 text-left w-full text-[1rem] leading-relaxed px-[7px] py-1 -mx-[7px] rounded-md border-0 bg-transparent cursor-pointer disabled:cursor-default font-[inherit] tabular-nums',
        cls
      )}
    >
      <span className="font-bold flex-shrink-0">{letterFor(index)}.</span>
      <span>{optionLabel(option)}</span>
    </button>
  )
}

/** Liên kết từ câu bài tập tới đúng dạng trên trang Công thức. */
export function FormulaLink({ question, className }) {
  const d = question.dang
  if (!d) return null
  return (
    <Link
      to={`/cong-thuc/dang-${d.num}`}
      className={cx(
        'inline-flex items-center gap-1.5 self-start rounded-full border border-border bg-surface px-3 py-1.5 font-sans text-[0.8rem] font-semibold text-primary transition-colors hover:border-primary hover:bg-primary-soft',
        className
      )}
    >
      <LessonIcon icon="svg:cong-thuc" /> Công thức dạng {d.num} · {d.title} →
    </Link>
  )
}

/** Khung giải thích + mẹo nhớ, hiện sau khi đã trả lời. */
export function Explanation({ question, className }) {
  const explain = question.explain && String(question.explain).trim()
  const tip = question.tip && String(question.tip).trim()
  if (!explain && !tip) return <FormulaLink question={question} className={cx('mt-3.5', className)} />
  return (
    <div className={cx('animate-fade-up mt-3.5 flex flex-col gap-2.5 font-sans', className)}>
      {explain && (
        <div className="rounded-[13px] border border-border bg-surface-2 px-4 py-3.5">
          <div className="mb-1.5 flex items-center gap-1.5 text-[0.78rem] font-bold uppercase tracking-[0.03em] text-primary">
            <LessonIcon icon="svg:y-tuong" /> {question.exercise ? 'Lời giải' : 'Giải thích'}
          </div>
          <p
            className={cx(
              'm-0 whitespace-pre-line text-[0.9rem] text-text',
              question.exercise ? 'tabular-nums leading-[1.85]' : 'leading-relaxed'
            )}
          >
            {explain}
          </p>
        </div>
      )}
      {tip && (
        <div className="rounded-[13px] border border-warning bg-warning-soft px-4 py-3.5">
          <div className="mb-1.5 flex items-center gap-1.5 text-[0.78rem] font-bold uppercase tracking-[0.03em] text-warning">
            <LessonIcon icon="svg:nao" /> Mẹo ghi nhớ
          </div>
          <p className="m-0 whitespace-pre-line text-[0.9rem] leading-relaxed text-text">{tip}</p>
        </div>
      )}
      <FormulaLink question={question} />
    </div>
  )
}

/** Giải thích theo công tắc 💡: tắt thì chỉ còn liên kết tới công thức. */
export function ExplanationReveal({ question, autoShow = true, className }) {
  if (!autoShow) return <FormulaLink question={question} className={cx('mt-3.5', className)} />
  return <Explanation question={question} className={className} />
}
