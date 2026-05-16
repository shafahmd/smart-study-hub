// pages/TasksPage.jsx
// Full CRUD interface for Tasks with status/priority filters

import { useState, useEffect } from 'react'
import { getTasks, createTask, updateTask, deleteTask } from '../services/api'
import { getSubjects } from '../services/api'

const EMPTY_FORM = { title: '', description: '', subject: '', deadline: '', priority: 'medium', status: 'pending' }

export default function TasksPage() {
  const [tasks,    setTasks]    = useState([])
  const [subjects, setSubjects] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [filter,   setFilter]   = useState({ status: '', priority: '' })
  const [showModal, setShowModal] = useState(false)
  const [editing,   setEditing]   = useState(null)
  const [form,      setForm]      = useState(EMPTY_FORM)

  useEffect(() => {
    fetchSubjects()
    fetchTasks()
  }, [])

  useEffect(() => { fetchTasks() }, [filter])

  const fetchSubjects = async () => {
    const res = await getSubjects()
    setSubjects(res.data.data)
  }

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const params = {}
      if (filter.status)   params.status   = filter.status
      if (filter.priority) params.priority = filter.priority
      const res = await getTasks(params)
      setTasks(res.data.data)
    } catch {
      setTasks([])
    } finally {
      setLoading(false)
    }
  }

  const openCreate = () => { setEditing(null); setForm(EMPTY_FORM); setShowModal(true) }
  const openEdit   = (t)  => {
    setEditing(t)
    setForm({
      title: t.title, description: t.description,
      subject: t.subject?._id || '',
      deadline: t.deadline ? t.deadline.slice(0, 10) : '',
      priority: t.priority, status: t.status
    })
    setShowModal(true)
  }
  const closeModal = () => setShowModal(false)
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      editing ? await updateTask(editing._id, form) : await createTask(form)
      fetchTasks()
      closeModal()
    } catch (err) {
      alert(err.response?.data?.message || 'Something went wrong')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this task?')) return
    await deleteTask(id)
    setTasks(tasks.filter(t => t._id !== id))
  }

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-GB') : '—'
  const isOverdue  = (d) => d && new Date(d) < new Date()

  return (
    <div>
      <div className="page-header">
        <h2>✅ Tasks</h2>
        <button className="btn btn-primary" onClick={openCreate}>+ Add Task</button>
      </div>

      {/* ── Filters ── */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        <select value={filter.status} onChange={e => setFilter({...filter, status: e.target.value})} style={{ padding: '0.4rem 0.75rem', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.875rem' }}>
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <select value={filter.priority} onChange={e => setFilter({...filter, priority: e.target.value})} style={{ padding: '0.4rem 0.75rem', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.875rem' }}>
          <option value="">All priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        {(filter.status || filter.priority) && (
          <button className="btn btn-secondary btn-sm" onClick={() => setFilter({status:'',priority:''})}>Clear filters</button>
        )}
      </div>

      {loading ? <div className="loading">Loading tasks...</div> : tasks.length === 0 ? (
        <div className="empty"><strong>No tasks found</strong><p>Add a task or adjust your filters.</p></div>
      ) : (
        <div className="card-grid">
          {tasks.map(t => (
            <div key={t._id} className="card">
              <div className="card-title">{t.title}</div>
              <div className="card-meta">{t.subject?.name || '—'} · {t.subject?.code || ''}</div>
              <div style={{ fontSize: '0.82rem', marginBottom: '6px' }}>
                📅 <span style={{ color: isOverdue(t.deadline) && t.status !== 'done' ? '#ef4444' : '#475569' }}>
                  {formatDate(t.deadline)}{isOverdue(t.deadline) && t.status !== 'done' ? ' ⚠️ Overdue' : ''}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                <span className={`badge badge-${t.priority}`}>{t.priority}</span>
                <span className={`badge badge-${t.status}`}>{t.status}</span>
              </div>
              {t.description && <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '8px' }}>{t.description}</p>}
              <div className="card-actions">
                <button className="btn btn-secondary btn-sm" onClick={() => openEdit(t)}>Edit</button>
                <button className="btn btn-danger btn-sm"    onClick={() => handleDelete(t._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>{editing ? 'Edit Task' : 'Add New Task'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title *</label>
                <input name="title" value={form.title} onChange={handleChange} required placeholder="e.g. REST API Assignment" />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea name="description" value={form.description} onChange={handleChange} placeholder="Optional details..." />
              </div>
              <div className="form-group">
                <label>Subject *</label>
                <select name="subject" value={form.subject} onChange={handleChange} required>
                  <option value="">-- Select subject --</option>
                  {subjects.map(s => <option key={s._id} value={s._id}>{s.name} ({s.code})</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Deadline *</label>
                <input name="deadline" type="date" value={form.deadline} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Priority</label>
                <select name="priority" value={form.priority} onChange={handleChange}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select name="status" value={form.status} onChange={handleChange}>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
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
