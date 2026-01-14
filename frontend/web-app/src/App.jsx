import { Navigate, Route, Routes } from "react-router-dom"
import { AppLayout } from "./components/AppLayout.jsx"
import { HomePage } from "./pages/HomePage.jsx"
import { BookDetailsPage } from "./pages/BookDetailsPage.jsx"
import { RecommendPage } from "./pages/RecommendPage.jsx"
import { NotFoundPage } from "./pages/NotFoundPage.jsx"

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/book/:title" element={<BookDetailsPage />} />
        <Route path="/recommend" element={<RecommendPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  )
}

export default App
