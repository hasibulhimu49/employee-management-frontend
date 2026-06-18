import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        {/* Logo */}
        <div className="mb-6">
          <div className="text-6xl font-bold text-blue-600 mb-2">📊 EMS</div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Employee Management System</h1>
        </div>

        <p className="text-xl text-gray-600 mb-8">
          Streamline your workforce management with our modern, efficient employee management solution.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <Button
            onClick={() => navigate("/employees")}
            className="text-lg px-8 py-3"
          >
            Go to Dashboard
          </Button>
          <Button
            onClick={() => navigate("/about")}
            variant="outline"
            className="text-lg px-8 py-3"
          >
            Learn More
          </Button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-3">👥</div>
            <h3 className="text-lg font-semibold text-gray-800">Manage Employees</h3>
            <p className="text-gray-600 mt-2">Add, edit, and manage employee records effortlessly.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-3">📈</div>
            <h3 className="text-lg font-semibold text-gray-800">Track Details</h3>
            <p className="text-gray-600 mt-2">Keep track of all employee information in one place.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="text-lg font-semibold text-gray-800">Real-time Updates</h3>
            <p className="text-gray-600 mt-2">Instant synchronization across all changes.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;