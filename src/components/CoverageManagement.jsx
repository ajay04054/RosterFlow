
import { useState, useEffect } from 'react'
import './CoverageManagement.css'

const API_URL = `${import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000'}/api/coverage-rules`

function CoverageManagement({
  processes = [],
  shifts = [],
  coverageRules = [],
  setCoverageRules,
}) {
  const [selectedProcess, setSelectedProcess] = useState('')
  const [selectedShift, setSelectedShift] = useState('')
  const [minimumEmployees, setMinimumEmployees] = useState('')

  useEffect(() => {
    async function loadCoverageRules() {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Unable to load coverage rules')
        }

        const data = await response.json()
        setCoverageRules(data)
      } catch (error) {
        console.error('Error loading coverage rules:', error)
      }
    }

    loadCoverageRules()
  }, [setCoverageRules])

  function resetForm() {
    setSelectedProcess('')
    setSelectedShift('')
    setMinimumEmployees('')
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!selectedProcess || !selectedShift || !minimumEmployees) {
      alert('Please fill in all fields.')
      return
    }

    const shift = shifts.find(
      (item) => item.id === Number(selectedShift)
    )

    if (!shift) {
      alert('Please select a valid shift.')
      return
    }

    const newRule = {
      process: selectedProcess,
      shiftId: Number(selectedShift),
      shiftName: shift.name,
      minimumEmployees: Number(minimumEmployees),
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newRule),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.error || 'Unable to add coverage requirement'
        )
      }

      setCoverageRules((previousRules) => [
        ...previousRules,
        {
          id: data.id,
          ...newRule,
        },
      ])

      resetForm()
    } catch (error) {
      alert(error.message)
    }
  }

  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this coverage rule?'
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Unable to delete coverage rule')
      }

      setCoverageRules((previousRules) =>
        previousRules.filter((rule) => rule.id !== id)
      )
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <section className="coverage-section">
      <h2>Minimum Staffing Requirements</h2>
      <p>
        Set the minimum number of employees required for each process and shift.
      </p>

      <form className="coverage-form" onSubmit={handleSubmit}>
        <label>
          Select Process
          <select
            value={selectedProcess}
            onChange={(event) => setSelectedProcess(event.target.value)}
            required
          >
            <option value="">Choose Process</option>
            {processes.map((process) => (
              <option key={process.id} value={process.name}>
                {process.name}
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
          Minimum Employees
          <input
            type="number"
            min="1"
            value={minimumEmployees}
            onChange={(event) => setMinimumEmployees(event.target.value)}
            placeholder="Enter required employees"
            required
          />
        </label>

        <button type="submit">+ Add Requirement</button>
      </form>

      <div className="coverage-list">
        <h3>Coverage Rules</h3>

        {coverageRules.length === 0 ? (
          <p>No coverage requirements added yet.</p>
        ) : (
          coverageRules.map((rule) => (
            <div className="coverage-item" key={rule.id}>
              <div>
                <strong>{rule.process}</strong>
                <p>{rule.shiftName}</p>
                <p>Minimum employees: {rule.minimumEmployees}</p>
              </div>

              <button
                type="button"
                onClick={() => handleDelete(rule.id)}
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

export default CoverageManagement
