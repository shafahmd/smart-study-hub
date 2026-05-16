// pages/SubjectsPage.jsx
// Full CRUD interface for Subjects

import { useState, useEffect } from 'react'
import { getSubjects, createSubject, updateSubject, deleteSubject } from '../services/api'

const EMPTY_FORM = { name: '', code: '', lecturer: '', credits: 3, semester: 'Semester 1' }
const SEMESTERS  = ['Semester 1','Semester 2','Semester 3','Semester 4',
                    'Semester 5','Semester 6','Semester 7','Semester 8']

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editing,   setEditing]   = useState(null)   // null = creating, object = editing
  const [form,      setForm]      = useState(EMPTY_FORM)

  // Load subjects when the page mounts
  useEffect(() => { fetchSubjects() }, [])

  const fetchSubjects = async () => {
    try {
      setLoading(true)
      const res = await getSubjects()
      setSubjects(res.data.data)
    } catch {
      setError('Failed to load subjects')
    } finally {
      setLoading(false)
    }
  }

  const openCreate = () => { setEditing(null); setForm(EMPTY_FORM); setShowModal(true) }
  const openEdit   = (s)  => { setEditing(s);  setForm({ name: s.name, code: s.code, lecturer: s.lecturer, credits: s.credits, semester: s.semester }); setShowModal(true) }
  const closeModal = ()   => setShowModal(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editing) {
        await updateSubject(editing._id, form)
      } else {
        await createSubject(form)
      }
      fetchSubjects()
      closeModal()
    } catch (err) {
      alert(err.response?.data?.message || 'Something went wrong')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this subject?')) return
    try {
      await deleteSubject(id)
      setSubjects(subjects.filter(s => s._id !== id))
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed')
    }
  }

  if (loading) return <div className="loading">Loading subjects...</div>
  if (error)   return <div className="error">{error}</div>

  return (
    <div>
      <div className="page-header">
        <h2>📖 Subjects</h2>
        <button className="btn btn-primary" onClick={openCreate}>+ Add Subject</button>
      </div>

      {subjects.length === 0 ? (
        <div className="empty"><strong>No subjects yet</strong><p>Click "Add Subject" to get started.</p></div>
      ) : (
        <div className="card-grid">
          {subjects.map(s => (
            <div key={s._id} className="card">
              <div className="card-title">{s.name}</div>
              <div className="card-meta">{s.code} · {s.semester}</div>
              <div style={{ fontSize: '0.85rem', color: '#475569' }}>
                👨‍🏫 {s.lecturer || 'TBA'} &nbsp;|&nbsp; {s.credits} credits
              </div>
              <div className="card-actions">
                <button className="btn btn-secondary btn-sm" onClick={() => openEdit(s)}>Edit</button>
                <button className="btn btn-danger btn-sm"    onClick={() => handleDelete(s._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Create / Edit Modal ── */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>{editing ? 'Edit Subject' : 'Add New Subject'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Subject Name *</label>
                <input name="name" value={form.name} onChange={handleChange} required placeholder="e.g. Web Services and Technology" />
              </div>
              <div className="form-group">
                <label>Subject Code *</label>
                <input name="code" value={form.code} onChange={handleChange} required placeholder="e.g. IT2234" />
              </div>
              <div className="form-group">
                <label>Lecturer</label>
                <input name="lecturer" value={form.lecturer} onChange={handleChange} placeholder="Lecturer name" />
              </div>
              <div className="form-group">
                <label>Credits</label>
                <input name="credits" type="number" min="1" max="6" value={form.credits} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Semester *</label>
                <select name="semester" value={form.semester} onChange={handleChange}>
                  {SEMESTERS.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
