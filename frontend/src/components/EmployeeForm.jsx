
import { useState } from 'react';
import API from '../services/api';

function EmployeeForm({ onEmployeeAdded }) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    salary: ''
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'phone' && !/^\d{0,10}$/.test(value)) {
      return;
    }

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Add employee
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^\d{10}$/.test(formData.phone)) {
      alert('Phone number must contain exactly 10 digits.');
      return;
    }

    if (Number(formData.salary) <= 0) {
      alert('Salary must be greater than zero.');
      return;
    }

    try {
      setLoading(true);

      await API.post('/employees', {
        ...formData,
        salary: Number(formData.salary)
      });

      alert('Employee added successfully!');

      onEmployeeAdded();

      setFormData({
        name: '',
        email: '',
        phone: '',
        department: '',
        designation: '',
        salary: ''
      });

    } catch (error) {
      alert(
        error.response?.data?.message ||
        'Failed to add employee.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-4 shadow-sm">
      <h4 className="mb-3">Add Employee</h4>

      <form onSubmit={handleSubmit}>
        {Object.keys(formData).map((field) => (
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
              placeholder={`Enter ${field}`}
              value={formData[field]}
              onChange={handleChange}
              required
              min={field === 'salary' ? '0.01' : undefined}
              maxLength={field === 'phone' ? 10 : undefined}
              disabled={loading}
            />
          </div>
        ))}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Adding Employee...' : 'Add Employee'}
        </button>
      </form>
    </div>
  );
}

export default EmployeeForm;
