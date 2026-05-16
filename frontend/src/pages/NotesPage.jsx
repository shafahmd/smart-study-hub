// pages/NotesPage.jsx
// Full CRUD interface for Study Notes

import { useState, useEffect } from 'react'
import { getNotes, createNote, updateNote, deleteNote } from '../services/api'
import { getSubjects } from '../services/api'

const EMPTY_FORM = { title: '', content: '', subject: '', tags: '' }

export default function NotesPage() {
  const [notes,    setNotes]    = useState([])
  const [subjects, setSubjects] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing,   setEditing]   = useState(null)
  const [form,      setForm]      = useState(EMPTY_FORM)

  useEffect(() => { fetchSubjects(); fetchNotes() }, [])

  const fetchSubjects = async () => {
    const res = await getSubjects()
    setSubjects(res.data.data)
  }

  const fetchNotes = async () => {
    try {
      setLoading(true)
      const res = await getNotes()
      setNotes(res.data.data)
    } catch {
      setNotes([])
    } finally {
      setLoading(false)
    }
  }

  const openCreate = () => { setEditing(null); setForm(EMPTY_FORM); setShowModal(true) }
  const openEdit   = (n)  => {
    setEditing(n)
    setForm({ title: n.title, content: n.content, subject: n.subject?._id || '', tags: n.tags.join(', ') })
    setShowModal(true)
  }
  const closeModal  = () => setShowModal(false)
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Convert comma-separated tags string to array
    const payload = { ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) }
    try {
      editing ? await updateNote(editing._id, payload) : await createNote(payload)
      fetchNotes()
      closeModal()
    } catch (err) {
      alert(err.response?.data?.message || 'Something went wrong')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this note?')) return
    await deleteNote(id)
    setNotes(notes.filter(n => n._id !== id))
  }

  return (
    <div>
      <div className="page-header">
        <h2>📝 Notes</h2>
        <button className="btn btn-primary" onClick={openCreate}>+ Add Note</button>
      </div>

      {loading ? <div className="loading">Loading notes...</div> : notes.length === 0 ? (
        <div className="empty"><strong>No notes yet</strong><p>Click "Add Note" to start building your study notes.</p></div>
      ) : (
        <div className="card-grid">
          {notes.map(n => (
            <div key={n._id} className="card">
              <div className="card-title">{n.title}</div>
              <div className="card-meta">{n.subject?.name || '—'} · {n.subject?.code || ''}</div>
              <p style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '8px', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {n.content}
              </p>
              {n.tags.length > 0 && (
                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                  {n.tags.map(tag => (
                    <span key={tag} style={{ background: '#ede9fe', color: '#5b21b6', fontSize: '0.75rem', padding: '2px 8px', borderRadius: '12px' }}>
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
              <div className="card-actions">
                <button className="btn btn-secondary btn-sm" onClick={() => openEdit(n)}>Edit</button>
                <button className="btn btn-danger btn-sm"    onClick={() => handleDelete(n._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>{editing ? 'Edit Note' : 'Add New Note'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title *</label>
                <input name="title" value={form.title} onChange={handleChange} required placeholder="e.g. HTTP Methods Summary" />
              </div>
              <div className="form-group">
                <label>Subject *</label>
                <select name="subject" value={form.subject} onChange={handleChange} required>
                  <option value="">-- Select subject --</option>
                  {subjects.map(s => <option key={s._id} value={s._id}>{s.name} ({s.code})</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Content *</label>
                <textarea name="content" value={form.content} onChange={handleChange} required placeholder="Your study notes..." style={{ minHeight: '120px' }} />
              </div>
              <div className="form-group">
                <label>Tags (comma separated)</label>
                <input name="tags" value={form.tags} onChange={handleChange} placeholder="e.g. REST, HTTP, Express" />
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Save Note'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
