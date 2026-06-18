const About = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">About Us</h1>
      
      <div className="bg-white rounded-lg shadow-md p-8 mb-6">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">Employee Management System</h2>
        <p className="text-gray-600 mb-4">
          Welcome to the Employee Management System - a modern, efficient solution for managing your organization's workforce.
        </p>
        
        <h3 className="text-xl font-semibold mb-3 text-gray-700">Features</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6">
          <li>Add, edit, and delete employee records</li>
          <li>View comprehensive employee list</li>
          <li>Track employee details including name, email, phone, and department</li>
          <li>User-friendly interface for easy navigation</li>
          <li>Real-time data synchronization</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-700">Technology Stack</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6">
          <li>React 19 - UI library</li>
          <li>Vite - Build tool</li>
          <li>Tailwind CSS - Styling</li>
          <li>React Router - Navigation</li>
          <li>Axios - HTTP client</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-700">Contact & Support</h3>
        <p className="text-gray-600">
          For support or inquiries, please contact our team at <span className="font-semibold">support@ems.com</span>
        </p>
      </div>
    </div>
  );
};

export default About;
