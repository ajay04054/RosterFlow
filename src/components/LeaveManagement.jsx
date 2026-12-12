
import './LeaveManagement.css'

function LeaveManagement({
  leaves = [],
  onAddLeave,
  onUpdateLeave,
  onDeleteLeave,
}) {
  async function handleAddLeave() {
    const employeeName = prompt('Enter employee name:')

    if (!employeeName || !employeeName.trim()) return

    const leaveType = prompt(
      'Enter leave type (Casual Leave / Sick Leave / Earned Leave):'
    )

    if (!leaveType || !leaveType.trim()) return

    const fromDate = prompt('Enter from date (YYYY-MM-DD):')

    if (!fromDate || !fromDate.trim()) return

    const toDate = prompt('Enter to date (YYYY-MM-DD):')

    if (!toDate || !toDate.trim()) return

    const datePattern = /^\d{4}-\d{2}-\d{2}$/

    if (!datePattern.test(fromDate) || !datePattern.test(toDate)) {
      alert('Please enter dates in YYYY-MM-DD format.')
      return
    }

  const isValidDate = (dateString) => {
  const [year, month, day] = dateString.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  )
}

if (
  !isValidDate(fromDate) ||
  !isValidDate(toDate) ||
  toDate < fromDate
) {
  alert('Please enter valid dates. To Date cannot be before From Date.')
  return
}

    try {
      await onAddLeave({
        employeeName: employeeName.trim(),
        leaveType: leaveType.trim(),
        fromDate,
        toDate,
        status: 'Pending',
      })

      alert('Leave request added successfully!')
    } catch (error) {
      alert(error.message)
    }
  }

  async function handleDeleteLeave(leaveId) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this leave request?'
    )

    if (!confirmDelete) return

    try {
      await onDeleteLeave(leaveId)
      alert('Leave request deleted successfully!')
    } catch (error) {
      alert(error.message)
    }
  }

  async function handleUpdateLeaveStatus(leave, newStatus) {
    try {
      await onUpdateLeave({
        ...leave,
        status: newStatus,
      })

      alert(`Leave request ${newStatus.toLowerCase()} successfully!`)
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <section className="leave-section">
      <h2>Leave Management</h2>
      <p>Manage employee leave requests and approvals.</p>

      <button type="button" onClick={handleAddLeave}>
        + Add Leave Request
      </button>

      <table className="leave-table">
        <thead>
          <tr>
            <th>Employee Name</th>
            <th>Leave Type</th>
            <th>From Date</th>
            <th>To Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {leaves.map((leave) => (
            <tr key={leave.id}>
              <td>{leave.employeeName}</td>
              <td>{leave.leaveType}</td>
              <td>{leave.fromDate}</td>
              <td>{leave.toDate}</td>
              <td>
                <span className={`leave-status ${leave.status.toLowerCase()}`}>
                  {leave.status}
                </span>
              </td>

              <td>
                {leave.status === 'Pending' && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateLeaveStatus(leave, 'Approved')
                      }
                    >
                      Approve
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateLeaveStatus(leave, 'Rejected')
                      }
                    >
                      Reject
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => handleDeleteLeave(leave.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default LeaveManagement
