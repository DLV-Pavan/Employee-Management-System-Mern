import { useState } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';

function App() {
  const [refresh, setRefresh] = useState(false);

  const handleEmployeeAdded = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="container mt-5">
      <div className="text-center mb-4">
        <h1 className="text-primary fw-bold">
          Employee Management System
        </h1>
        <p className="text-muted">
          Manage your employee records easily.
        </p>
      </div>

      <EmployeeForm onEmployeeAdded={handleEmployeeAdded} />

      <EmployeeList refresh={refresh} />
    </div>
  );
}

export default App;