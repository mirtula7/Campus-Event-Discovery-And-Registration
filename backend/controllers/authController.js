const bcrypt = require("bcryptjs");
const Student = require("../models/Student");

const registerStudent = async (req, res) => {
  try {
    const { name, studentId, email, department, password } = req.body;

    if (!name || !studentId || !email || !department || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const existingStudent = await Student.findOne({
      $or: [{ email }, { studentId }]
    });

    if (existingStudent) {
      return res.status(409).json({
        message: "Student already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const student = await Student.create({
      name,
      studentId,
      email,
      department,
      password: hashedPassword
    });

    res.status(201).json({
      message: "Student registered successfully",
      student: {
        id: student._id,
        name: student.name,
        studentId: student.studentId,
        email: student.email,
        department: student.department
      }
    });
  } catch (error) {
    console.error("Student registration error:", error);

    res.status(500).json({
      message: "Server error"
    });
  }
};

module.exports = {
  registerStudent
};