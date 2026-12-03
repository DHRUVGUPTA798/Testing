import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import ComingSoon from './pages/ComingSoon'
import NotFound from './pages/NotFound'

// Route map. Every page is nested inside <Layout> so it gets the navbar and footer.
// Routes below the Home route are placeholders for the pages planned in the PRD.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<ComingSoon title="Property listings" description="Full search, filters and pagination arrive in a later phase." />} />
        <Route path="/properties/:id" element={<ComingSoon title="Property details" description="Photos, facilities, owner info, visit requests and chat will live here." />} />
        <Route path="/login" element={<ComingSoon title="Log in" description="Authentication is built in the backend and frontend auth phases." />} />
        <Route path="/register" element={<ComingSoon title="Create your account" description="Tenant and owner sign-up arrives with authentication." />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
