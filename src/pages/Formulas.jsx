import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import { QUESTION_INDEX, questionsOfDang } from '../lib/data.js'
import { FORMULAS, formulaId } from '../lib/formulas.js'
import { BackLink, Container, cx } from '../components/ui.jsx'
import LessonIcon from '../components/LessonIcon.jsx'

/** Công thức KaTeX. `display` = canh giữa, cỡ lớn. */
function TeX({ tex, display = false, className }) {
  const html = useMemo(
    () => katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: false, output: 'html' }),
    [tex, display]
  )
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
}

/** Các câu bài tập áp dụng dạng này — bấm để mở đúng câu trong đề. */
function Practice({ num }) {
  const ids = questionsOfDang(num)
  if (!ids.length) return null
  return (
    <div className="mt-4">
      <div className="mb-2 text-[0.78rem] font-bold uppercase tracking-[0.03em] text-text-muted">Bài tập áp dụng</div>
      <div className="flex flex-wrap gap-2">
        {ids.map((id) => {
          const { chapterId, chapterName, index } = QUESTION_INDEX[id]
          return (
            <Link
              key={id}
              to={`/study/${chapterId}/${index}`}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1.5 text-[0.8rem] font-semibold text-primary hover:border-primary hover:bg-primary-soft"
            >
              {chapterName} · Câu {index + 1}
              <span className="text-warning">★</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

function FormulaCard({ f, active }) {
  const [showSym, setShowSym] = useState(true)
  return (
    <section
      id={formulaId(f.num)}
      className={cx(
        'scroll-mt-[128px] rounded-card border bg-surface p-5 shadow-soft transition-[box-shadow,border-color] duration-500 max-[470px]:px-4',
        active ? 'border-primary ring-2 ring-primary/30' : 'border-border'
      )}
    >
      <h2 className="m-0 mb-1 flex items-center gap-3 text-[1.12rem] font-extrabold tracking-[-0.01em]">
        <span
          className="flex h-[46px] w-[46px] flex-shrink-0 items-center justify-center rounded-[13px] border border-border text-[1.5rem]"
          style={{ background: 'linear-gradient(135deg, var(--primary-soft), color-mix(in srgb, var(--primary-soft) 60%, var(--surface)))' }}
        >
          <LessonIcon icon={f.icon} />
        </span>
        <span className="min-w-0">
          <span className="block text-[0.74rem] font-bold uppercase tracking-[0.04em] text-primary">Dạng {f.num}</span>
          {f.title}
        </span>
      </h2>
      {f.full && <p className="m-0 mb-1 text-[0.84rem] text-text-muted">{f.full}</p>}

      <div className="mt-3 flex flex-col gap-2.5">
        {f.formulas.map((x) => (
          <div key={x.label} className="rounded-[13px] border border-border bg-surface-2 px-4 py-3">
            <div className="mb-1 text-[0.8rem] font-semibold text-text-muted">{x.label}</div>
            <div className="sh-scroll overflow-x-auto py-0.5 text-[1.02rem]">
              <TeX tex={x.tex} display />
            </div>
          </div>
        ))}
      </div>

      {f.units && (
        <div className="mt-3 rounded-[13px] border border-dashed border-border-strong px-4 py-3">
          <div className="mb-1.5 text-[0.78rem] font-bold uppercase tracking-[0.03em] text-text-muted">Đổi đơn vị</div>
          <div className="grid gap-x-6 gap-y-1.5 text-[0.92rem] min-[560px]:grid-cols-2">
            {f.units.map((u) => (
              <TeX key={u} tex={u} />
            ))}
          </div>
        </div>
      )}

      {f.notes && (
        <div className="mt-3 flex flex-col gap-1.5 rounded-[13px] border border-warning bg-warning-soft px-4 py-3 text-[0.88rem] leading-relaxed">
          {f.notes.map((n) => (
            <p key={n.title} className="m-0">
              <strong className="text-warning">{n.title}:</strong> {n.body}
            </p>
          ))}
        </div>
      )}

      <div className="mt-4">
        <button
          type="button"
          onClick={() => setShowSym((v) => !v)}
          className="mb-2 flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 text-[0.78rem] font-bold uppercase tracking-[0.03em] text-text-muted hover:text-primary"
          aria-expanded={showSym}
        >
          <span className={cx('inline-block transition-transform', showSym && 'rotate-90')}>›</span> Chú thích ký hiệu
        </button>
        {showSym && (
          <dl className="m-0 grid grid-cols-[minmax(84px,auto)_1fr] gap-x-3 gap-y-1.5 text-[0.88rem] leading-snug">
            {f.sym.map(([s, meaning]) => (
              <div key={s} className="contents">
                <dt className="text-right font-semibold">
                  <TeX tex={s} />
                </dt>
                <dd className="m-0 text-text-muted">{meaning}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <Practice num={f.num} />
    </section>
  )
}

/** Trang Công thức: 10 dạng bài tập theo đúng tài liệu, có mục lục dính để nhảy nhanh. */
export default function Formulas() {
  const { dangId } = useParams()
  const [active, setActive] = useState(dangId || null)

  useEffect(() => {
    if (!dangId) {
      window.scrollTo(0, 0)
      return
    }
    setActive(dangId)
    const el = document.getElementById(dangId)
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    const t = setTimeout(() => setActive(null), 2200)
    return () => clearTimeout(t)
  }, [dangId])

  return (
    <Container>
      <BackLink to="/">← Trang chủ</BackLink>
      <h1 className="m-0 mb-1 flex items-center gap-2 text-[1.5rem] font-extrabold tracking-[-0.02em]">
        <LessonIcon icon="svg:cong-thuc" /> Công thức bài tập
      </h1>
      <p className="m-0 mb-4 text-[0.92rem] text-text-muted">
        {FORMULAS.length} dạng theo đúng thứ tự tài liệu, kèm chú thích ký hiệu. Mỗi dạng có các câu ★ trong 4 đề kiểm tra để luyện ngay.
      </p>

      <nav
        className="sticky top-[65px] z-20 -mx-3 mb-4 border-b border-border px-3 py-2.5 backdrop-blur-md sm:-mx-[18px] sm:px-[18px] max-[470px]:top-[62px]"
        style={{ background: 'color-mix(in srgb, var(--bg) 88%, transparent)' }}
        aria-label="Các dạng công thức"
      >
        <div className="sh-scroll flex gap-1.5 overflow-x-auto">
          {FORMULAS.map((f) => (
            <Link
              key={f.num}
              to={`/cong-thuc/${formulaId(f.num)}`}
              replace
              className={cx(
                'flex flex-shrink-0 items-center gap-1 whitespace-nowrap rounded-full border-[1.5px] px-3 py-1.5 text-[0.8rem] font-semibold',
                dangId === formulaId(f.num) ? 'border-primary bg-primary text-white' : 'border-border bg-surface text-text-muted hover:border-border-strong'
              )}
            >
              <LessonIcon icon={f.icon} />
              {f.num}
            </Link>
          ))}
        </div>
      </nav>

      <div className="flex flex-col gap-4">
        {FORMULAS.map((f) => (
          <FormulaCard key={f.num} f={f} active={active === formulaId(f.num)} />
        ))}
      </div>
    </Container>
  )
}
