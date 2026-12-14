import { useState, useEffect } from 'react'
import './App.css'


import StudentForm from './components/StudentForm'
import SearchBar from './components/SearchBar'

function App() {

const [students, setStudents] = useState([])

  const [searchTerm, setSearchTerm] = useState('')
  useEffect(() => {
  fetch('http://localhost:5000/api/students')
    .then(response => {
      if (!response.ok) {
        throw new Error('Failed to fetch students')
      }
      return response.json()
    })
    .then(data => {
      setStudents(data)
    })
    .catch(error => {
      console.error('Error fetching students:', error)
    })
}, [])

 async function addStudent(newStudent) {
  try {
    const response = await fetch('http://localhost:5000/api/students', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newStudent)
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Registration failed')
    }

const result = {
  ...newStudent,
  id: data.studentId
}

setStudents(prev => [...prev, result])

alert('Student registered successfully!')

  } catch (error) {
    console.error('Error:', error)
    alert('Student registration failed!')
  }
}

  // Delete student
  function deleteStudent(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    )

    if (confirmDelete) {
      setStudents(prev =>
        prev.filter(student => student.id !== id)
      )
    }
  }

  // Edit student
  function editStudent(student) {

    const name = window.prompt('Enter Student Name:', student.name)
    if (name === null) return

    const regNo = window.prompt('Enter Register Number:', student.regNo)
    if (regNo === null) return

    const email = window.prompt('Enter Email:', student.email)
    if (email === null) return

    const department = window.prompt(
      'Enter Department:', student.department
    )
    if (department === null) return

    const year = window.prompt('Enter Year:', student.year)
    if (year === null) return

    if (!name.trim() || !regNo.trim() || !email.trim() ||
        !department.trim() || !year.trim()) {
      alert('All fields are required!')
      return
    }

    const updatedStudent = {
      id: student.id,
      name,
      regNo,
      email,
      department,
      year
    }

    setStudents(prev =>
      prev.map(item =>
        item.id === student.id ? updatedStudent : item
      )
    )

    alert('Student updated successfully!')
  }

  // Search student
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.regNo.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>StudentHub</h2>
        <p className="active">Dashboard</p>
        <p>Students</p>
        <p>Registration</p>
      </aside>

      <main className="main-content">

        <header>
          <div>
            <h1>Student Management</h1>
            <p>Manage your students in one place.</p>
          </div>
        </header>

        <section className="stats">

          <div className="stat-card">
            <h3>Total Students</h3>
            <h1>{students.length}</h1>
          </div>

          <div className="stat-card">
            <h3>Departments</h3>
            <h1>5</h1>
          </div>

          <div className="stat-card">
            <h3>Active Students</h3>
            <h1>{students.length}</h1>
          </div>

        </section>

        <StudentForm
  onAddStudent={addStudent}
  existingStudents={students}
/>

        <section className="student-section">

          <h2>Student Details</h2>

          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <div className="table-container">
            <table>

              <thead>
                <tr>
                  <th>Name</th>
                  <th>Register No</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredStudents.length > 0 ? (
                  filteredStudents.map(student => (
                    <tr key={student.id}>

                      <td>{student.name}</td>
                      <td>{student.regNo}</td>
                      <td>{student.department}</td>
                      <td>{student.year}</td>
                      <td>{student.email}</td>

                      <td>
                        <button
                          className="edit-btn"
                          onClick={() => editStudent(student)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => deleteStudent(student.id)}
                        >
                          Delete
                        </button>
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6">No students found!</td>
                  </tr>
                )}

              </tbody>

            </table>
          </div>

        </section>

      </main>
    </div>
  )
}

export default App