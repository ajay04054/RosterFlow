
import { useState, useEffect, useRef } from 'react'
import AddEmployee from './components/AddEmployee'
import EmployeeList from './components/EmployeeList'
import Sidebar from './components/Sidebar'
import StatCard from './components/StatCard'
import BrandManagement from './components/BrandManagement'
import ProcessManagement from './components/ProcessManagement'
import PodManagement from './components/PodManagement'
import LeaveManagement from './components/LeaveManagement'
import WorkingCalendar from './components/WorkingCalendar'
import ShiftManagement from './components/ShiftManagement'
import RosterScheduling from './components/RosterScheduling'
import CoverageManagement from './components/CoverageManagement'
import EmployeeAvailability from './components/EmployeeAvailability'
import './App.css'

const initialEmployees = [
  { id: 'EMP001', name: 'Rahul Sharma', brand: 'Brand A', process: 'Customer Support', pod: 'Pod 1', podLead: 'Rahul Sharma' },
  { id: 'EMP002', name: 'Priya Patel', brand: 'Brand B', process: 'Technical Support', pod: 'Pod 2', podLead: 'Priya Patel' },
  { id: 'EMP003', name: 'Amit Kumar', brand: 'Brand A', process: 'Customer Support', pod: 'Pod 1', podLead: 'Rahul Sharma' },
  { id: 'EMP004', name: 'Sneha Reddy', brand: 'Brand C', process: 'Sales Support', pod: 'Pod 3', podLead: 'Sneha Reddy' },
  { id: 'EMP005', name: 'Vikram Singh', brand: 'Brand B', process: 'Technical Support', pod: 'Pod 2', podLead: 'Priya Patel' },
  { id: 'EMP006', name: 'Ananya Rao', brand: 'Brand A', process: 'Back Office', pod: 'Pod 1', podLead: 'Rahul Sharma' },
  { id: 'EMP007', name: 'Karan Mehta', brand: 'Brand B', process: 'Quality Analyst', pod: 'Pod 2', podLead: 'Priya Patel' },
  { id: 'EMP008', name: 'Neha Verma', brand: 'Brand C', process: 'Operations', pod: 'Pod 3', podLead: 'Sneha Reddy' },
  { id: 'EMP009', name: 'Arjun Nair', brand: 'Brand D', process: 'Customer Support', pod: 'Pod 4', podLead: 'Amit Kumar' },
  { id: 'EMP010', name: 'Pooja Shah', brand: 'Brand A', process: 'Technical Support', pod: 'Pod 1', podLead: 'Rahul Sharma' },
  { id: 'EMP011', name: 'Rohit Das', brand: 'Brand B', process: 'Sales Support', pod: 'Pod 2', podLead: 'Priya Patel' },
  { id: 'EMP012', name: 'Kavya Iyer', brand: 'Brand C', process: 'Back Office', pod: 'Pod 3', podLead: 'Sneha Reddy' },
  { id: 'EMP013', name: 'Sanjay Gupta', brand: 'Brand D', process: 'Quality Analyst', pod: 'Pod 4', podLead: 'Amit Kumar' },
  { id: 'EMP014', name: 'Meera Joshi', brand: 'Brand A', process: 'Operations', pod: 'Pod 1', podLead: 'Rahul Sharma' },
  { id: 'EMP015', name: 'Aditya Rao', brand: 'Brand B', process: 'Customer Support', pod: 'Pod 2', podLead: 'Priya Patel' },
  { id: 'EMP016', name: 'Divya Menon', brand: 'Brand C', process: 'Technical Support', pod: 'Pod 3', podLead: 'Sneha Reddy' },
  { id: 'EMP017', name: 'Nikhil Jain', brand: 'Brand D', process: 'Sales Support', pod: 'Pod 4', podLead: 'Amit Kumar' },
  { id: 'EMP018', name: 'Aisha Khan', brand: 'Brand A', process: 'Quality Analyst', pod: 'Pod 1', podLead: 'Rahul Sharma' },
  { id: 'EMP019', name: 'Varun Reddy', brand: 'Brand B', process: 'Operations', pod: 'Pod 2', podLead: 'Priya Patel' },
  { id: 'EMP020', name: 'Riya Kapoor', brand: 'Brand C', process: 'Customer Support', pod: 'Pod 3', podLead: 'Sneha Reddy' },
  { id: 'EMP021', name: 'Manish Yadav', brand: 'Brand D', process: 'Technical Support', pod: 'Pod 4', podLead: 'Amit Kumar' },
  { id: 'EMP022', name: 'Simran Kaur', brand: 'Brand A', process: 'Sales Support', pod: 'Pod 1', podLead: 'Rahul Sharma' },
  { id: 'EMP023', name: 'Deepak Mishra', brand: 'Brand B', process: 'Back Office', pod: 'Pod 2', podLead: 'Priya Patel' },
  { id: 'EMP024', name: 'Ishita Sen', brand: 'Brand C', process: 'Quality Analyst', pod: 'Pod 3', podLead: 'Sneha Reddy' },
  { id: 'EMP025', name: 'Akash Kulkarni', brand: 'Brand D', process: 'Operations', pod: 'Pod 4', podLead: 'Amit Kumar' },
  { id: 'EMP026', name: 'Tanvi Desai', brand: 'Brand A', process: 'Customer Support', pod: 'Pod 1', podLead: 'Rahul Sharma' },
  { id: 'EMP027', name: 'Mohit Saini', brand: 'Brand B', process: 'Technical Support', pod: 'Pod 2', podLead: 'Priya Patel' },
  { id: 'EMP028', name: 'Sonia Paul', brand: 'Brand C', process: 'Sales Support', pod: 'Pod 3', podLead: 'Sneha Reddy' },
  { id: 'EMP029', name: 'Harsh Vardhan', brand: 'Brand D', process: 'Back Office', pod: 'Pod 4', podLead: 'Amit Kumar' },
  { id: 'EMP030', name: 'Nisha Thomas', brand: 'Brand A', process: 'Operations', pod: 'Pod 1', podLead: 'Rahul Sharma' },
]

const initialLeaves = [
  {
    employeeName: 'Rahul Sharma',
    leaveType: 'Casual Leave',
    fromDate: '2026-12-12',
    toDate: '2026-12-13',
    status: 'Pending',
  },
  {
    employeeName: 'Priya Patel',
    leaveType: 'Sick Leave',
    fromDate: '2026-12-15',
    toDate: '2026-12-15',
    status: 'Approved',
  },
]

function App() {
  const [employees, setEmployees] = useState(initialEmployees)

  const [brands, setBrands] = useState([
    { id: 1, name: 'Brand A' },
    { id: 2, name: 'Brand B' },
    { id: 3, name: 'Brand C' },
    { id: 4, name: 'Brand D' },
  ])

  const [processes, setProcesses] = useState([
    { id: 1, name: 'Customer Support' },
    { id: 2, name: 'Technical Support' },
    { id: 3, name: 'Sales Support' },
    { id: 4, name: 'Back Office' },
    { id: 5, name: 'Quality Analyst' },
    { id: 6, name: 'Operations' },
  ])

  const [pods, setPods] = useState([
    { id: 1, name: 'Pod 1', podLead: 'Rahul Sharma' },
    { id: 2, name: 'Pod 2', podLead: 'Priya Patel' },
    { id: 3, name: 'Pod 3', podLead: 'Sneha Reddy' },
    { id: 4, name: 'Pod 4', podLead: 'Amit Kumar' },
  ])

  const [shifts, setShifts] = useState([
    { id: 1, name: 'Morning Shift', startTime: '06:00', endTime: '14:00' },
    { id: 2, name: 'Evening Shift', startTime: '14:00', endTime: '22:00' },
    { id: 3, name: 'Night Shift', startTime: '22:00', endTime: '06:00' },
  ])

  const [leaves, setLeaves] = useState([])

  const [coverageRules, setCoverageRules] = useState([])
  const [availability, setAvailability] = useState([])
  const [brandCalendars, setBrandCalendars] = useState({})

  const loadingStarted = useRef(false)
  const brandLoadingStarted = useRef(false)
  const processLoadingStarted = useRef(false)
  const podLoadingStarted = useRef(false)
  const leaveLoadingStarted = useRef(false)
  const availabilityLoadingStarted = useRef(false)

  // Load employees from SQLite
  useEffect(() => {
    if (loadingStarted.current) return
    loadingStarted.current = true

    async function loadEmployees() {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/employees')

        if (!response.ok) {
          throw new Error('Could not connect to the employee database.')
        }

        let databaseEmployees = await response.json()

        if (databaseEmployees.length === 0) {
          for (const employee of initialEmployees) {
            const addResponse = await fetch(
              'http://127.0.0.1:5000/api/employees',
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(employee),
              }
            )

            if (!addResponse.ok) {
              throw new Error('Could not transfer sample employees to the database.')
            }
          }

          databaseEmployees = initialEmployees
        }

        const formattedEmployees = databaseEmployees.map((employee) => ({
          id: employee.id,
          name: employee.name,
          brand: employee.brand,
          process: employee.process,
          pod: employee.pod,
          podLead: employee.pod_lead ?? employee.podLead,
        }))

        setEmployees(formattedEmployees)
        console.log('Employees loaded from SQLite successfully.')
      } catch (error) {
        console.error('Employee loading error:', error)
        alert('Unable to connect to the backend. Please check that Flask is running.')
      }
    }

    loadEmployees()
  }, [])

  // Load brands from SQLite
  useEffect(() => {
    if (brandLoadingStarted.current) return
    brandLoadingStarted.current = true

    async function loadBrands() {
      try {
        let response = await fetch('http://127.0.0.1:5000/api/brands')

        if (!response.ok) {
          throw new Error('Unable to fetch brands.')
        }

        let databaseBrands = await response.json()

        if (databaseBrands.length === 0) {
          const initialBrands = ['Brand A', 'Brand B', 'Brand C', 'Brand D']

          for (const name of initialBrands) {
            const addResponse = await fetch('http://127.0.0.1:5000/api/brands', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ name }),
            })

            if (!addResponse.ok) {
              throw new Error('Unable to save sample brands.')
            }
          }

          response = await fetch('http://127.0.0.1:5000/api/brands')

          if (!response.ok) {
            throw new Error('Unable to reload brands.')
          }

          databaseBrands = await response.json()
        }

        setBrands(databaseBrands)
        console.log('Brands loaded from SQLite successfully.')
      } catch (error) {
        console.error('Brand loading error:', error)
        alert('Unable to load brands from SQLite.')
      }
    }

    loadBrands()
  }, [])

  // Load processes from SQLite
  useEffect(() => {
    if (processLoadingStarted.current) return
    processLoadingStarted.current = true

    async function loadProcesses() {
      try {
        let response = await fetch('http://127.0.0.1:5000/api/processes')

        if (!response.ok) {
          throw new Error('Unable to fetch processes.')
        }

        let databaseProcesses = await response.json()

        if (databaseProcesses.length === 0) {
          const initialProcesses = [
            'Customer Support',
            'Technical Support',
            'Sales Support',
            'Back Office',
            'Quality Analyst',
            'Operations',
          ]

          for (const name of initialProcesses) {
            const addResponse = await fetch(
              'http://127.0.0.1:5000/api/processes',
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name }),
              }
            )

            if (!addResponse.ok) {
              throw new Error('Unable to save sample processes.')
            }
          }

          response = await fetch('http://127.0.0.1:5000/api/processes')

          if (!response.ok) {
            throw new Error('Unable to reload processes.')
          }

          databaseProcesses = await response.json()
        }

        setProcesses(databaseProcesses)
        console.log('Processes loaded from SQLite successfully.')
      } catch (error) {
        console.error('Process loading error:', error)
        alert('Unable to load processes from SQLite.')
      }
    }

    loadProcesses()
  }, [])

  // Load pods from SQLite
  useEffect(() => {
    if (podLoadingStarted.current) return
    podLoadingStarted.current = true

    async function loadPods() {
      try {
        let response = await fetch('http://127.0.0.1:5000/api/pods')

        if (!response.ok) {
          throw new Error('Unable to fetch pods.')
        }

        let databasePods = await response.json()

        if (databasePods.length === 0) {
          const initialPods = [
            { name: 'Pod 1', podLead: 'Rahul Sharma' },
            { name: 'Pod 2', podLead: 'Priya Patel' },
            { name: 'Pod 3', podLead: 'Sneha Reddy' },
            { name: 'Pod 4', podLead: 'Amit Kumar' },
          ]

          for (const pod of initialPods) {
            const addResponse = await fetch('http://127.0.0.1:5000/api/pods', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(pod),
            })

            if (!addResponse.ok) {
              throw new Error('Unable to save sample pods.')
            }
          }

          response = await fetch('http://127.0.0.1:5000/api/pods')

          if (!response.ok) {
            throw new Error('Unable to reload pods.')
          }

          databasePods = await response.json()
        }

        const formattedPods = databasePods.map((pod) => ({
          id: pod.id,
          name: pod.name,
          podLead: pod.pod_lead ?? pod.podLead,
        }))

        setPods(formattedPods)
        console.log('Pods loaded from SQLite successfully.')
      } catch (error) {
        console.error('Pod loading error:', error)
        alert('Unable to load pods from SQLite.')
      }
    }

    loadPods()
  }, [])

  // Load leaves from SQLite
  useEffect(() => {
    if (leaveLoadingStarted.current) return
    leaveLoadingStarted.current = true

    async function loadLeaves() {
      try {
        let response = await fetch('http://127.0.0.1:5000/api/leaves')

        if (!response.ok) {
          throw new Error('Unable to fetch leave requests.')
        }

        let databaseLeaves = await response.json()

        // Add sample leaves only when the database is empty
        if (databaseLeaves.length === 0) {
          for (const leave of initialLeaves) {
            const addResponse = await fetch(
              'http://127.0.0.1:5000/api/leaves',
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(leave),
              }
            )

            if (!addResponse.ok) {
              throw new Error('Unable to save sample leave requests.')
            }
          }

          response = await fetch('http://127.0.0.1:5000/api/leaves')

          if (!response.ok) {
            throw new Error('Unable to reload leave requests.')
          }

          databaseLeaves = await response.json()
        }

        const formattedLeaves = databaseLeaves.map((leave) => ({
          id: leave.id,
          employeeName: leave.employee_name,
          leaveType: leave.leave_type,
          fromDate: leave.from_date,
          toDate: leave.to_date,
          status: leave.status,
        }))

        setLeaves(formattedLeaves)
        console.log('Leaves loaded from SQLite successfully.')
      } catch (error) {
        console.error('Leave loading error:', error)
        alert('Unable to load leave requests from SQLite.')
      }
    }

    loadLeaves()
  }, [])
    // Load employee availability from SQLite
  useEffect(() => {
    if (availabilityLoadingStarted.current) return
    availabilityLoadingStarted.current = true

    async function loadAvailability() {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/availability')

        if (!response.ok) {
          throw new Error('Unable to fetch employee availability.')
        }

        const databaseAvailability = await response.json()

        const formattedAvailability = databaseAvailability.map((item) => ({
          id: item.id,
          employeeId: item.employee_id,
          employeeName: item.employee_name,
          weeklyOff: item.weekly_off,
        }))

        setAvailability(formattedAvailability)
      } catch (error) {
        console.error('Availability loading error:', error)
        alert('Unable to load employee availability from SQLite.')
      }
    }

    loadAvailability()
  }, [])
    // Load employee availability from SQLite
  useEffect(() => {
    if (availabilityLoadingStarted.current) return
    availabilityLoadingStarted.current = true

    async function loadAvailability() {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/availability')

        if (!response.ok) {
          throw new Error('Unable to fetch employee availability.')
        }

        const databaseAvailability = await response.json()

        const formattedAvailability = databaseAvailability.map((item) => ({
          id: item.id,
          employeeId: item.employee_id,
          employeeName: item.employee_name,
          weeklyOff: item.weekly_off,
        }))

        setAvailability(formattedAvailability)
      } catch (error) {
        console.error('Availability loading error:', error)
        alert('Unable to load employee availability from SQLite.')
      }
    }

    loadAvailability()
  }, [])

  // Add employee to SQLite
  async function handleAddEmployee(newEmployee) {
    const response = await fetch('http://127.0.0.1:5000/api/employees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newEmployee),
    })

    const result = await response.json()

    if (!response.ok) {
      alert(result.error || 'Unable to add employee.')
      return false
    }

    setEmployees((previous) => [...previous, newEmployee])
    return true
  }

  // Update employee in SQLite
  async function handleUpdateEmployee(updatedEmployee) {
    const response = await fetch(
      `http://127.0.0.1:5000/api/employees/${encodeURIComponent(updatedEmployee.id)}`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedEmployee),
      }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to update employee.')
    }

    setEmployees((previous) =>
      previous.map((employee) =>
        employee.id === updatedEmployee.id ? updatedEmployee : employee
      )
    )
  }

  // Delete employee from SQLite
  async function handleDeleteEmployee(employeeId) {
    const response = await fetch(
      `http://127.0.0.1:5000/api/employees/${encodeURIComponent(employeeId)}`,
      { method: 'DELETE' }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to delete employee.')
    }

    setEmployees((previous) =>
      previous.filter((employee) => employee.id !== employeeId)
    )

    setAvailability((previous) =>
      previous.filter((item) => item.employeeId !== employeeId)
    )
  }

  // Add brand to SQLite
  async function handleAddBrand(name) {
    const response = await fetch('http://127.0.0.1:5000/api/brands', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to add brand.')
    }

    setBrands((previous) => [...previous, result])
    return result
  }

  // Update brand in SQLite
  async function handleUpdateBrand(brand) {
    const response = await fetch(
      `http://127.0.0.1:5000/api/brands/${brand.id}`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: brand.name }),
      }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to update brand.')
    }

    setBrands((previous) =>
      previous.map((item) =>
        item.id === brand.id ? { ...item, name: brand.name } : item
      )
    )
  }

  // Delete brand from SQLite
  async function handleDeleteBrand(brandId) {
    const response = await fetch(
      `http://127.0.0.1:5000/api/brands/${brandId}`,
      { method: 'DELETE' }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to delete brand.')
    }

    setBrands((previous) =>
      previous.filter((brand) => brand.id !== brandId)
    )
  }

  // Add process to SQLite
  async function handleAddProcess(name) {
    const response = await fetch('http://127.0.0.1:5000/api/processes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to add process.')
    }

    setProcesses((previous) => [...previous, result])
    return result
  }

  // Update process in SQLite
  async function handleUpdateProcess(process) {
    const response = await fetch(
      `http://127.0.0.1:5000/api/processes/${process.id}`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: process.name }),
      }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to update process.')
    }

    setProcesses((previous) =>
      previous.map((item) =>
        item.id === process.id ? result : item
      )
    )
  }

  // Delete process from SQLite
  async function handleDeleteProcess(processId) {
    const response = await fetch(
      `http://127.0.0.1:5000/api/processes/${processId}`,
      { method: 'DELETE' }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to delete process.')
    }

    setProcesses((previous) =>
      previous.filter((process) => process.id !== processId)
    )
  }

  // Add pod to SQLite
  async function handleAddPod(newPod) {
    const response = await fetch('http://127.0.0.1:5000/api/pods', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newPod),
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to add pod.')
    }

    const formattedPod = {
      id: result.id,
      name: result.name,
      podLead: result.pod_lead ?? result.podLead,
    }

    setPods((previous) => [...previous, formattedPod])
    return formattedPod
  }

  // Update pod in SQLite
  async function handleUpdatePod(updatedPod) {
    const response = await fetch(
      `http://127.0.0.1:5000/api/pods/${updatedPod.id}`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: updatedPod.name,
          podLead: updatedPod.podLead,
        }),
      }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to update pod.')
    }

    const formattedPod = {
      id: result.id,
      name: result.name,
      podLead: result.pod_lead ?? result.podLead,
    }

    setPods((previous) =>
      previous.map((pod) =>
        pod.id === updatedPod.id ? formattedPod : pod
      )
    )

    return formattedPod
  }

  // Delete pod from SQLite
  async function handleDeletePod(podId) {
    const response = await fetch(
      `http://127.0.0.1:5000/api/pods/${podId}`,
      { method: 'DELETE' }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to delete pod.')
    }

    setPods((previous) =>
      previous.filter((pod) => pod.id !== podId)
    )
  }

  // Add leave request to SQLite
  async function handleAddLeave(newLeave) {
    const response = await fetch('http://127.0.0.1:5000/api/leaves', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newLeave),
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to add leave request.')
    }

    const formattedLeave = {
      id: result.id,
      employeeName: result.employee_name,
      leaveType: result.leave_type,
      fromDate: result.from_date,
      toDate: result.to_date,
      status: result.status,
    }

    setLeaves((previous) => [...previous, formattedLeave])
    return formattedLeave
  }

  // Update leave request in SQLite
  async function handleUpdateLeave(updatedLeave) {
    const response = await fetch(
      `http://127.0.0.1:5000/api/leaves/${updatedLeave.id}`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employeeName: updatedLeave.employeeName,
          leaveType: updatedLeave.leaveType,
          fromDate: updatedLeave.fromDate,
          toDate: updatedLeave.toDate,
          status: updatedLeave.status,
        }),
      }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to update leave request.')
    }

    const formattedLeave = {
      id: result.id,
      employeeName: result.employee_name,
      leaveType: result.leave_type,
      fromDate: result.from_date,
      toDate: result.to_date,
      status: result.status,
    }

    setLeaves((previous) =>
      previous.map((leave) =>
        leave.id === updatedLeave.id ? formattedLeave : leave
      )
    )

    return formattedLeave
  }

  // Delete leave request from SQLite
  async function handleDeleteLeave(leaveId) {
    const response = await fetch(
      `http://127.0.0.1:5000/api/leaves/${leaveId}`,
      { method: 'DELETE' }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to delete leave request.')
    }

    setLeaves((previous) =>
      previous.filter((leave) => leave.id !== leaveId)
    )
  }
    // Add or update employee availability in SQLite
  async function handleSaveAvailability(availabilityRecord) {
    const existingRecord = availability.find(
      (item) => item.employeeId === availabilityRecord.employeeId
    )

    const isUpdate = Boolean(existingRecord)

    const response = await fetch(
      isUpdate
        ? `http://127.0.0.1:5000/api/availability/${encodeURIComponent(availabilityRecord.employeeId)}`
        : 'http://127.0.0.1:5000/api/availability',
      {
        method: isUpdate ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employeeId: availabilityRecord.employeeId,
          employeeName: availabilityRecord.employeeName,
          weeklyOff: availabilityRecord.weeklyOff,
        }),
      }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to save employee availability.')
    }

    const formattedRecord = {
      id: result.id,
      employeeId: result.employee_id,
      employeeName: result.employee_name,
      weeklyOff: result.weekly_off,
    }

    setAvailability((previous) =>
      isUpdate
        ? previous.map((item) =>
            item.employeeId === formattedRecord.employeeId
              ? formattedRecord
              : item
          )
        : [...previous, formattedRecord]
    )

    return formattedRecord
  }

  // Delete employee availability from SQLite
  async function handleDeleteAvailability(employeeId) {
    const response = await fetch(
      `http://127.0.0.1:5000/api/availability/${encodeURIComponent(employeeId)}`,
      { method: 'DELETE' }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to delete employee availability.')
    }

    setAvailability((previous) =>
      previous.filter((item) => item.employeeId !== employeeId)
    )
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="main-content">
        <div id="dashboard" className="navigation-section">
          <header className="top-header">
            <h2>Dashboard</h2>
            <p>Smart Roster Management System</p>
          </header>

          <section className="welcome-section">
            <h1>Welcome to RosterFlow!</h1>
            <p>Manage your workforce and employee schedules efficiently.</p>
          </section>

          <section className="stats-container">
            <StatCard title="Total Employees" value={employees.length.toString()} description="Employees registered" />
            <StatCard title="Total Brands" value={brands.length.toString()} description="Brands configured" />
            <StatCard title="Total Processes" value={processes.length.toString()} description="Processes configured" />
            <StatCard title="Total Pods" value={pods.length.toString()} description="Teams configured" />
          </section>
        </div>

        <section id="employees" className="navigation-section">
          <AddEmployee
            onAddEmployee={handleAddEmployee}
            pods={pods}
            brands={brands}
          />

          <EmployeeList
            employees={employees}
            onUpdateEmployee={handleUpdateEmployee}
            onDeleteEmployee={handleDeleteEmployee}
          />
        </section>

        <section id="brands" className="navigation-section">
          <BrandManagement
            brands={brands}
            onAddBrand={handleAddBrand}
            onUpdateBrand={handleUpdateBrand}
            onDeleteBrand={handleDeleteBrand}
          />
        </section>

        <section id="processes" className="navigation-section">
          <ProcessManagement
            processes={processes}
            onAddProcess={handleAddProcess}
            onUpdateProcess={handleUpdateProcess}
            onDeleteProcess={handleDeleteProcess}
          />
        </section>

        <section id="pods" className="navigation-section">
          <PodManagement
            pods={pods}
            onAddPod={handleAddPod}
            onUpdatePod={handleUpdatePod}
            onDeletePod={handleDeletePod}
          />
        </section>

        <section id="leaves" className="navigation-section">
          <LeaveManagement
            leaves={leaves}
            onAddLeave={handleAddLeave}
            onUpdateLeave={handleUpdateLeave}
            onDeleteLeave={handleDeleteLeave}
          />
        </section>
        <section id="availability" className="navigation-section">
  <EmployeeAvailability
    employees={employees}
    availability={availability}
    onSaveAvailability={handleSaveAvailability}
    onDeleteAvailability={handleDeleteAvailability}
  />
</section>

        
        <section id="calendar" className="navigation-section">
          <WorkingCalendar
            brands={brands}
            brandCalendars={brandCalendars}
            setBrandCalendars={setBrandCalendars}
          />
        </section>

        <section id="shifts" className="navigation-section">
          <ShiftManagement shifts={shifts} setShifts={setShifts} />
        </section>

        <section id="coverage" className="navigation-section">
          <CoverageManagement
            processes={processes}
            shifts={shifts}
            coverageRules={coverageRules}
            setCoverageRules={setCoverageRules}
          />
        </section>

        <section id="rosters" className="navigation-section">
          <RosterScheduling
            employees={employees}
            shifts={shifts}
            leaves={leaves}
            coverageRules={coverageRules}
            availability={availability}
            brandCalendars={brandCalendars}
          />
        </section>
      </main>
    </div>
  )
}

export default App
