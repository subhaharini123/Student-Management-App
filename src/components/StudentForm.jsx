import { useState } from 'react'

function StudentForm({ onAddStudent, existingStudents }) {

  const [name, setName] = useState('')
  const [regNo, setRegNo] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [year, setYear] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!name.trim() || !regNo.trim() ||
        !email.trim() || !department || !year) {
      setError('All fields are required!')
      return
    }

    // Name validation
    const namePattern = /^[a-zA-Z\s]+$/

    if (!namePattern.test(name.trim())) {
      setError('Name should contain only letters!')
      return
    }

    // Register number validation
    if (/\s/.test(regNo.trim())) {
      setError('Register Number should not contain spaces!')
      return
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address!')
      return
    }

    // Duplicate validation
    const duplicate = existingStudents.some(
      student =>
        student.regNo.toLowerCase() ===
        regNo.trim().toLowerCase()
    )

    if (duplicate) {
      setError('Register Number already exists!')
      return
    }

    // Create student
    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      regNo: regNo.trim(),
      email: email.trim(),
      department,
      year
    }

    onAddStudent(newStudent)

    setName('')
    setRegNo('')
    setEmail('')
    setDepartment('')
    setYear('')
    setError('')

    alert('Student registered successfully!')
  }

  return (
    <div className="form-card">

      <h2>Register New Student</h2>

      <form onSubmit={handleSubmit}>

        <label>Student Name</label>
        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <label>Register Number</label>
        <input
          type="text"
          placeholder="Enter register number"
          value={regNo}
          onChange={e => setRegNo(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <label>Department</label>
        <select
          value={department}
          onChange={e => setDepartment(e.target.value)}
          required
        >
          <option value="">Select Department</option>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
          <option value="MECH">MECH</option>
        </select>

        <label>Year</label>
        <select
          value={year}
          onChange={e => setYear(e.target.value)}
          required
        >
          <option value="">Select Year</option>
          <option value="1st Year">1st Year</option>
          <option value="2nd Year">2nd Year</option>
          <option value="3rd Year">3rd Year</option>
          <option value="4th Year">4th Year</option>
        </select>

        {error && (
          <p className="error-message">{error}</p>
        )}

        <button type="submit" className="add-btn">
          Register Student
        </button>

      </form>
    </div>
  )
}

export default StudentForm