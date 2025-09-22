const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
app.use(express.json())
app.use(cors())

// 1. Connect MongoDB
mongoose.connect(process.env.MONGODB)
// 2. Create Schema + Model
const StudentSchema = new mongoose.Schema({
  name: String,
  email: String,
})
const Student = mongoose.model("Student", StudentSchema)

// 3. CRUD Routes

// Create
app.post("/students", async (req, res) => {
  const student = new Student(req.body)
  await student.save()
  res.json(student)
})

// Read (all)
app.get("/students", async (req, res) => {
  const students = await Student.find()
  res.json(students)
})

// Update
app.put("/students/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(student)
})

// Delete
app.delete("/students/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id)
  res.json({ message: "Student deleted" })
})

// Start server
app.listen(process.env.PORT, () => console.log("Server running on http://localhost:5000"))
