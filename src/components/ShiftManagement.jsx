
import { useState, useEffect } from 'react'
import './ShiftManagement.css'

const API_URL = `${import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000'}/api/shifts`

function formatTime(time) {
  if (!time) return ''

  const [hours, minutes] = time.split(':')
  const hour = Number(hours)
  const period = hour >= 12 ? 'PM' : 'AM'
  const formattedHour = hour % 12 || 12

  return `${String(formattedHour).padStart(2, '0')}:${minutes} ${period}`
}

function ShiftManagement({ shifts = [], setShifts }) {
  const [shiftName, setShiftName] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    async function loadShifts() {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Unable to load shifts')
        }

        const data = await response.json()
        setShifts(data)
      } catch (error) {
        console.error('Error loading shifts:', error)
      }
    }

    loadShifts()
  }, [setShifts])

  function resetForm() {
    setShiftName('')
    setStartTime('')
    setEndTime('')
    setEditingId(null)
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!shiftName.trim() || !startTime || !endTime) {
      alert('Please fill in all shift details.')
      return
    }

    const shiftData = {
      name: shiftName.trim(),
      startTime,
      endTime,
    }

    try {
      const isEditing = editingId !== null

      const response = await fetch(
        isEditing ? `${API_URL}/${editingId}` : API_URL,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(shiftData),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Unable to save shift')
      }

      if (isEditing) {
        setShifts((previousShifts) =>
          previousShifts.map((shift) =>
            shift.id === editingId
              ? { ...shift, ...shiftData }
              : shift
          )
        )
      } else {
        setShifts((previousShifts) => [
          ...previousShifts,
          {
            id: data.id,
            ...shiftData,
          },
        ])
      }

      resetForm()
    } catch (error) {
      alert(error.message)
    }
  }

  function handleEdit(shift) {
    setShiftName(shift.name)
    setStartTime(shift.startTime)
    setEndTime(shift.endTime)
    setEditingId(shift.id)
  }

  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this shift?'
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Unable to delete shift')
      }

      setShifts((previousShifts) =>
        previousShifts.filter((shift) => shift.id !== id)
      )

      if (editingId === id) {
        resetForm()
      }
    } catch (error) {
      alert(error.message)
    }
  }

  function handleCancelEdit() {
    resetForm()
  }

  return (
    <section className="shift-section">
      <h2>Shift Management</h2>
      <p>Create and manage employee shifts and timings.</p>

      <form className="shift-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Shift Name"
          value={shiftName}
          onChange={(event) => setShiftName(event.target.value)}
          required
        />

        <label>
          Start Time
          <input
            type="time"
            value={startTime}
            onChange={(event) => setStartTime(event.target.value)}
            required
          />
        </label>

        <label>
          End Time
          <input
            type="time"
            value={endTime}
            onChange={(event) => setEndTime(event.target.value)}
            required
          />
        </label>

        <button type="submit">
          {editingId !== null ? 'Update Shift' : '+ Add Shift'}
        </button>

        {editingId !== null && (
          <button type="button" onClick={handleCancelEdit}>
            Cancel Edit
          </button>
        )}
      </form>

      <div className="shift-list">
        {shifts.length === 0 ? (
          <p>No shifts created yet.</p>
        ) : (
          shifts.map((shift) => (
            <div className="shift-item" key={shift.id}>
              <h3>{shift.name}</h3>

              <p>Start: {formatTime(shift.startTime)}</p>
              <p>End: {formatTime(shift.endTime)}</p>

              <button
                type="button"
                onClick={() => handleEdit(shift)}
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => handleDelete(shift.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default ShiftManagement
