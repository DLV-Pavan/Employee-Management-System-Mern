
import { useEffect, useState } from 'react';
import API from '../services/api';

function EmployeeList({ refresh }) {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState('');
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const [editData, setEditData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    salary: ''
  });

  // Fetch employees
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await API.get('/employees');
      setEmployees(response.data);
      setError('');
    } catch (error) {
      setError('Unable to fetch employees.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [refresh]);

  // Delete employee
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this employee?'
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/employees/${id}`);
      alert('Employee deleted successfully!');
      fetchEmployees();
    } catch (error) {
      alert('Failed to delete employee.');
    }
  };

  // Select employee for editing
  const handleEdit = (employee) => {
    setEditId(employee._id);

    setEditData({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      designation: employee.designation,
      salary: employee.salary
    });
  };

  // Handle form changes
  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    });
  };

  // Update employee
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/employees/${editId}`, {
        ...editData,
        salary: Number(editData.salary)
      });

      alert('Employee updated successfully!');
      setEditId(null);
      fetchEmployees();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update employee.');
    }
  };

  // Search employees
  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase();

    return (
      employee.name.toLowerCase().includes(searchText) ||
      employee.email.toLowerCase().includes(searchText) ||
      employee.department.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="card p-4 shadow-sm mt-4">
      <h4 className="mb-3">Employee Records</h4>

      {/* Search box */}
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search by name, email or department..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      <div className="table-responsive">
        <table className="table table-bordered table-hover">
          <thead className="table-primary">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="text-center">
                  Loading employees...
                </td>
              </tr>
            ) : filteredEmployees.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">
                  No employees found.
                </td>
              </tr>
            ) : (
              filteredEmployees.map((employee) => (
                <tr key={employee._id}>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.department}</td>
                  <td>{employee.designation}</td>
                  <td>₹{employee.salary}</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(employee)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(employee._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Edit employee form */}
      {editId && (
        <div className="card p-4 mt-4">
          <h4 className="mb-3">Edit Employee</h4>

          <form onSubmit={handleUpdate}>
            {Object.keys(editData).map((field) => (
              <div className="mb-3" key={field}>
                <label className="form-label text-capitalize">
                  {field}
                </label>

                <input
                  type={
                    field === 'salary'
                      ? 'number'
                      : field === 'email'
                      ? 'email'
                      : 'text'
                  }
                  name={field}
                  className="form-control"
                  value={editData[field]}
                  onChange={handleChange}
                  required
                  min={field === 'salary' ? '0' : undefined}
                />
              </div>
            ))}

            <button type="submit" className="btn btn-success me-2">
              Update Employee
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setEditId(null)}
            >
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default EmployeeList;
