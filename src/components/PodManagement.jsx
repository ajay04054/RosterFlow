
import './PodManagement.css'

function PodManagement({
  pods = [],
  onAddPod,
  onUpdatePod,
  onDeletePod,
}) {
  async function handleAddPod() {
    const podName = prompt('Enter Pod name:')
    if (!podName || !podName.trim()) return

    const cleanName = podName.trim()

    const exists = pods.some(
      (pod) => pod.name.toLowerCase() === cleanName.toLowerCase()
    )

    if (exists) {
      alert('This Pod already exists!')
      return
    }

    const leadName = prompt('Enter Pod Lead name:')
    if (leadName === null) return

    try {
      await onAddPod({
        name: cleanName,
        podLead: leadName.trim(),
      })
      alert('Pod added successfully!')
    } catch (error) {
      alert(error.message)
    }
  }

  async function handleEditPod(pod) {
    const newName = prompt('Enter new Pod name:', pod.name)
    if (!newName || !newName.trim()) return

    const cleanName = newName.trim()

    const exists = pods.some(
      (item) =>
        item.id !== pod.id &&
        item.name.toLowerCase() === cleanName.toLowerCase()
    )

    if (exists) {
      alert('This Pod already exists!')
      return
    }

    try {
      await onUpdatePod({
        ...pod,
        name: cleanName,
      })
      alert('Pod updated successfully!')
    } catch (error) {
      alert(error.message)
    }
  }

  async function handleAssignLead(pod) {
    const leadName = prompt('Enter Pod Lead name:', pod.podLead || '')
    if (leadName === null) return

    try {
      await onUpdatePod({
        ...pod,
        podLead: leadName.trim(),
      })
      alert('Pod Lead updated successfully!')
    } catch (error) {
      alert(error.message)
    }
  }

  async function handleDeletePod(podId) {
    if (!window.confirm('Are you sure you want to delete this Pod?')) {
      return
    }

    try {
      await onDeletePod(podId)
      alert('Pod deleted successfully!')
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <section className="pod-section">
      <h2>Pod Management</h2>
      <p>Manage and configure company Pods.</p>

      <button type="button" onClick={handleAddPod}>
        + Add Pod
      </button>

      <div className="pod-list">
        {pods.map((pod) => (
          <div className="pod-item" key={pod.id}>
            <div>
              <h3>{pod.name}</h3>
              <p>Pod Lead: {pod.podLead || 'Not Assigned'}</p>
            </div>

            <button type="button" onClick={() => handleEditPod(pod)}>
              Edit
            </button>

            <button type="button" onClick={() => handleAssignLead(pod)}>
              Assign Lead
            </button>

            <button
              type="button"
              onClick={() => handleDeletePod(pod.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default PodManagement
