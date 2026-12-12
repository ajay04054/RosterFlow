
import './Sidebar.css'

function Sidebar() {
  const menuItems = [
    { label: 'Dashboard', target: 'dashboard' },
    { label: 'Employees', target: 'employees' },
    { label: 'Brands', target: 'brands' },
    { label: 'Processes', target: 'processes' },
    { label: 'Pods', target: 'pods' },
    { label: 'Rosters', target: 'rosters' },
    { label: 'Leaves & Holidays', target: 'leaves' },
    { label: 'Availability', target: 'availability' },
    { label: 'Working Calendar', target: 'calendar' },
    { label: 'Shifts', target: 'shifts' },
    { label: 'Minimum Staffing', target: 'coverage' },
  ]

  function handleNavigation(event, target) {
    event.preventDefault()
    document.getElementById(target)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>RosterFlow</h2>
        <p>Workforce Management</p>
      </div>

      <nav className="sidebar-nav">
        <p className="nav-heading">MAIN MENU</p>
        {menuItems.map((item) => (
          <a
            key={item.target}
            href={`#${item.target}`}
            onClick={(event) => handleNavigation(event, item.target)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
