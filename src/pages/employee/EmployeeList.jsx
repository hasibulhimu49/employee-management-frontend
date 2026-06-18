import { useEffect, useState } from "react";
import {
  getAllEmployees,
  deleteEmployee,
} from "../../services/employeeService";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Table from "../../components/ui/Table";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await getAllEmployees();
      setEmployees(res.data);
    } catch (err) {
      console.error("Failed to load employees:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        await deleteEmployee(id);
        loadData();
      } catch (err) {
        console.error("Failed to delete employee:", err);
      }
    }
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "department", label: "Department" },
  ];

  const actions = (row) => (
    <>
      <Button
        onClick={() => navigate(`/edit-employee/${row.id}`)}
        variant="primary"
        className="text-sm px-3 py-2"
      >
        Edit
      </Button>
      <Button
        onClick={() => handleDelete(row.id)}
        variant="danger"
        className="text-sm px-3 py-2"
      >
        Delete
      </Button>
    </>
  );

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Employee List</h2>
        <Button onClick={() => navigate("/add-employee")} className="px-6 py-2">
          ➕ Add Employee
        </Button>
      </div>

      <Table columns={columns} data={employees} actions={actions} loading={loading} />
    </div>
  );
};

export default EmployeeList;