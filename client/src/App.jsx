
import { useCallback, useEffect, useState } from 'react'
import {
  getApplications,
  getDashboardStats,
  createApplication,
  updateApplication,
  deleteApplication,
} from './services/applicationService'
import './App.css'

const statuses = [
  'All statuses',
  'Applied',
  'Assessment',
  'Interview',
  'Offer',
  'Rejected',
]

const applicationStatuses = statuses.slice(1)

const emptyForm = {
  company: '',
  role: '',
  location: '',
  status: 'Applied',
  interviewDate: '',
  jobUrl: '',
  notes: '',
}

function App() {
  const [applications, setApplications] = useState([])
  const [stats, setStats] = useState({
    total: 0,
    applied: 0,
    assessment: 0,
    interview: 0,
    offer: 0,
    rejected: 0,
  })

  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')

  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')
  const [toast, setToast] = useState('')

  // Fetch applications from the backend
  const loadApplications = useCallback(async () => {
    try {
      // setLoading(true)
      setError('')

      const result = await getApplications({
    search: debouncedSearch,
    status: statusFilter === 'All statuses' ? '' : statusFilter,
})

      setApplications(result.data || [])
    } catch (err) {
      setError(err.message || 'Unable to load applications')
    } finally {
      setLoading(false)
    }
  }, [debouncedSearch, statusFilter])

  // Fetch dashboard statistics
  const loadStats = useCallback(async () => {
    try {
      const result = await getDashboardStats()
      setStats(result.data)
    } catch (err) {
      setError(err.message || 'Unable to load dashboard statistics')
    }
  }, [])
  useEffect(() => {
    const timer = setTimeout(() => {
        setDebouncedSearch(search)
    }, 400)

    return () => clearTimeout(timer)
}, [search])
  useEffect(() => {
    loadApplications()
  }, [loadApplications])

  useEffect(() => {
    loadStats()
  }, [loadStats])

  // Open the form for a new application
  const openAddForm = () => {
    setEditingId(null)
    setFormData(emptyForm)
    setFormError('')
    setShowForm(true)
  }

  // Open the form with the selected application's details
  const openEditForm = (application) => {
    setEditingId(application._id)
    setFormData({
  company: application.company || '',
  role: application.role || '',
  location: application.location || '',
  status: application.status || 'Applied',
  interviewDate: application.interviewDate
    ? new Date(application.interviewDate).toISOString().slice(0, 10)
    : '',
  jobUrl: application.jobUrl || '',
  notes: application.notes || '',
})
    setFormError('')
    setShowForm(true)
  }

  // Update form fields
  const handleInputChange = (event) => {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  // Close and reset the form
  const closeForm = () => {
    if (saving) return

    setShowForm(false)
    setEditingId(null)
    setFormData(emptyForm)
    setFormError('')
  }

  // Create or update an application
  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      setSaving(true)
      setFormError('')

      const applicationData = {
    company: formData.company.trim(),
    role: formData.role.trim(),
    location: formData.location.trim(),
    status: formData.status,
    jobUrl: formData.jobUrl.trim() || null,
    notes: formData.notes.trim() || null,
}

if (formData.interviewDate) {
    applicationData.interviewDate = formData.interviewDate
}

      if (editingId) {
        await updateApplication(editingId, applicationData)
      } else {
        await createApplication(applicationData)
      }
      setToast(
    editingId
        ? 'Application updated successfully!'
        : 'Application added successfully!'
)
      setShowForm(false)
      setEditingId(null)
      setFormData(emptyForm)

      await Promise.all([
        loadApplications(),
        loadStats(),
      ])
    } catch (err) {
      setFormError(err.message || 'Unable to save application')
    } finally {
      setSaving(false)
    }
  }

  // Delete an application
  const handleDelete = async (application) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the application for ${application.company}?`
    )

    if (!confirmed) return

    try {
      setDeletingId(application._id)
      setError('')

      await deleteApplication(application._id)
      setToast('Application deleted successfully!')

      await Promise.all([
        loadApplications(),
        loadStats(),
      ])
    } catch (err) {
      setError(err.message || 'Unable to delete application')
    } finally {
      setDeletingId(null)
    }
  }

  const formatDate = (date) => {
    if (!date) return '—'

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">P</div>
          <span>PlaceTrack</span>
        </div>

        <div className="sidebar-section-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          <a className="nav-link active" href="#dashboard">
            <span className="nav-icon">▦</span>
            Dashboard
          </a>

          <a className="nav-link" href="#applications">
            <span className="nav-icon">▤</span>
            Applications
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon">?</div>
            <div>
              <strong>Stay organized</strong>
              <p>Keep your job search on track.</p>
            </div>
          </div>

          <div className="profile">
            <div className="profile-avatar">M</div>
            <div className="profile-info">
              <strong>My Workspace</strong>
              <span>Job seeker</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> Dashboard
          </div>

          <div className="topbar-right">
            <span className="topbar-date">Placement tracker</span>
            <div className="topbar-avatar">M</div>
          </div>
        </header>

        <div className="page-content">
          {toast && (
    <div className="success-toast">
        <span>{toast}</span>
        <button onClick={() => setToast('')}>×</button>
    </div>
)}
          <section className="page-heading">
            <div>
              <p className="eyebrow">OVERVIEW</p>
              <h1>Dashboard</h1>
              <p className="page-subtitle">
                Keep track of your job applications and progress.
              </p>
            </div>

            <button className="primary-button" onClick={openAddForm}>
              <span>＋</span> New application
            </button>
          </section>

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <span>Total applications</span>
                <span className="stat-icon navy-icon">▤</span>
              </div>
              <div className="stat-value">{stats.total}</div>
              <p className="stat-caption">Applications tracked</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Applied</span>
                <span className="stat-icon blue-icon">↗</span>
              </div>
              <div className="stat-value">{stats.applied}</div>
              <p className="stat-caption">Awaiting a response</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Interviews</span>
                <span className="stat-icon amber-icon">◷</span>
              </div>
              <div className="stat-value">{stats.interview}</div>
              <p className="stat-caption">Interview stage</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Offers</span>
                <span className="stat-icon green-icon">✓</span>
              </div>
              <div className="stat-value">{stats.offer}</div>
              <p className="stat-caption">Offers received</p>
            </div>
          </section>

          <section className="applications-panel" id="applications">
            <div className="panel-heading">
              <div>
                <h2>Recent applications</h2>
                <p>Manage and monitor the jobs you've applied for.</p>
              </div>

              <span className="record-count">
                {applications.length} records
              </span>
            </div>

            <div className="table-toolbar">
              <div className="search-box">
                <span className="search-icon">⌕</span>
                <input
                  type="text"
                  placeholder="Search company or role..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <select
                className="filter-select"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <div className="error-message">
                {error}
                <button onClick={() => {
                  loadApplications()
                  loadStats()
                }}>
                  Retry
                </button>
              </div>
            )}

            <div className="table-wrapper">
              <table className="applications-table">
                <thead>
                  <tr>
                    <th>COMPANY</th>
<th>ROLE</th>
<th>LOCATION</th>
<th>APPLIED DATE</th>
<th>INTERVIEW DATE</th>
<th>JOB POSTING</th>
<th>NOTES</th>
<th>STATUS</th>
<th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="9" className="table-message">
                        Loading applications...
                      </td>
                    </tr>
                  ) : applications.length === 0 ? (
    <tr>
        <td colSpan="9" className="table-message">
            <div className="empty-state">
                <div className="empty-state-icon">▤</div>

                <h3>
                    {search || statusFilter !== 'All statuses'
                        ? 'No matching applications'
                        : 'No applications yet'}
                </h3>

                <p>
                    {search || statusFilter !== 'All statuses'
                        ? 'Try changing your search or status filter.'
                        : 'Start tracking your job applications in one place.'}
                </p>

                {search || statusFilter !== 'All statuses' ? (
                    <button
                        className="secondary-button"
                        onClick={() => {
                            setSearch('')
                            setStatusFilter('All statuses')
                        }}
                    >
                        Clear filters
                    </button>
                ) : (
                    <button
                        className="primary-button"
                        onClick={openAddForm}
                    >
                        + Add your first application
                    </button>
                )}
            </div>
        </td>
    </tr>
) : (
                    applications.map((application) => (
                      <tr key={application._id}>
                        <td>
                          <div className="company-cell">
                            <div className="company-avatar">
                              {application.company?.charAt(0).toUpperCase()}
                            </div>
                            <strong>{application.company}</strong>
                          </div>
                        </td>

                        <td>{application.role}</td>
<td>{application.location || '—'}</td>
<td>{formatDate(application.appliedDate)}</td>

<td>{formatDate(application.interviewDate)}</td>

<td>
  {application.jobUrl ? (
    <a
      className="job-link"
      href={application.jobUrl}
      target="_blank"
      rel="noreferrer"
    >
      View job ↗
    </a>
  ) : (
    '—'
  )}
</td>

<td>
  {application.notes ? (
    <span
      className="notes-preview"
      title={application.notes}
    >
      {application.notes}
    </span>
  ) : (
    '—'
  )}
</td>

                        <td>
                          <span
                            className={`status-badge status-${application.status.toLowerCase()}`}
                          >
                            <span className="status-dot"></span>
                            {application.status}
                          </span>
                        </td>

                        <td>
                          <div className="action-buttons">
                            <button
                              className="edit-button"
                              onClick={() => openEditForm(application)}
                              title="Edit application"
                            >
                              Edit
                            </button>

                            <button
                              className="delete-button"
                              onClick={() => handleDelete(application)}
                              disabled={deletingId === application._id}
                              title="Delete application"
                            >
                              {deletingId === application._id
                                ? 'Deleting...'
                                : 'Delete'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <footer className="page-footer">
            <span>PlaceTrack</span>
            <span>Stay focused. Keep moving forward.</span>
          </footer>
        </div>
      </main>

      {showForm && (
        <div className="modal-backdrop" onClick={closeForm}>
          <div
            className="application-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <h2>
                  {editingId ? 'Edit application' : 'Add application'}
                </h2>
                <p>
                  {editingId
                    ? 'Update the details of this application.'
                    : "Enter the details of the job you're tracking."}
                </p>
              </div>

              <button
                className="close-button"
                onClick={closeForm}
                disabled={saving}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>
                Company name
                <input
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  placeholder="e.g. Google"
                  required
                />
              </label>

              <label>
                Job role
                <input
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  placeholder="e.g. Software Engineer"
                  required
                />
              </label>

              <label>
                Location
                <input
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="e.g. Hyderabad"
                />
              </label>

              <label>
                Application status
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="form-status-select"
                >
                  {applicationStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
              <label>
  Interview date
  <input
    type="date"
    name="interviewDate"
    value={formData.interviewDate}
    onChange={handleInputChange}
  />
</label>

<label>
  Job posting URL
  <input
    type="url"
    name="jobUrl"
    value={formData.jobUrl}
    onChange={handleInputChange}
    placeholder="https://company.com/careers/job"
  />
</label>

<label>
  Notes
  <textarea
    name="notes"
    value={formData.notes}
    onChange={handleInputChange}
    placeholder="Add recruiter details, assessment dates, or follow-up reminders..."
    rows="3"
  />
</label>
              {formError && (
                <p className="form-error">{formError}</p>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeForm}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving
                    ? 'Saving...'
                    : editingId
                      ? 'Update application'
                      : 'Save application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
