import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold" style={{ color: "#003e29" }}>
          GreenTech
        </Link>

        {/* Menu (Desktop) */}
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="text-black hover:text-[#467061]">Home</Link>
          <Link to="/carbon-tracker" className="text-black hover:text-[#467061]">Carbon Tracker</Link>
          <Link to="/marketplace" className="text-black hover:text-[#467061]">Marketplace</Link>
          <Link to="/community" className="text-black hover:text-[#467061]">Community</Link>
          <Link to="/dashboard" className="text-black hover:text-[#467061]">Dashboard</Link>
            <Link to="/register" className="text-white bg-green-700 hover:bg-green-800 px-4 py-2 rounded">Register</Link>
            <Link to="/login" className="text-green-700 border border-green-700 hover:bg-green-700 hover:text-white px-4 py-2 rounded">Login</Link>
        </div>

        {/* Hamburger (Mobile) */}
        <button
          className="md:hidden text-black"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-50 px-4 py-3 space-y-2">
          <Link to="/" className="block text-black hover:text-[#467061]">Home</Link>
          <Link to="/MultiStepCarbonTracker" className="block text-black hover:text-[#467061]">Carbon Tracker</Link>
          <Link to="/marketplace" className="block text-black hover:text-[#467061]">Marketplace</Link>
          <Link to="/community" className="block text-black hover:text-[#467061]">Community</Link>
          <Link to="/dashboard" className="block text-black hover:text-[#467061]">Dashboard</Link>
          <Link to="/register" className="block px-3 py-2 text-white bg-green-700 rounded">Register</Link>
          <Link to="/login" className="block px-3 py-2 text-green-700 border border-green-700 rounded hover:bg-green-700 hover:text-white">Login</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
