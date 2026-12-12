
import './ProcessManagement.css'

function ProcessManagement({
  processes = [],
  onAddProcess,
  onUpdateProcess,
  onDeleteProcess,
}) {
  async function handleAddProcess() {
    const processName = prompt('Enter process name:')

    if (!processName || !processName.trim()) {
      return
    }

    const cleanName = processName.trim()

    const processExists = processes.some(
      (process) =>
        process.name.toLowerCase() === cleanName.toLowerCase()
    )

    if (processExists) {
      alert('This process already exists!')
      return
    }

    try {
      await onAddProcess(cleanName)
    } catch (error) {
      alert(error.message || 'Unable to add process.')
    }
  }

  async function handleDeleteProcess(processId) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this process?'
    )

    if (!confirmDelete) {
      return
    }

    try {
      await onDeleteProcess(processId)
    } catch (error) {
      alert(error.message || 'Unable to delete process.')
    }
  }

  async function handleEditProcess(process) {
    const newName = prompt(
      'Enter the new process name:',
      process.name
    )

    if (!newName || !newName.trim()) {
      return
    }

    const cleanName = newName.trim()

    const processExists = processes.some(
      (item) =>
        item.id !== process.id &&
        item.name.toLowerCase() === cleanName.toLowerCase()
    )

    if (processExists) {
      alert('This process already exists!')
      return
    }

    try {
      await onUpdateProcess({
        id: process.id,
        name: cleanName,
      })
    } catch (error) {
      alert(error.message || 'Unable to update process.')
    }
  }

  return (
    <section className="process-section">
      <h2>Process Management</h2>
      <p>Manage and configure company processes.</p>

      <button type="button" onClick={handleAddProcess}>
        + Add Process
      </button>

      <div className="process-list">
        {processes.map((process) => (
          <div className="process-item" key={process.id}>
            <span>{process.name}</span>

            <button
              type="button"
              onClick={() => handleEditProcess(process)}
            >
              Edit
            </button>

            <button
              type="button"
              onClick={() => handleDeleteProcess(process.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProcessManagement
