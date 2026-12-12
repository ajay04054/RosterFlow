
import './AddEmployee.css'
import { useState } from 'react'

function AddEmployee({ onAddEmployee, pods = [], brands = [] }) {
  const [showForm, setShowForm] = useState(false)

  const [employee, setEmployee] = useState({
    id: '',
    name: '',
    brand: '',
    process: '',
    pod: '',
    podLead: '',
  })

  function handleChange(event) {
    const { name, value } = event.target

    if (name === 'pod') {
      const selectedPod = pods.find((pod) => pod.name === value)

      setEmployee({
        ...employee,
        pod: value,
        podLead: selectedPod ? selectedPod.podLead : '',
      })
      return
    }

    setEmployee({ ...employee, [name]: value })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      const isAdded = await onAddEmployee(employee)

      if (isAdded) {
        setEmployee({
          id: '',
          name: '',
          brand: '',
          process: '',
          pod: '',
          podLead: '',
        })
        setShowForm(false)
      }
    } catch (error) {
      alert(error.message || 'Unable to save employee.')
    }
  }

  return (
    <section className="add-employee-section">
      <button
        type="button"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? 'Cancel' : '+ Add Employee'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit}>
          <input
            name="id"
            placeholder="Employee ID"
            value={employee.id}
            onChange={handleChange}
            required
          />

          <input
            name="name"
            placeholder="Employee Name"
            value={employee.name}
            onChange={handleChange}
            required
          />

          <select
            name="brand"
            value={employee.brand}
            onChange={handleChange}
            required
          >
            <option value="">Select Brand</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.name}>
                {brand.name}
              </option>
            ))}
          </select>

          <input
            name="process"
            placeholder="Process"
            value={employee.process}
            onChange={handleChange}
            required
          />

          <select
            name="pod"
            value={employee.pod}
            onChange={handleChange}
            required
          >
            <option value="">Select Pod</option>
            {pods.map((pod) => (
              <option key={pod.id} value={pod.name}>
                {pod.name}
              </option>
            ))}
          </select>

          <input
            name="podLead"
            placeholder="Pod Lead"
            value={employee.podLead}
            readOnly
            required
          />

          <button type="submit">Save Employee</button>
        </form>
      )}
    </section>
  )
}

export default AddEmployee
