
const Employee = require('../models/Employee');
const mongoose = require('mongoose');

const sendValidationError = (res, error) => {
    const messages = error.errors
        ? Object.values(error.errors).map((fieldError) => fieldError.message)
        : [error.message];

    return res.status(400).json({
        message: 'Validation failed',
        errors: messages
    });
};

const sendDuplicateEmailError = (res) => {
    return res.status(409).json({
        message: 'An employee with this email already exists'
    });
};

// Get all employees
const getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find();
        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({ message: 'Unable to retrieve employees' });
    }
};

// Add employee
const addEmployee = async (req, res) => {
    try {
        const employee = await Employee.create(req.body);
        res.status(201).json(employee);
    } catch (error) {
        if (error.code === 11000) {
            return sendDuplicateEmailError(res);
        }

        if (error.name === 'ValidationError') {
            return sendValidationError(res, error);
        }

        res.status(500).json({ message: 'Unable to add employee' });
    }
};

// Update employee
const updateEmployee = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid employee ID' });
        }

        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }

        res.status(200).json(employee);
    } catch (error) {
        if (error.code === 11000) {
            return sendDuplicateEmailError(res);
        }

        if (error.name === 'ValidationError') {
            return sendValidationError(res, error);
        }

        res.status(500).json({ message: 'Unable to update employee' });
    }
};

// Delete employee
const deleteEmployee = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid employee ID' });
        }

        const employee = await Employee.findByIdAndDelete(req.params.id);

        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }

        res.status(200).json({ message: 'Employee deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Unable to delete employee' });
    }
};

module.exports = {
    getEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee
};
