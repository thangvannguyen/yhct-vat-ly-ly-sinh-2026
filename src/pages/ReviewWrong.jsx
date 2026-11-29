import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { chapterIds } from '../lib/data.js'
import { getProgress } from '../lib/storage.js'
import { useApp } from '../lib/store.jsx'
import { BackLink, Button, Container } from '../components/ui.jsx'
import BrowsableQuestions from '../components/BrowsableQuestions.jsx'
import DocList from '../components/DocList.jsx'
import LessonIcon from '../components/LessonIcon.jsx'

export default function ReviewWrong() {
  const { index } = useParams()
  const navigate = useNavigate()
  const { mode } = useApp()

  // Chụp danh sách câu sai một lần khi mở trang để danh sách không đổi dưới tay
  // người học khi họ trả lời đúng lại.
  const ids = useMemo(() => {
    const progress = getProgress()
    return chapterIds('all').filter((id) => progress[id]?.lastResult === 'wrong')
  }, [])

  if (!ids.length) {
    return (
      <Container>
        <BackLink to="/" />
        <div className="py-10 text-center text-text-muted">
          <div className="mb-2.5 text-[2.4rem]">
            <LessonIcon icon="svg:chuc-mung" />
          </div>
          <p className="mb-5">
            Chưa có câu nào bạn trả lời sai.
            <br />
            Hãy ôn câu hỏi hoặc làm bài thi thử trước đã!
          </p>
          <Button variant="primary" to="/quiz-setup">
            Làm bài thi thử
          </Button>
        </div>
      </Container>
    )
  }

  const pageTitle = `Ôn tập câu sai (${ids.length} câu)`

  if (mode === 'full') return <DocList ids={ids} backTo="/" pageTitle={pageTitle} showChapterLabels />

  return (
    <BrowsableQuestions
      ids={ids}
      index={parseInt(index, 10) || 0}
      backTo="/"
      onIndexChange={(i) => (i === 'done' ? navigate('/') : navigate(`/review-wrong/${i}`))}
    />
  )
}
