
import { useState } from 'react'
import './EmployeeAvailability.css'

function EmployeeAvailability({
  employees = [],
  availability = [],
  onSaveAvailability,
  onDeleteAvailability,
}) {
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [weeklyOff, setWeeklyOff] = useState('Sunday')

  const weekDays = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ]

  async function handleSubmit(event) {
    event.preventDefault()

    if (!selectedEmployee) {
      alert('Please select an employee.')
      return
    }

    const employee = employees.find(
      (item) => item.id === selectedEmployee
    )

    if (!employee) return

    const existingRecord = availability.some(
      (item) => item.employeeId === selectedEmployee
    )

    try {
      await onSaveAvailability({
        employeeId: employee.id,
        employeeName: employee.name,
        weeklyOff,
      })

      alert(
        existingRecord
          ? 'Weekly off updated successfully.'
          : 'Weekly off assigned successfully.'
      )

      setSelectedEmployee('')
      setWeeklyOff('Sunday')
    } catch (error) {
      alert(error.message)
    }
  }

  async function handleDelete(employeeId) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this weekly off?'
    )

    if (!confirmDelete) return

    try {
      await onDeleteAvailability(employeeId)
      alert('Weekly off deleted successfully.')
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <section className="availability-section">
      <h2>Employee Availability & Weekly Offs</h2>
      <p>Assign one weekly off day to each employee.</p>

      <form className="availability-form" onSubmit={handleSubmit}>
        <label>
          Select Employee
          <select
            value={selectedEmployee}
            onChange={(event) =>
              setSelectedEmployee(event.target.value)
            }
            required
          >
            <option value="">Choose Employee</option>
            {employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.name} ({employee.id})
              </option>
            ))}
          </select>
        </label>

        <label>
          Weekly Off
          <select
            value={weeklyOff}
            onChange={(event) => setWeeklyOff(event.target.value)}
          >
            {weekDays.map((day) => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </select>
        </label>

        <button type="submit">Save Weekly Off</button>
      </form>

      <div className="availability-list">
        <h3>Assigned Weekly Offs</h3>

        {availability.length === 0 ? (
          <p>No weekly offs assigned yet.</p>
        ) : (
          availability.map((item) => (
            <div className="availability-item" key={item.employeeId}>
              <div>
                <strong>{item.employeeName}</strong>
                <p>{item.employeeId}</p>
                <p>Weekly Off: {item.weeklyOff}</p>
              </div>

              <button
                type="button"
                onClick={() => handleDelete(item.employeeId)}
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

export default EmployeeAvailability
