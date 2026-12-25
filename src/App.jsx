import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

import StudentForm from './components/StudentForm'
import SearchBar from './components/SearchBar'

const API_URL = 'https://student-management-backend-lzmm.onrender.com/api/students';

function App() {
  const [students, setStudents] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  // Get students from backend
  async function fetchStudents(search = searchTerm) {
    try {
      const response = await axios.get(API_URL, {
        params: { search }
      })

      setStudents(response.data)
    } catch (error) {
      console.error('Error fetching students:', error)
      alert('Unable to load students. Check whether backend is running.')
    }
  }

  useEffect(() => {
    fetchStudents(searchTerm)
  }, [searchTerm])

  // Add student
  async function addStudent(newStudent) {
    try {
      await axios.post(API_URL, newStudent)
      alert('Student added successfully!')
      fetchStudents()
    } catch (error) {
      console.error('Error adding student:', error)
      alert(error.response?.data?.message || 'Unable to add student!')
    }
  }

  // Delete student
  async function deleteStudent(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    )

    if (!confirmDelete) return

    try {
      await axios.delete(`${API_URL}/${id}`)
      alert('Student deleted successfully!')
      fetchStudents()
    } catch (error) {
      console.error('Error deleting student:', error)
      alert('Unable to delete student!')
    }
  }

  // Edit student
  async function editStudent(student) {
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

    if (
      !name.trim() ||
      !regNo.trim() ||
      !email.trim() ||
      !department.trim() ||
      !year.trim()
    ) {
      alert('All fields are required!')
      return
    }

    const updatedStudent = {
      name: name.trim(),
      regNo: regNo.trim(),
      email: email.trim(),
      department: department.trim(),
      year: year.trim()
    }

    try {
      await axios.put(`${API_URL}/${student.id}`, updatedStudent)
      alert('Student updated successfully!')
      fetchStudents()
    } catch (error) {
      console.error('Error updating student:', error)
      alert('Unable to update student!')
    }
  }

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
                {students.length > 0 ? (
                  students.map(student => (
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