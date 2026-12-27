import React, { useState, useEffect } from 'react'
import { supabase } from '../../backend/supabaseClient'

const ADMIN_USERNAME = import.meta.env.VITE_ADMIN_USERNAME
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD

export default function Admin() {
  const [authed, setAuthed] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')

  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      setAuthed(true)
      setLoginError('')
    } else {
      setLoginError('Invalid username or password')
    }
  }

  const fetchSubmissions = async () => {
    setLoading(true)
    setError('')
    const { data, error } = await supabase
      .from('contact_submissions')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) {
      console.error('Fetch error:', error)
      setError(error.message)
    } else {
      setSubmissions(data || [])
    }
    setLoading(false)
  }

  useEffect(() => {
    if (authed) fetchSubmissions()
  }, [authed])

  const markAsRead = async (id) => {
    const { error } = await supabase
      .from('contact_submissions')
      .update({ is_read: true })
      .eq('id', id)
    if (error) {
      console.error('Mark as read error:', error)
    } else {
      setSubmissions(prev => prev.map(s => s.id === id ? { ...s, is_read: true } : s))
    }
  }

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-24">
        <div className="bg-white shadow rounded-xl p-8 w-full max-w-sm">
          <h1 className="text-2xl font-bold mb-6 text-center">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                required
              />
            </div>
            {loginError && (
              <p className="text-sm text-red-600">{loginError}</p>
            )}
            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-brand-600 text-white font-medium hover:bg-brand-700 transition-colors"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    )
  }

  const today = new Date().toDateString()
  const todayCount = submissions.filter(s => new Date(s.created_at).toDateString() === today).length
  const totalCount = submissions.length
  const unreadCount = submissions.filter(s => !s.is_read).length

  if (loading) return <div className="p-8 text-center pt-24">Loading...</div>

  return (
    <div className="max-w-7xl mx-auto p-6 pt-24">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white shadow rounded-xl p-6">
          <p className="text-sm text-gray-500">Total Messages</p>
          <p className="text-3xl font-bold">{totalCount}</p>
        </div>
        <div className="bg-white shadow rounded-xl p-6">
          <p className="text-sm text-gray-500">Today's Messages</p>
          <p className="text-3xl font-bold">{todayCount}</p>
        </div>
        <div className="bg-white shadow rounded-xl p-6">
          <p className="text-sm text-gray-500">New (Unread)</p>
          <p className="text-3xl font-bold">{unreadCount}</p>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700">
          {error}
        </div>
      )}

      <div className="bg-white shadow rounded-xl overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Service</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Message</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {submissions.map((s) => (
              <tr key={s.id} className={s.is_read ? '' : 'bg-gray-200'}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(s.created_at).toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{s.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{s.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{s.phone}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{s.service || '—'}</td>
                <td className="px-6 py-4 text-sm text-gray-500 max-w-md whitespace-pre-wrap break-words">{s.message}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {s.is_read ? (
                    <span className="text-green-600 font-medium">Read</span>
                  ) : (
                    <div className="flex flex-col items-start gap-1">
                      <span className="inline-block px-2 py-0.5 rounded text-xs font-semibold bg-yellow-200 text-yellow-800">Unread</span>
                      <button
                        onClick={() => markAsRead(s.id)}
                        className="px-3 py-1 rounded-md bg-brand-600 text-white text-xs font-medium hover:bg-brand-700 transition-colors"
                      >
                        Mark as Read
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {submissions.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-gray-500">No submissions yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}