import { useEffect, useState } from "react";
import {
  getEmployeeById,
  updateEmployee,
} from "../../services/employeeService";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await getEmployeeById(id);
        setEmployee(res.data);
      } catch (err) {
        setError("Failed to load employee data");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({
      ...employee,
      [name]: value,
    });
    setError("");
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    if (!employee.name || !employee.email || !employee.phone || !employee.department) {
      setError("All fields are required");
      return;
    }

    try {
      setSubmitting(true);
      await updateEmployee(id, employee);
      navigate("/employees");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update employee");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <p className="text-gray-500 text-lg">Loading employee data...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Edit Employee</h2>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleUpdate}>
          <Input
            name="name"
            label="Full Name"
            placeholder="John Doe"
            value={employee.name}
            onChange={handleChange}
            required
          />

          <Input
            name="email"
            type="email"
            label="Email Address"
            placeholder="john@example.com"
            value={employee.email}
            onChange={handleChange}
            required
          />

          <Input
            name="phone"
            type="tel"
            label="Phone Number"
            placeholder="+1 (555) 123-4567"
            value={employee.phone}
            onChange={handleChange}
            required
          />

          <Input
            name="department"
            label="Department"
            placeholder="Engineering, Marketing, etc."
            value={employee.department}
            onChange={handleChange}
            required
          />

          <div className="flex gap-4 mt-8">
            <Button type="submit" disabled={submitting}>
              {submitting ? "Updating..." : "Update Employee"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate("/employees")}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEmployee;