import { Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Study from './pages/Study.jsx'
import ReviewWrong from './pages/ReviewWrong.jsx'
import QuizSetup from './pages/QuizSetup.jsx'
import QuizPlay from './pages/QuizPlay.jsx'
import QuizResult from './pages/QuizResult.jsx'
import AllQuestions from './pages/AllQuestions.jsx'

// Trang Công thức kéo theo KaTeX (~270 KB) — tách riêng để trang chủ và phần
// câu hỏi tải nhanh, chỉ tải KaTeX khi mở công thức.
const Formulas = lazy(() => import('./pages/Formulas.jsx'))

function Loading() {
  return <div className="py-16 text-center text-[0.9rem] text-text-muted">Đang tải công thức…</div>
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route
          path="cong-thuc/:dangId?"
          element={
            <Suspense fallback={<Loading />}>
              <Formulas />
            </Suspense>
          }
        />
        <Route path="study/:chapterId/:index?" element={<Study />} />
        <Route path="review-wrong/:index?" element={<ReviewWrong />} />
        <Route path="quiz-setup" element={<QuizSetup />} />
        <Route path="quiz" element={<QuizPlay />} />
        <Route path="quiz-result" element={<QuizResult />} />
        <Route path="questions" element={<AllQuestions />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
