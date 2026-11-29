import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CHAPTERS, EXERCISE_LESSON_IDS, THEORY_IDS, chapterById, getEligibleIds } from '../lib/data.js'
import { buildCustomQuiz } from '../lib/quiz.js'
import { useApp } from '../lib/store.jsx'
import { BackLink, Button, Container, cx } from '../components/ui.jsx'
import LessonIcon from '../components/LessonIcon.jsx'

const ALL_IDS = CHAPTERS.map((c) => c.id)

const PRESETS = [
  { id: 'all', label: 'Tất cả', ids: ALL_IDS },
  { id: 'theory', label: 'Chỉ lý thuyết', ids: THEORY_IDS },
  { id: 'exercise', label: 'Chỉ bài tập ★', ids: EXERCISE_LESSON_IDS },
]

const TIMERS = [
  { id: 0, label: 'Không tính giờ' },
  { id: 60, label: '1 phút/câu' },
  { id: 90, label: '1,5 phút/câu' },
  { id: 120, label: '2 phút/câu' },
]

const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x))

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        'rounded-full border-[1.5px] px-3.5 py-2 text-[0.85rem] cursor-pointer',
        active ? 'border-primary bg-primary-soft font-bold text-primary-dark' : 'border-border bg-surface text-text'
      )}
    >
      {children}
    </button>
  )
}

export default function QuizSetup() {
  const navigate = useNavigate()
  const { setQuiz } = useApp()
  const [selected, setSelected] = useState(ALL_IDS)
  const [count, setCount] = useState(30)
  const [perQuestion, setPerQuestion] = useState(0)

  const eligible = getEligibleIds(selected)
  const max = Math.max(1, eligible.length)
  const clampedCount = Math.min(count, max)

  function toggleChapter(cid) {
    setSelected((cur) => (cur.includes(cid) ? (cur.length > 1 ? cur.filter((c) => c !== cid) : cur) : [...cur, cid]))
  }

  function startCustom() {
    const preset = PRESETS.find((p) => sameSet(p.ids, selected))
    const scope = preset ? preset.label : selected.map((cid) => chapterById(cid).name).join(', ')
    setQuiz(buildCustomQuiz({ lessonIds: selected, count: clampedCount, perQuestion, scope }))
    navigate('/quiz')
  }

  const totalMin = perQuestion ? Math.round((clampedCount * perQuestion) / 60) : 0

  return (
    <Container>
      <BackLink to="/" />
      <h1 className="mb-1 text-[1.25rem] font-extrabold">Thi thử</h1>
      <p className="m-0 mb-4 text-[0.88rem] text-text-muted">
        Phương án của mỗi câu được trộn ngẫu nhiên. Kết quả và câu sai được lưu lại để ôn sau.
      </p>

      <div className="mb-5">
        <span className="mb-2.5 block text-[0.9rem] font-bold">Phạm vi</span>
        <div className="mb-2.5 flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <Chip key={p.id} active={sameSet(p.ids, selected)} onClick={() => setSelected(p.ids)}>
              {p.label}
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {CHAPTERS.map((ch) => (
            <Chip key={ch.id} active={selected.includes(ch.id)} onClick={() => toggleChapter(ch.id)}>
              <LessonIcon icon={ch.icon} className="mr-1" />
              {ch.name}
            </Chip>
          ))}
        </div>
      </div>

      <div className="mb-5">
        <span className="mb-2.5 block text-[0.9rem] font-bold">Số câu hỏi (tối đa {eligible.length})</span>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min="1"
            max={max}
            value={clampedCount}
            onChange={(e) => setCount(parseInt(e.target.value, 10))}
            className="flex-1"
          />
          <span className="min-w-[34px] text-center text-[1.05rem] font-extrabold text-primary">{clampedCount}</span>
        </div>
      </div>

      <div className="mb-6">
        <span className="mb-2.5 block text-[0.9rem] font-bold">
          Thời gian{totalMin ? <span className="font-normal text-text-muted"> — tổng {totalMin} phút, hết giờ tự nộp bài</span> : null}
        </span>
        <div className="flex flex-wrap gap-2">
          {TIMERS.map((t) => (
            <Chip key={t.id} active={perQuestion === t.id} onClick={() => setPerQuestion(t.id)}>
              {t.id ? <LessonIcon icon="svg:dong-ho" className="mr-1" /> : null}
              {t.label}
            </Chip>
          ))}
        </div>
      </div>

      <Button variant="primary" block disabled={eligible.length === 0} onClick={startCustom}>
        Bắt đầu làm bài ({clampedCount} câu)
      </Button>
    </Container>
  )
}
