// services/api.js
// Central place for all API calls — uses axios to talk to the backend

import axios from 'axios'

// Base URL — in dev, Vite proxies /api to http://localhost:5000
const API = axios.create({ baseURL: '/api' })

// ── Subjects ──────────────────────────────────────────────
export const getSubjects    = ()       => API.get('/subjects')
export const getSubject     = (id)     => API.get(`/subjects/${id}`)
export const createSubject  = (data)   => API.post('/subjects', data)
export const updateSubject  = (id, data) => API.put(`/subjects/${id}`, data)
export const deleteSubject  = (id)     => API.delete(`/subjects/${id}`)

// ── Tasks ─────────────────────────────────────────────────
export const getTasks       = (params) => API.get('/tasks', { params }) // supports ?status= ?priority=
export const getTask        = (id)     => API.get(`/tasks/${id}`)
export const createTask     = (data)   => API.post('/tasks', data)
export const updateTask     = (id, data) => API.put(`/tasks/${id}`, data)
export const deleteTask     = (id)     => API.delete(`/tasks/${id}`)

// ── Notes ─────────────────────────────────────────────────
export const getNotes       = ()       => API.get('/notes')
export const getNote        = (id)     => API.get(`/notes/${id}`)
export const createNote     = (data)   => API.post('/notes', data)
export const updateNote     = (id, data) => API.put(`/notes/${id}`, data)
export const deleteNote     = (id)     => API.delete(`/notes/${id}`)
