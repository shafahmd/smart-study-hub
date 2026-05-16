// App.jsx — Root component with routing and sidebar navigation

import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import SubjectsPage from './pages/SubjectsPage'
import TasksPage    from './pages/TasksPage'
import NotesPage    from './pages/NotesPage'

export default function App() {
  return (
    <BrowserRouter>
      <div className="layout">

        {/* ── Sidebar ── */}
        <aside className="sidebar">
          <h1>📚 Study Hub</h1>
          <nav>
            <NavLink to="/subjects" className={({ isActive }) => isActive ? 'active' : ''}>
              📖 Subjects
            </NavLink>
            <NavLink to="/tasks" className={({ isActive }) => isActive ? 'active' : ''}>
              ✅ Tasks
            </NavLink>
            <NavLink to="/notes" className={({ isActive }) => isActive ? 'active' : ''}>
              📝 Notes
            </NavLink>
          </nav>
        </aside>

        {/* ── Main content ── */}
        <main className="main">
          <Routes>
            <Route path="/"         element={<SubjectsPage />} />
            <Route path="/subjects" element={<SubjectsPage />} />
            <Route path="/tasks"    element={<TasksPage />} />
            <Route path="/notes"    element={<NotesPage />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  )
}
