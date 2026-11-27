import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { KeysIntro } from './components/KeysIntro'
import { HomePage } from './pages/Home'
import { FilesPage } from './pages/Files'
import { ConnectionsPage } from './pages/Connections'
import { WebPage } from './pages/Web'
import { LibraryPage } from './pages/Library'
import { KnowledgeZonesPage } from './pages/KnowledgeZones'
import { PersonasPage } from './pages/Personas'
import { JourneysPage } from './pages/Journeys'
import { ChatPage } from './pages/Chat'
import { NewsPage } from './pages/News'
import { DashboardPage } from './pages/Dashboard'

export default function App() {
  return (
    <>
      <KeysIntro />
      <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route element={<Layout />}>
        <Route path="/input/files" element={<FilesPage />} />
        <Route path="/input/connections" element={<ConnectionsPage />} />
        <Route path="/input/web" element={<WebPage />} />
        <Route path="/documents/library" element={<LibraryPage />} />
        <Route path="/documents/zones" element={<KnowledgeZonesPage />} />
        <Route path="/documents/personas" element={<PersonasPage />} />
        <Route path="/documents/journeys" element={<JourneysPage />} />
        <Route path="/insights/chat" element={<ChatPage />} />
        <Route path="/insights/news" element={<NewsPage />} />
        <Route path="/insights/dashboard" element={<DashboardPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
    </>
  )
}
