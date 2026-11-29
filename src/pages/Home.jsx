import { Link } from 'react-router-dom'
import { EXERCISE_COUNT, LESSONS, LESSON_TREE, TOTAL_QUESTIONS, chapterIds } from '../lib/data.js'
import { getHistory, getProgress } from '../lib/storage.js'
import { FORMULAS } from '../lib/formulas.js'
import { Card, Container, Pill, ProgressBar, SectionTitle, cx } from '../components/ui.jsx'
import { ProgressMeter, ScoreTrend } from '../components/charts.jsx'
import LessonIcon from '../components/LessonIcon.jsx'

const ICON_BG = {
  background: 'linear-gradient(135deg, var(--primary-soft), color-mix(in srgb, var(--primary-soft) 60%, var(--surface)))',
}

function ModeCard({ to, icon, title, desc, featured }) {
  return (
    <Link
      to={to}
      className={cx(
        'group flex items-center gap-[15px] rounded-card border bg-surface p-5 shadow-soft transition-[transform,box-shadow,border-color] duration-150 hover:-translate-y-0.5 hover:shadow-float',
        featured ? 'border-primary' : 'border-border hover:border-border-strong'
      )}
    >
      <div className="flex h-[54px] w-[54px] flex-shrink-0 items-center justify-center rounded-[14px] border border-border text-[1.7rem]" style={ICON_BG}>
        <LessonIcon icon={icon} />
      </div>
      <div className="min-w-0">
        <h3 className="m-0 mb-[3px] text-[1.05rem] font-bold">{title}</h3>
        <p className="m-0 text-[0.85rem] leading-snug text-text-muted">{desc}</p>
      </div>
      <div className="ml-auto text-[1.2rem] text-text-muted transition-[transform,color] duration-150 group-hover:translate-x-[3px] group-hover:text-primary">
        ›
      </div>
    </Link>
  )
}

const ROW_BTN =
  'flex h-[36px] items-center rounded-[10px] border border-border bg-surface px-2.5 text-[0.8rem] font-bold hover:border-primary hover:bg-primary-soft'

/** Một dòng bài / đề: tiến độ ôn + nút ôn câu hỏi. */
function LessonRow({ lesson, progress }) {
  const ids = chapterIds(lesson.id)
  const done = ids.filter((id) => progress[id]).length
  const pct = ids.length ? Math.round((done / ids.length) * 100) : 0
  const stars = lesson.questions.filter((q) => q.exercise).length
  return (
    <div className="flex items-center gap-3 rounded-[13px] border border-border bg-surface px-3.5 py-3 shadow-soft-sm">
      <div className="flex h-[42px] w-[42px] flex-shrink-0 items-center justify-center rounded-[12px] border border-border text-[1.35rem]" style={ICON_BG}>
        <LessonIcon icon={lesson.icon} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-[7px] truncate text-[0.93rem] font-semibold">
          {lesson.part === 'bai-tap' ? (
            <>
              {lesson.label}
              <span className="font-normal text-text-muted">
                {' '}
                · {ids.length} câu, {stars} câu <span className="text-warning">★</span>
              </span>
            </>
          ) : (
            <>
              <span className="text-text-muted">{lesson.label} · </span>
              {lesson.short}
            </>
          )}
        </div>
        <ProgressBar percent={pct} />
      </div>
      <Link to={`/study/${lesson.id}/0`} title="Ôn câu hỏi" className={cx(ROW_BTN, 'flex-shrink-0 text-primary')}>
        <LessonIcon icon="svg:on-tuan-tu" className="text-[0.9rem]" />
        <span className="ml-1">
          {done}/{ids.length}
        </span>
      </Link>
    </div>
  )
}

export default function Home() {
  const progress = getProgress()
  const allIds = chapterIds('all')
  const answeredIds = allIds.filter((id) => progress[id])

  let totalCorrect = 0
  let totalAttempts = 0
  answeredIds.forEach((id) => {
    totalCorrect += progress[id].correct
    totalAttempts += progress[id].correct + progress[id].wrong
  })
  const accuracy = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : 0
  const wrongCount = answeredIds.filter((id) => progress[id].lastResult === 'wrong').length
  const masteredCount = answeredIds.filter((id) => progress[id].lastResult === 'correct').length

  const history = getHistory()
  const lastQuiz = history[0]
  const theoryCount = LESSONS.filter((l) => l.part === 'ly-thuyet').length
  const deCount = LESSONS.length - theoryCount

  return (
    <Container>
      <div className="pt-3.5 pb-1.5 text-center">
        <div
          className="mx-auto mb-3.5 h-[58px] w-[58px] rounded-[17px] bg-center bg-cover"
          style={{ backgroundImage: 'url(./favicon.svg)', boxShadow: '0 10px 26px -8px rgba(37,99,235,0.55)' }}
        />
        <h1 className="m-0 mb-1.5 text-[1.7rem] font-extrabold tracking-[-0.02em]">Vật Lý – Lý Sinh</h1>
        <p className="m-0 text-[0.95rem] text-text-muted">
          {theoryCount} bài lý thuyết · {deCount} đề bài tập · {TOTAL_QUESTIONS} câu trắc nghiệm
        </p>
        <p className="m-0 mt-1 text-[0.82rem] text-text-muted">
          <span className="font-bold text-warning">★</span> = câu bài tập tính toán ({EXERCISE_COUNT} câu)
        </p>
      </div>

      <div className="mt-5 grid gap-3 min-[640px]:grid-cols-2">
        <ModeCard
          featured
          to="/quiz-setup"
          icon="svg:kiem-tra"
          title="Thi thử"
          desc="Làm bài có chấm điểm, tính giờ — chọn bài/đề, số câu và thời gian"
        />
        <ModeCard
          featured
          to="/cong-thuc"
          icon="svg:cong-thuc"
          title="Công thức"
          desc={`${FORMULAS.length} dạng bài tập, kèm chú thích ký hiệu và bài áp dụng`}
        />
      </div>

      <div className="mt-[22px] mb-1 grid gap-3 min-[560px]:grid-cols-2">
        <ProgressMeter mastered={masteredCount} review={wrongCount} total={allIds.length} />
        <ScoreTrend history={history} accuracy={accuracy} />
      </div>

      <SectionTitle>Ôn câu hỏi</SectionTitle>
      <div className="grid gap-3">
        <ModeCard
          to="/study/all/0"
          icon="svg:on-tuan-tu"
          title="Ôn tuần tự"
          desc={`Lần lượt toàn bộ ${allIds.length} câu, có giải thích ngắn cho từng đáp án`}
        />
        <ModeCard
          to="/review-wrong/0"
          icon="svg:on-cau-sai"
          title="Ôn tập câu sai"
          desc={wrongCount ? `Xem lại ${wrongCount} câu bạn đã từng trả lời sai` : 'Chưa có câu nào sai — cứ học rồi quay lại đây'}
        />
        <ModeCard
          to="/questions"
          icon="svg:tai-ve"
          title="Toàn bộ câu hỏi"
          desc={`Xem cả ${allIds.length} câu trên một trang · tải về dạng PDF hoặc Word`}
        />
      </div>

      {lastQuiz && (
        <>
          <SectionTitle>Lần thi thử gần nhất</SectionTitle>
          <Card className="flex items-center justify-between gap-3">
            <div>
              <strong>
                {lastQuiz.correct}/{lastQuiz.total}
              </strong>{' '}
              câu đúng <Pill>{lastQuiz.percent}%</Pill>
            </div>
            <div className="text-right text-[0.82rem] text-text-muted">{lastQuiz.scope}</div>
          </Card>
        </>
      )}

      {LESSON_TREE.map(({ part, lessons }, pi) => (
        <div key={part.id}>
          <SectionTitle className="!mt-7">
            <LessonIcon icon={part.icon} className="mr-1" />
            Phần {pi + 1} · {part.title}
          </SectionTitle>
          {part.id === 'bai-tap' && (
            <p className="-mt-1.5 mb-2.5 pl-1 text-[0.8rem] text-text-muted">
              4 đề kiểm tra định kỳ, mỗi đề 10 câu — đáp án tính theo đúng công thức trong tài liệu, có lời giải từng bước.
            </p>
          )}
          <div className="flex flex-col gap-2">
            {lessons.map((l) => (
              <LessonRow key={l.id} lesson={l} progress={progress} />
            ))}
          </div>
        </div>
      ))}
    </Container>
  )
}
