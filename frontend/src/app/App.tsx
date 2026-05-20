import { Routes, Route } from "react-router-dom"

import { AppLayout } from "@/app/layout/AppLayout"
import { HomePage } from "@/app/pages/HomePage"
import { NotFoundPage } from "@/app/pages/NotFoundPage"
import SignUpPage from "@/app/pages/SignUpPage"
import SignInPage from "@/app/pages/SignInPage"
import NotePage from "@/app/pages/NotePage"
import { ProtectedRoute } from "@/components/common/ProtectedRoute"

export default function App() {
  return (
    <Routes>
      <Route path="/:locale/sign-up" element={<SignUpPage />} />
      <Route path="/:locale/sign-in" element={<SignInPage />} />

      <Route path="/:locale" element={ <ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route index element={<HomePage />} />
        <Route path="note/:id" element={<NotePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path="*" element={null} />
    </Routes>
  )
}
