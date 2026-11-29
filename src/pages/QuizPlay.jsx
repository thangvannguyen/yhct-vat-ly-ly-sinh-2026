import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { QUESTION_INDEX } from '../lib/data.js'
import { formatClock } from '../lib/quiz.js'
import { pushHistory, recordAnswer } from '../lib/storage.js'
import { useApp } from '../lib/store.jsx'
import { BackLink, Button, Card, Container, ProgressBar, StickyBar, cx, useSwipe } from '../components/ui.jsx'
import QuizNav from '../components/QuizNav.jsx'
import LessonIcon from '../components/LessonIcon.jsx'
import { ChapterTag, DocOption, ExerciseStar, QuestionFigure, SimpleOption } from '../components/Question.jsx'

function useFinishQuiz() {
  const { quiz, setQuiz } = useApp()
  const navigate = useNavigate()
  return function finish(timedOut = false) {
    let correct = 0
    quiz.items.forEach((item) => {
      const isCorrect = item.picked !== null && item.picked === item.correctDisplayIndex
      if (isCorrect) correct++
      recordAnswer(item.qid, isCorrect)
    })
    const total = quiz.items.length
    const percent = Math.round((correct / total) * 100)
    const elapsed = Math.round((Date.now() - quiz.startedAt) / 1000)
    pushHistory({ date: new Date().toISOString(), scope: quiz.scope, total, correct, percent, elapsed })
    setQuiz({ ...quiz, result: { correct, total, percent, elapsed, timedOut } })
    navigate('/quiz-result')
  }
}

/** Đồng hồ đếm ngược; hết giờ thì tự nộp bài (một lần). */
function Countdown({ quiz, onTimeout }) {
  const end = quiz.startedAt + quiz.timeLimit * 1000
  const [left, setLeft] = useState(() => (end - Date.now()) / 1000)
  const fired = useRef(false)
  const timeoutRef = useRef(onTimeout)
  timeoutRef.current = onTimeout

  useEffect(() => {
    const t = setInterval(() => {
      const l = (end - Date.now()) / 1000
      setLeft(l)
      if (l <= 0 && !fired.current) {
        fired.current = true
        clearInterval(t)
        timeoutRef.current()
      }
    }, 500)
    return () => clearInterval(t)
  }, [end])

  const low = left <= 60
  return (
    <div
      className={cx(
        'flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.9rem] font-extrabold tabular-nums',
        low ? 'animate-pulse border-danger bg-danger-soft text-danger' : 'border-border bg-surface text-text'
      )}
      title="Thời gian còn lại"
    >
      <LessonIcon icon="svg:dong-ho" className="text-[0.85rem]" />
      {formatClock(left)}
    </div>
  )
}

function ExitButton() {
  const { setQuiz } = useApp()
  const navigate = useNavigate()
  return (
    <BackLink
      onClick={() => {
        if (confirm('Thoát bài thi hiện tại? Kết quả sẽ không được lưu.')) {
          setQuiz(null)
          navigate('/')
        }
      }}
    >
      ← Thoát bài (không lưu)
    </BackLink>
  )
}

function Header({ quiz, done, total, finish }) {
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <ExitButton />
        {quiz.timeLimit ? (
          <div className="mb-4">
            <Countdown
              quiz={quiz}
              onTimeout={() => {
                alert('Hết giờ — bài làm được nộp tự động.')
                finish(true)
              }}
            />
          </div>
        ) : null}
      </div>
      <div className="mb-1 truncate text-[0.8rem] font-semibold text-text-muted">{quiz.scope}</div>
      <div className="mb-4 flex items-center gap-3">
        <ProgressBar percent={Math.round((done / total) * 100)} className="flex-1" />
        <div className="whitespace-nowrap text-[0.85rem] font-bold text-text-muted">
          {done}/{total}
        </div>
      </div>
    </>
  )
}

function QuizPlaySimple() {
  const { quiz, setQuiz } = useApp()
  const finish = useFinishQuiz()
  const i = quiz.currentIndex
  const item = quiz.items[i]
  const { question: q, chapterName } = QUESTION_INDEX[item.qid]
  const total = quiz.items.length
  const isLast = i === total - 1
  const answeredCount = quiz.items.filter((it) => it.picked !== null).length

  const goto = (idx) => setQuiz({ ...quiz, currentIndex: idx })
  function pick(oi) {
    const items = quiz.items.map((it, idx) => (idx === i ? { ...it, picked: oi } : it))
    setQuiz({ ...quiz, items })
  }

  const navItems = quiz.items.map((it, idx) => ({ state: it.picked !== null ? 'answered' : 'idle', current: idx === i }))
  const swipe = useSwipe(
    () => (isLast ? null : goto(i + 1)),
    () => (i === 0 ? null : goto(i - 1))
  )

  return (
    <Container wide>
      <Header quiz={quiz} done={i + 1} total={total} finish={finish} />

      <div className="flex flex-col gap-4 min-[720px]:flex-row min-[720px]:items-start min-[720px]:gap-[22px]">
        <QuizNav items={navItems} onJump={goto} />

        <div className="min-w-0 flex-1">
          <Card className="mb-[18px] px-4 py-5 sm:px-[22px] sm:py-[22px]" {...swipe}>
            <ChapterTag>
              Câu {i + 1} · {chapterName}
            </ChapterTag>
            <div className="mb-4 text-[1.05rem] font-semibold leading-relaxed">
              {q.text}
              <ExerciseStar question={q} />
            </div>
            <QuestionFigure question={q} />
            <div className="flex flex-col gap-2.5">
              {item.displayOptions.map((opt, oi) => (
                <SimpleOption key={oi} index={oi} option={opt} state={item.picked === oi ? 'selected' : 'idle'} onClick={() => pick(oi)} />
              ))}
            </div>
          </Card>

          <StickyBar>
            <div className="flex items-center gap-2.5">
              <Button className="flex-1 px-3" disabled={i === 0} onClick={() => goto(i - 1)} aria-label="Câu trước">
                ← <span className="max-[380px]:hidden">Câu trước</span>
              </Button>
              {isLast ? (
                <Button
                  variant="primary"
                  className="flex-[1.4] px-3"
                  onClick={() => {
                    const left = total - answeredCount
                    if (left > 0 && !confirm(`Bạn còn ${left} câu chưa trả lời. Vẫn nộp bài?`)) return
                    finish()
                  }}
                >
                  Nộp bài
                </Button>
              ) : (
                <Button variant="primary" className="flex-[1.4] px-3" onClick={() => goto(i + 1)}>
                  Câu sau →
                </Button>
              )}
            </div>
            {!isLast && (
              <div className="mt-1.5 text-center">
                <Button
                  variant="ghost"
                  className="!py-1.5 text-[0.82rem]"
                  onClick={() => {
                    if (confirm(`Nộp bài với ${answeredCount}/${total} câu đã trả lời?`)) finish()
                  }}
                >
                  Nộp bài sớm ({answeredCount}/{total})
                </Button>
              </div>
            )}
          </StickyBar>
        </div>
      </div>
    </Container>
  )
}

function QuizPlayFull() {
  const { quiz, setQuiz } = useApp()
  const finish = useFinishQuiz()
  const blockRefs = useRef({})
  const total = quiz.items.length
  const answeredCount = quiz.items.filter((it) => it.picked !== null).length

  function pick(index, oi) {
    const items = quiz.items.map((it, idx) => (idx === index ? { ...it, picked: oi } : it))
    setQuiz({ ...quiz, items })
  }
  function jumpTo(idx) {
    const el = blockRefs.current[idx]
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  function submit() {
    const unanswered = total - answeredCount
    if (unanswered > 0 && !confirm(`Bạn còn ${unanswered} câu chưa trả lời. Vẫn nộp bài?`)) return
    finish()
  }

  const navItems = quiz.items.map((it) => ({ state: it.picked !== null ? 'answered' : 'idle' }))

  return (
    <Container wide>
      <Header quiz={quiz} done={answeredCount} total={total} finish={finish} />

      <div className="flex flex-col gap-4 min-[720px]:flex-row min-[720px]:items-start min-[720px]:gap-[22px]">
        <QuizNav items={navItems} onJump={jumpTo} />

        <div className="min-w-0 flex-1">
          <div className="rounded-card border border-border bg-surface p-7 shadow-soft font-serif max-[470px]:px-5 max-[470px]:py-6">
            {quiz.items.map((item, i) => {
              const { question: q, chapterName } = QUESTION_INDEX[item.qid]
              const last = i === total - 1
              return (
                <div
                  key={item.qid}
                  ref={(el) => (blockRefs.current[i] = el)}
                  className={`scroll-mt-[84px] ${last ? '' : 'mb-[22px] border-b border-dashed border-border pb-5'}`}
                >
                  <div className="mb-1.5 font-sans text-[0.72rem] font-bold uppercase text-primary">{chapterName}</div>
                  <div className="mb-2.5 text-[1.04rem] font-bold leading-relaxed">
                    Câu {i + 1}: {q.text}
                    <ExerciseStar question={q} />
                  </div>
                  <QuestionFigure question={q} className="font-sans" />
                  <div className="flex flex-col gap-[7px]">
                    {item.displayOptions.map((opt, oi) => (
                      <DocOption key={oi} index={oi} option={opt} state={item.picked === oi ? 'selected' : 'idle'} onClick={() => pick(i, oi)} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          <Button variant="primary" block className="mt-[18px]" onClick={submit}>
            Nộp bài ({answeredCount}/{total} câu đã trả lời)
          </Button>
        </div>
      </div>
    </Container>
  )
}

export default function QuizPlay() {
  const { quiz, mode } = useApp()
  if (!quiz) return <Navigate to="/quiz-setup" replace />
  if (quiz.result) return <Navigate to="/quiz-result" replace />
  return mode === 'full' ? <QuizPlayFull /> : <QuizPlaySimple />
}
