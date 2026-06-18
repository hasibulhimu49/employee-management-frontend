import { useState } from "react";
import { createEmployee } from "../../services/employeeService";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";

const AddEmployee = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({
      ...employee,
      [name]: value,
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!employee.name || !employee.email || !employee.phone || !employee.department) {
      setError("All fields are required");
      return;
    }

    try {
      setLoading(true);
      await createEmployee(employee);
      navigate("/employees");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create employee");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Add New Employee</h2>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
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
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save Employee"}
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

export default AddEmployee;