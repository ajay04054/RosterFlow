
import { useState, useEffect } from 'react'
import './RosterScheduling.css'

const API_URL = `${import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000'}/api/rosters`

function RosterScheduling({
  employees = [],
  shifts = [],
  leaves = [],
  coverageRules = [],
  availability = [],
  brandCalendars = {},
}) {
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedShift, setSelectedShift] = useState('')
  const [rosterDate, setRosterDate] = useState('')
  const [rosters, setRosters] = useState([])
  const [selectedWeek, setSelectedWeek] = useState('')
  const [selectedMonth, setSelectedMonth] = useState('')

  // Load saved rosters from SQLite
  useEffect(() => {
    async function loadRosters() {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Unable to load rosters')
        }

        const data = await response.json()
        setRosters(data)
      } catch (error) {
        console.error('Error loading rosters:', error)
      }
    }

    loadRosters()
  }, [])

  // Save one roster assignment to SQLite
  async function saveRosterToAPI(roster) {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(roster),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'Unable to save roster')
    }

    return {
      ...roster,
      id: data.id,
    }
  }

  function getShiftRange(date, startTime, endTime) {
    const dayMinutes = Math.floor(
      Date.parse(`${date}T00:00:00Z`) / 60000
    )

    const [startHours, startMinutes] = startTime.split(':').map(Number)
    const [endHours, endMinutes] = endTime.split(':').map(Number)

    const start = dayMinutes + startHours * 60 + startMinutes
    let end = dayMinutes + endHours * 60 + endMinutes

    if (end <= start) {
      end += 24 * 60
    }

    return { start, end }
  }

  function isBrandHoliday(employee, date) {
    const holidays = brandCalendars[employee.brand]?.holidays || []
    return holidays.some((holiday) => holiday.date === date)
  }

  function isEmployeeAvailable(employee, date) {
    if (isBrandHoliday(employee, date)) return false

    const dayName = new Date(
      `${date}T00:00:00`
    ).toLocaleDateString('en-US', { weekday: 'long' })

    const weeklyOff = availability.find(
      (item) => String(item.employeeId) === String(employee.id)
    )

    if (weeklyOff && weeklyOff.weeklyOff === dayName) {
      return false
    }

    const approvedLeave = leaves.some(
      (leave) =>
        leave.employeeName.trim().toLowerCase() ===
          employee.name.trim().toLowerCase() &&
        leave.status === 'Approved' &&
        date >= leave.fromDate &&
        date <= leave.toDate
    )

    return !approvedLeave
  }

  // Check shift overlap and minimum 11-hour rest period
  function hasOverlappingShift(employee, shift, date, currentRosters) {
    const newRange = getShiftRange(
      date,
      shift.startTime,
      shift.endTime
    )

    const minimumRestMinutes = 11 * 60

    return currentRosters.some((roster) => {
      if (String(roster.employeeId) !== String(employee.id)) {
        return false
      }

      const existingRange = getShiftRange(
        roster.date,
        roster.startTime,
        roster.endTime
      )

      let restMinutes

      if (newRange.start >= existingRange.end) {
        restMinutes = newRange.start - existingRange.end
      } else if (existingRange.start >= newRange.end) {
        restMinutes = existingRange.start - newRange.end
      } else {
        restMinutes = 0
      }

      return restMinutes < minimumRestMinutes
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!selectedEmployee || !selectedShift || !rosterDate) {
      alert('Please fill in all fields.')
      return
    }

    const employee = employees.find(
      (item) => String(item.id) === selectedEmployee
    )

    const shift = shifts.find(
      (item) => item.id === Number(selectedShift)
    )

    if (!employee || !shift) return

    if (isBrandHoliday(employee, rosterDate)) {
      alert(
        `${employee.name} cannot be assigned because ${rosterDate} is a public holiday for ${employee.brand}.`
      )
      return
    }

    if (!isEmployeeAvailable(employee, rosterDate)) {
      alert(
        `${employee.name} is unavailable on ${rosterDate} because of a weekly off or approved leave.`
      )
      return
    }

    if (
      hasOverlappingShift(employee, shift, rosterDate, rosters)
    ) {
      alert(
        `${employee.name} has a shift conflict or does not have the required 11-hour rest period.`
      )
      return
    }

    const newRoster = {
      employeeId: employee.id,
      employeeName: employee.name,
      brand: employee.brand,
      process: employee.process,
      pod: employee.pod,
      shiftId: shift.id,
      shiftName: shift.name,
      startTime: shift.startTime,
      endTime: shift.endTime,
      date: rosterDate,
    }

    try {
      const savedRoster = await saveRosterToAPI(newRoster)

      setRosters((previous) => [...previous, savedRoster])
      setSelectedEmployee('')
      setSelectedShift('')
      setRosterDate('')
    } catch (error) {
      alert(error.message)
    }
  }

  // Generate roster for the selected month
  async function handleGenerateMonthlyRoster() {
    if (!selectedMonth) {
      alert('Please select a month.')
      return
    }

    if (coverageRules.length === 0) {
      alert('Please add minimum staffing requirements first.')
      return
    }

    if (employees.length === 0 || shifts.length === 0) {
      alert('Please add employees and shifts first.')
      return
    }

    const [year, month] = selectedMonth.split('-').map(Number)
    const daysInMonth = new Date(year, month, 0).getDate()

    const generatedRosters = [...rosters]
    const assignmentCounts = {}

    employees.forEach((employee) => {
      assignmentCounts[employee.id] = generatedRosters.filter(
        (roster) =>
          String(roster.employeeId) === String(employee.id)
      ).length
    })

    let addedCount = 0
    let shortageCount = 0

    try {
      for (let day = 1; day <= daysInMonth; day++) {
        const date = `${year}-${String(month).padStart(2, '0')}-${String(
          day
        ).padStart(2, '0')}`

        for (const rule of coverageRules) {
          const shift = shifts.find(
            (item) => item.id === Number(rule.shiftId)
          )

          if (!shift) {
            shortageCount++
            continue
          }

          const alreadyAssigned = generatedRosters.filter(
            (roster) =>
              roster.date === date &&
              roster.process === rule.process &&
              Number(roster.shiftId) === shift.id
          ).length

          let required = Math.max(
            0,
            Number(rule.minimumEmployees) - alreadyAssigned
          )

          if (required === 0) continue

          const candidates = employees
            .filter(
              (employee) =>
                employee.process === rule.process &&
                isEmployeeAvailable(employee, date) &&
                !hasOverlappingShift(
                  employee,
                  shift,
                  date,
                  generatedRosters
                )
            )
            .sort(
              (a, b) =>
                assignmentCounts[a.id] - assignmentCounts[b.id]
            )

          for (const employee of candidates) {
            if (required <= 0) break

            const newRoster = {
              employeeId: employee.id,
              employeeName: employee.name,
              brand: employee.brand,
              process: employee.process,
              pod: employee.pod,
              shiftId: shift.id,
              shiftName: shift.name,
              startTime: shift.startTime,
              endTime: shift.endTime,
              date,
            }

            const savedRoster = await saveRosterToAPI(newRoster)

            generatedRosters.push(savedRoster)
            assignmentCounts[employee.id]++
            addedCount++
            required--
          }

          if (required > 0) shortageCount++
        }
      }

      setRosters(generatedRosters)

      alert(
        `Monthly roster generation completed!\n\nNew assignments: ${addedCount}\nStaffing shortages: ${shortageCount}`
      )
    } catch (error) {
      // Keep any assignments already saved successfully
      setRosters(generatedRosters)

      alert(
        `Roster generation stopped: ${error.message}\n\nAssignments saved before the error: ${addedCount}`
      )
    }
  }

  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this roster assignment?'
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Unable to delete roster')
      }

      setRosters((previous) =>
        previous.filter((roster) => roster.id !== id)
      )
    } catch (error) {
      alert(error.message)
    }
  }

  function formatTime(time) {
    if (!time) return ''

    const [hours, minutes] = time.split(':')
    const hour = Number(hours)
    const period = hour >= 12 ? 'PM' : 'AM'
    const formattedHour = hour % 12 || 12

    return `${String(formattedHour).padStart(2, '0')}:${minutes} ${period}`
  }

  function getWeekDates(dateString) {
    if (!dateString) return []

    const date = new Date(`${dateString}T00:00:00`)
    const day = date.getDay()
    const mondayOffset = day === 0 ? -6 : 1 - day

    const monday = new Date(date)
    monday.setDate(date.getDate() + mondayOffset)

    return Array.from({ length: 7 }, (_, index) => {
      const currentDate = new Date(monday)
      currentDate.setDate(monday.getDate() + index)

      const year = currentDate.getFullYear()
      const month = String(currentDate.getMonth() + 1).padStart(2, '0')
      const dayNumber = String(currentDate.getDate()).padStart(2, '0')

      return {
        date: `${year}-${month}-${dayNumber}`,
        day: currentDate.toLocaleDateString('en-IN', {
          weekday: 'short',
        }),
      }
    })
  }

  function getShiftClass(shiftName) {
    const name = shiftName.toLowerCase()

    if (name.includes('morning')) return 'morning'
    if (name.includes('evening') || name.includes('afternoon')) {
      return 'evening'
    }
    if (name.includes('night')) return 'night'

    return 'other'
  }

  const weekDates = getWeekDates(selectedWeek)
  const coverageDate = selectedWeek || rosterDate

  const coverageReport = coverageRules.map((rule) => {
    const assignedEmployees = rosters.filter(
      (roster) =>
        roster.date === coverageDate &&
        roster.process === rule.process &&
        Number(roster.shiftId) === Number(rule.shiftId)
    ).length

    const shortage = Math.max(
      0,
      rule.minimumEmployees - assignedEmployees
    )

    return {
      ...rule,
      assignedEmployees,
      shortage,
      isCovered: shortage === 0,
    }
  })

  return (
    <section className="roster-section">
      <h2>Roster Scheduling</h2>
      <p>Assign employees to shifts on specific dates.</p>

      <form className="roster-form" onSubmit={handleSubmit}>
        <label>
          Select Employee
          <select
            value={selectedEmployee}
            onChange={(event) => setSelectedEmployee(event.target.value)}
            required
          >
            <option value="">Choose Employee</option>
            {employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.id} - {employee.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Select Shift
          <select
            value={selectedShift}
            onChange={(event) => setSelectedShift(event.target.value)}
            required
          >
            <option value="">Choose Shift</option>
            {shifts.map((shift) => (
              <option key={shift.id} value={shift.id}>
                {shift.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Roster Date
          <input
            type="date"
            value={rosterDate}
            onChange={(event) => setRosterDate(event.target.value)}
            required
          />
        </label>

        <button type="submit">+ Assign Shift</button>
      </form>

      <div className="roster-table-container">
        <h3>Monthly Roster Generation</h3>
        <p>
          Generate shifts for the selected month using minimum staffing
          requirements.
        </p>

        <div className="monthly-roster-controls">
          <label>
            Select Month
            <input
              type="month"
              value={selectedMonth}
              onChange={(event) => setSelectedMonth(event.target.value)}
            />
          </label>

          <button
            type="button"
            onClick={handleGenerateMonthlyRoster}
          >
            Generate Monthly Roster
          </button>
        </div>
      </div>

      <div className="roster-table-container">
        <h3>Staffing Coverage Report</h3>

        {coverageRules.length === 0 ? (
          <p>Add minimum staffing requirements to view coverage.</p>
        ) : !coverageDate ? (
          <p>Select a roster date or week to check staffing coverage.</p>
        ) : (
          <>
            <p>Coverage date: {coverageDate}</p>

            <table className="roster-table">
              <thead>
                <tr>
                  <th>Process</th>
                  <th>Shift</th>
                  <th>Minimum Required</th>
                  <th>Assigned</th>
                  <th>Shortage</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {coverageReport.map((rule) => (
                  <tr key={rule.id}>
                    <td>{rule.process}</td>
                    <td>{rule.shiftName}</td>
                    <td>{rule.minimumEmployees}</td>
                    <td>{rule.assignedEmployees}</td>
                    <td>{rule.shortage}</td>
                    <td>
                      {rule.isCovered ? (
                        <strong style={{ color: 'green' }}>Covered</strong>
                      ) : (
                        <strong style={{ color: 'red' }}>Shortage</strong>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>

      <div className="roster-table-container">
        <h3>Employee Roster List</h3>

        <table className="roster-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Employee Name</th>
              <th>Brand</th>
              <th>Process</th>
              <th>Pod</th>
              <th>Shift</th>
              <th>Timing</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {rosters.length === 0 ? (
              <tr>
                <td colSpan="9">No roster assignments yet.</td>
              </tr>
            ) : (
              rosters.map((roster) => (
                <tr key={roster.id}>
                  <td>{roster.employeeId}</td>
                  <td>{roster.employeeName}</td>
                  <td>{roster.brand}</td>
                  <td>{roster.process}</td>
                  <td>{roster.pod}</td>
                  <td>{roster.shiftName}</td>
                  <td>
                    {formatTime(roster.startTime)} - {formatTime(roster.endTime)}
                  </td>
                  <td>{roster.date}</td>
                  <td>
                    <button
                      type="button"
                      className="roster-delete-btn"
                      onClick={() => handleDelete(roster.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="roster-table-container">
        <h3>Weekly Roster View</h3>
        <p>Select any date to view its complete Monday–Sunday week.</p>

        <label>
          Select Week
          <input
            type="date"
            value={selectedWeek}
            onChange={(event) => setSelectedWeek(event.target.value)}
          />
        </label>

        {weekDates.length > 0 && (
          <div className="roster-table-container">
            <table className="roster-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  {weekDates.map((day) => (
                    <th key={day.date}>
                      {day.day}
                      <br />
                      {day.date}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.name}</td>

                    {weekDates.map((day) => {
                      const assignments = rosters.filter(
                        (roster) =>
                          String(roster.employeeId) === String(employee.id) &&
                          roster.date === day.date
                      )

                      return (
                        <td key={day.date}>
                          {assignments.length > 0 ? (
                            assignments.map((assignment) => (
                              <div
                                key={assignment.id}
                                className={`weekly-shift-label ${getShiftClass(
                                  assignment.shiftName
                                )}`}
                              >
                                <strong>{assignment.shiftName}</strong>
                                <span>
                                  {formatTime(assignment.startTime)} -{' '}
                                  {formatTime(assignment.endTime)}
                                </span>
                              </div>
                            ))
                          ) : (
                            '—'
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}

export default RosterScheduling
