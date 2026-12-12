
import { useEffect, useRef, useState } from 'react'
import './WorkingCalendar.css'

const API_URL = `${import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000'}/api/working-calendars`

function WorkingCalendar({
  brands = [],
  brandCalendars = {},
  setBrandCalendars,
}) {
  const [selectedBrand, setSelectedBrand] = useState('')
  const [holidayName, setHolidayName] = useState('')
  const [holidayDate, setHolidayDate] = useState('')
  const [loading, setLoading] = useState(true)

  const savedBrands = useRef(new Set())
  const saveQueues = useRef({})

  const weekDays = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ]

  const defaultCalendar = {
    workingDays: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
    ],
    weeklyOffs: ['Saturday', 'Sunday'],
    holidays: [],
  }

  // LOAD CALENDARS FROM SQLITE
  useEffect(() => {
    async function loadCalendars() {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Unable to load working calendars.')
        }

        const data = await response.json()

        const calendarData = {}

        data.forEach((item) => {
          calendarData[item.brandName] = {
            workingDays: item.workingDays || [],
            weeklyOffs: item.weeklyOffs || [],
            holidays: item.holidays || [],
          }

          savedBrands.current.add(item.brandName)
        })

        setBrandCalendars(calendarData)
      } catch (error) {
        console.error('Calendar loading error:', error)
        alert('Unable to load calendars from the database.')
      } finally {
        setLoading(false)
      }
    }

    loadCalendars()
  }, [setBrandCalendars])

  // SELECT FIRST BRAND
  useEffect(() => {
    if (brands.length > 0 && !selectedBrand) {
      setSelectedBrand(brands[0].name)
    }
  }, [brands, selectedBrand])

  const currentCalendar =
    brandCalendars[selectedBrand] || defaultCalendar

  // SAVE CALENDAR TO SQLITE
  function saveCalendar(brandName, calendar) {
    const previousSave =
      saveQueues.current[brandName] || Promise.resolve()

    const currentSave = previousSave
      .catch(() => {})
      .then(async () => {
        const payload = {
          brandName,
          workingDays: calendar.workingDays,
          weeklyOffs: calendar.weeklyOffs,
          holidays: calendar.holidays,
        }

        let response

        if (savedBrands.current.has(brandName)) {
          response = await fetch(
            `${API_URL}/${encodeURIComponent(brandName)}`,
            {
              method: 'PUT',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(payload),
            }
          )
        } else {
          response = await fetch(API_URL, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
          })

          // If the brand already exists, update it instead.
          if (response.status === 409) {
            response = await fetch(
              `${API_URL}/${encodeURIComponent(brandName)}`,
              {
                method: 'PUT',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
              }
            )
          }
        }

        if (!response.ok) {
          throw new Error('Calendar could not be saved.')
        }

        savedBrands.current.add(brandName)
      })

    saveQueues.current[brandName] = currentSave

    currentSave.catch((error) => {
      console.error('Calendar saving error:', error)
      alert('Unable to save calendar. Please try again.')
    })
  }

  function updateCalendar(updatedCalendar) {
    if (!selectedBrand || loading) return

    setBrandCalendars((previous) => ({
      ...previous,
      [selectedBrand]: updatedCalendar,
    }))

    saveCalendar(selectedBrand, updatedCalendar)
  }

  // TOGGLE WORKING DAYS
  function handleWorkingDayToggle(day) {
    const workingDays = currentCalendar.workingDays || []

    const updatedWorkingDays = workingDays.includes(day)
      ? workingDays.filter((item) => item !== day)
      : [...workingDays, day]

    const weeklyOffs = weekDays.filter(
      (item) => !updatedWorkingDays.includes(item)
    )

    updateCalendar({
      ...currentCalendar,
      workingDays: updatedWorkingDays,
      weeklyOffs,
    })
  }

  // ADD PUBLIC HOLIDAY
  function handleAddHoliday(event) {
    event.preventDefault()

    if (!selectedBrand) {
      alert('Please select a brand.')
      return
    }

    if (!holidayName.trim() || !holidayDate) {
      alert('Please enter holiday name and date.')
      return
    }

    const holidays = currentCalendar.holidays || []

    const alreadyExists = holidays.some(
      (holiday) => holiday.date === holidayDate
    )

    if (alreadyExists) {
      alert('A holiday already exists on this date.')
      return
    }

    updateCalendar({
      ...currentCalendar,
      holidays: [
        ...holidays,
        {
          id: Date.now(),
          name: holidayName.trim(),
          date: holidayDate,
        },
      ],
    })

    setHolidayName('')
    setHolidayDate('')
    alert('Public holiday added successfully.')
  }

  // DELETE PUBLIC HOLIDAY
  function handleDeleteHoliday(id) {
    if (!window.confirm('Are you sure you want to delete this holiday?')) {
      return
    }

    const updatedHolidays = (currentCalendar.holidays || []).filter(
      (holiday) => holiday.id !== id
    )

    updateCalendar({
      ...currentCalendar,
      holidays: updatedHolidays,
    })
  }

  if (loading) {
    return (
      <section className="working-calendar-section">
        <h2>Working Calendar</h2>
        <p>Loading calendars...</p>
      </section>
    )
  }

  return (
    <section className="working-calendar-section">
      <h2>Working Calendar</h2>
      <p>
        Manage working days, weekly offs and public holidays for each brand.
      </p>

      <div className="calendar-brand-selection">
        <label>
          Select Brand
          <select
            value={selectedBrand}
            onChange={(event) => setSelectedBrand(event.target.value)}
          >
            <option value="">Choose Brand</option>

            {brands.map((brand) => (
              <option key={brand.id} value={brand.name}>
                {brand.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {selectedBrand && (
        <>
          <div className="calendar-days-section">
            <h3>Working Days & Weekly Offs</h3>
            <p>Select the days on which employees of this brand work.</p>

            <div className="calendar-days-grid">
              {weekDays.map((day) => (
                <label key={day}>
                  <input
                    type="checkbox"
                    checked={(currentCalendar.workingDays || []).includes(day)}
                    onChange={() => handleWorkingDayToggle(day)}
                  />
                  {day}
                </label>
              ))}
            </div>

            <p>
              <strong>Weekly Offs:</strong>{' '}
              {(currentCalendar.weeklyOffs || []).join(', ') || 'None'}
            </p>
          </div>

          <div className="calendar-holidays-section">
            <h3>Public Holidays</h3>
            <p>Add public holidays for {selectedBrand}.</p>

            <form onSubmit={handleAddHoliday}>
              <label>
                Holiday Name
                <input
                  type="text"
                  value={holidayName}
                  onChange={(event) => setHolidayName(event.target.value)}
                  placeholder="Enter holiday name"
                />
              </label>

              <label>
                Holiday Date
                <input
                  type="date"
                  value={holidayDate}
                  onChange={(event) => setHolidayDate(event.target.value)}
                />
              </label>

              <button type="submit">+ Add Holiday</button>
            </form>

            <h3>Holiday List</h3>

            {(currentCalendar.holidays || []).length === 0 ? (
              <p>No public holidays added yet.</p>
            ) : (
              <div className="calendar-holiday-list">
                {currentCalendar.holidays.map((holiday) => (
                  <div key={holiday.id} className="calendar-holiday-item">
                    <div>
                      <strong>{holiday.name}</strong>
                      <p>{holiday.date}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteHoliday(holiday.id)}
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  )
}

export default WorkingCalendar
