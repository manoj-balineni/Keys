import type { LucideIcon } from 'lucide-react'
import {
  BarChart3,
  BookOpen,
  FileText,
  Globe2,
  Layers3,
  Link2,
  MessageSquare,
  Newspaper,
  Route,
  Sparkles,
  Upload,
  Users,
} from 'lucide-react'

export type ModuleId = 'input' | 'documents' | 'insights'

export type NavItem = {
  id: string
  label: string
  path: string
  icon: LucideIcon
}

export const modules: {
  id: ModuleId
  label: string
  hint: string
  defaultPath: string
  icon: LucideIcon
}[] = [
  {
    id: 'input',
    label: 'Input',
    hint: 'Bring research in',
    defaultPath: '/input/files',
    icon: Upload,
  },
  {
    id: 'documents',
    label: 'Documents',
    hint: 'Organize the library',
    defaultPath: '/documents/library',
    icon: BookOpen,
  },
  {
    id: 'insights',
    label: 'Insights',
    hint: 'Ask and discover',
    defaultPath: '/insights/chat',
    icon: Sparkles,
  },
]

export const sideNav: Record<ModuleId, NavItem[]> = {
  input: [
    { id: 'files', label: 'Files', path: '/input/files', icon: FileText },
    { id: 'connections', label: 'Connections', path: '/input/connections', icon: Link2 },
    { id: 'web', label: 'Web', path: '/input/web', icon: Globe2 },
  ],
  documents: [
    { id: 'library', label: 'Library', path: '/documents/library', icon: BookOpen },
    { id: 'zones', label: 'Knowledge Zones', path: '/documents/zones', icon: Layers3 },
    { id: 'personas', label: 'Personas', path: '/documents/personas', icon: Users },
    { id: 'journeys', label: 'Journeys', path: '/documents/journeys', icon: Route },
  ],
  insights: [
    { id: 'chat', label: 'Chat', path: '/insights/chat', icon: MessageSquare },
    { id: 'news', label: 'News', path: '/insights/news', icon: Newspaper },
    { id: 'dashboard', label: 'Dashboard', path: '/insights/dashboard', icon: BarChart3 },
  ],
}

export function moduleFromPath(pathname: string): ModuleId {
  if (pathname.startsWith('/documents')) return 'documents'
  if (pathname.startsWith('/insights')) return 'insights'
  return 'input'
}

export function moduleStepIndex(id: ModuleId): number {
  return modules.findIndex((m) => m.id === id)
}
