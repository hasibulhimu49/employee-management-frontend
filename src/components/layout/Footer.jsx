const Footer = () => {
  return (
    <footer className="bg-linear-to-r from-gray-900 to-gray-800 text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left side */}
        <div>
          <p className="text-sm text-gray-300 font-semibold flex items-center gap-2">
            <span>📊</span>
            <span>Employee Management System</span>
          </p>
          <p className="text-xs text-gray-400 mt-1">
            © {new Date().getFullYear()} EMS. All rights reserved.
          </p>
        </div>

        {/* Center links */}
        <div className="flex space-x-6">
          <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
            Privacy
          </a>
          <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
            Terms
          </a>
          <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
            Contact
          </a>
        </div>

        {/* Right side - Social */}
        <div className="flex space-x-4 text-lg">
          <a href="#" className="hover:text-blue-400 transition-colors" title="Facebook">📘</a>
          <a href="#" className="hover:text-blue-400 transition-colors" title="Twitter">𝕏</a>
          <a href="#" className="hover:text-blue-400 transition-colors" title="GitHub">🐙</a>
          <a href="#" className="hover:text-blue-400 transition-colors" title="LinkedIn">💼</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;