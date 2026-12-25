
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    ssl:{
        ca: process.env.DB_SSL_CA
    }
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err.message);
    } else {
        console.log("MySQL Database Connected Successfully!");
    }
});

// Test API
app.get("/", (req, res) => {
    res.send("Student Management API is Running!");
});

// GET All Students + Search
app.get("/api/students", (req, res) => {
    const search = req.query.search || "";

    const sql = `
        SELECT * FROM students
        WHERE name LIKE ? OR regNo LIKE ?
        ORDER BY id DESC
    `;

    db.query(
        sql,
        [`%${search}%`, `%${search}%`],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Error retrieving students",
                    error: err.message
                });
            }

            res.status(200).json(result);
        }
    );
});

// GET Student By ID
app.get("/api/students/:id", (req, res) => {
    const studentId = req.params.id;

    const sql = "SELECT * FROM students WHERE id = ?";

    db.query(sql, [studentId], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error retrieving student",
                error: err.message
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(result[0]);
    });
});

// POST - Register Student
app.post("/api/students", (req, res) => {
    const { name, regNo, email, department, year } = req.body;

    if (!name || !regNo || !email || !department || !year) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const sql = `
        INSERT INTO students
        (name, regNo, email, department, year)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [name, regNo, email, department, year],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Error registering student",
                    error: err.message
                });
            }

            res.status(201).json({
                message: "Student registered successfully!",
                studentId: result.insertId
            });
        }
    );
});

// PUT - Update Student
app.put("/api/students/:id", (req, res) => {
    const { name, regNo, email, department, year } = req.body;
    const studentId = req.params.id;

    const sql = `
        UPDATE students
        SET name=?, regNo=?, email=?, department=?, year=?
        WHERE id=?
    `;

    db.query(
        sql,
        [name, regNo, email, department, year, studentId],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Error updating student",
                    error: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Student not found"
                });
            }

            res.status(200).json({
                message: "Student updated successfully!"
            });
        }
    );
});

// DELETE - Delete Student
app.delete("/api/students/:id", (req, res) => {
    const studentId = req.params.id;

    const sql = "DELETE FROM students WHERE id = ?";

    db.query(sql, [studentId], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error deleting student",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully!"
        });
    });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
