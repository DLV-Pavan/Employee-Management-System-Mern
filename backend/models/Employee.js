
const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Employee name is required'],
      trim: true
    },

    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please enter a valid email address'
      ]
    },

    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      match: [
        /^\d{10}$/,
        'Phone number must contain exactly 10 digits'
      ]
    },

    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true
    },

    designation: {
      type: String,
      required: [true, 'Designation is required'],
      trim: true
    },

    salary: {
      type: Number,
      required: [true, 'Salary is required'],
      min: [0.01, 'Salary must be greater than zero']
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Employee', employeeSchema);
