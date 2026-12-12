
import { useState } from 'react'
import './EmployeeList.css'

function EmployeeList({ employees, onUpdateEmployee, onDeleteEmployee }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [editingEmployee, setEditingEmployee] = useState(null)

  const filteredEmployees = employees.filter((employee) =>
    employee.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  async function handleUpdate(event) {
    event.preventDefault()

    try {
      await onUpdateEmployee(editingEmployee)
      setEditingEmployee(null)
    } catch (error) {
      alert(error.message || 'Unable to update employee.')
    }
  }

  async function handleDelete(employeeId) {
    if (!window.confirm('Are you sure you want to delete this employee?')) {
      return
    }

    try {
      await onDeleteEmployee(employeeId)
    } catch (error) {
      alert(error.message || 'Unable to delete employee.')
    }
  }

  return (
    <section className="employee-section">
      <h2>Employee Management</h2>
      <p>View and manage employee information.</p>

      {editingEmployee && (
        <form onSubmit={handleUpdate}>
          <h3>Edit Employee</h3>

          <input
            value={editingEmployee.name}
            onChange={(event) =>
              setEditingEmployee({
                ...editingEmployee,
                name: event.target.value,
              })
            }
            placeholder="Employee Name"
            required
          />

          <input
            value={editingEmployee.brand}
            onChange={(event) =>
              setEditingEmployee({
                ...editingEmployee,
                brand: event.target.value,
              })
            }
            placeholder="Brand"
            required
          />

          <input
            value={editingEmployee.process}
            onChange={(event) =>
              setEditingEmployee({
                ...editingEmployee,
                process: event.target.value,
              })
            }
            placeholder="Process"
            required
          />

          <input
            value={editingEmployee.pod}
            onChange={(event) =>
              setEditingEmployee({
                ...editingEmployee,
                pod: event.target.value,
              })
            }
            placeholder="Pod"
            required
          />

          <input
            value={editingEmployee.podLead}
            onChange={(event) =>
              setEditingEmployee({
                ...editingEmployee,
                podLead: event.target.value,
              })
            }
            placeholder="Pod Lead"
            required
          />

          <button type="submit">Save Changes</button>

          <button
            type="button"
            onClick={() => setEditingEmployee(null)}
          >
            Cancel
          </button>
        </form>
      )}

      <input
        type="text"
        placeholder="Search by Employee ID or Name..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        className="employee-search"
      />

      <table className="employee-table">
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Name</th>
            <th>Brand</th>
            <th>Process</th>
            <th>Pod</th>
            <th>Pod Lead</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredEmployees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.brand}</td>
              <td>{employee.process}</td>
              <td>{employee.pod}</td>
              <td>{employee.podLead}</td>
              <td>
                <button
                  type="button"
                  onClick={() => setEditingEmployee({ ...employee })}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => handleDelete(employee.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {filteredEmployees.length === 0 && (
            <tr>
              <td colSpan="7">No employees found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  )
}

export default EmployeeList
