import { Routes, Route } from 'react-router-dom'

// Home
import Home from './Home'

// Pages
import GuidePage from './pages/GuidePage'
import MindsetPage from './pages/MindsetPage'
import BodyPage from './pages/BodyPage'
import WorkPage from './pages/WorkPage'
import MoneyPage from './pages/MoneyPage'
import SocialPage from './pages/SocialPage'
import RelationshipsPage from './pages/RelationshipsPage'
import ReligionPage from './pages/ReligionPage'
import IslamicKnowledgePage from './pages/IslamicKnowledgePage'
import WeeklyReviewPage from './pages/WeeklyReviewPage'
import RelapseProtocolPage from './pages/RelapseProtocolPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/guide" element={<GuidePage />} />
      <Route path="/mindset" element={<MindsetPage />} />
      <Route path="/body" element={<BodyPage />} />
      <Route path="/work" element={<WorkPage />} />
      <Route path="/money" element={<MoneyPage />} />
      <Route path="/social" element={<SocialPage />} />
      <Route path="/relationships" element={<RelationshipsPage />} />
      <Route path="/religion" element={<ReligionPage />} />
      <Route path="/islamic-knowledge" element={<IslamicKnowledgePage />} />
      <Route path="/weekly-review" element={<WeeklyReviewPage />} />
      <Route path="/relapse-protocol" element={<RelapseProtocolPage />} />
    </Routes>
  )
}
