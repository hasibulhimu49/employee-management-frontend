import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-linear-to-r from-gray-900 to-gray-800 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 hover:text-blue-400 transition-colors">
        <div className="text-2xl font-bold bg-linear-to-br from-blue-600 to-blue-700 px-3 py-1 rounded inline-flex items-center justify-center w-10 h-10">📊</div>
        <span className="text-xl font-bold">EMS</span>
      </Link>

      {/* Links */}
      <div className="flex gap-6 items-center">
        <Link to="/" className="hover:text-blue-400 transition-colors font-medium">
          Home
        </Link>

        <Link to="/employees" className="hover:text-blue-400 transition-colors font-medium">
          Employees
        </Link>

        <Link to="/about" className="hover:text-blue-400 transition-colors font-medium">
          About
        </Link>
      </div>
      
    </nav>
  );
};

export default Navbar;