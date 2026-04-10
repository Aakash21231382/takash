import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaUser } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const handleClose = () => setMenuOpen(false);
  return (
    <nav className="sticky top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        
        <Link to="/" className="text-2xl font-bold cursor-pointer">
          Aa<span className="text-indigo-600">k</span>ash
        </Link>

        
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li className="hover:text-indigo-600 transition">
           
              <Link to="/features" >
              Features
            </Link>
          </li>
          <li className="hover:text-indigo-600 transition">
           
            <Link to="/usecases" >
              Use Cases
            </Link>
          </li>
          <li className="hover:text-indigo-600 transition">
            {/* <Link to="/" state={{ scrollTo: "pricing" }}>Pricing</Link> */}
            <Link to="/pricing" >Pricing</Link>
          </li>
          <li className="hover:text-indigo-600 transition">
            
            <Link to="/testiminols" >Testimonials</Link>
          </li>
        </ul>

          
        <div className="hidden md:flex gap-4">
          {/* <Link
            to="/login"
            className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-600 hover:text-white transition"
          >
            Login
          </Link> */}
          <div className="mt-2 px-5 text-2xl"><FaUser/></div>
          <Link
            to="/signup"
            
            className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-md"
          >
           SignUp
          </Link>
        </div>

        
        <div
          className="md:hidden text-2xl cursor-pointer z-50"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setMenuOpen(false)}
      ></div>

   
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-gray-900 text-white transform transition-transform duration-300 z-50 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        <div className="flex justify-end p-4">
          <FaTimes
            className="text-2xl cursor-pointer"
            onClick={() => setMenuOpen(false)}
          />
        </div>
      
      <div className="d-flex flex  mx-5" >
      <Link to="/" className="text-2xl font-bold cursor-pointer" onClick={handleClose}>
          Aa<span className="text-indigo-600">k</span>ash
        </Link>
        <div className="mt-2 px-5 text-2xl mx-5" onClick={handleClose}><FaUser/></div>
      </div>
     
        <ul className="flex flex-col gap-6 px-6 mt-4 text-lg">
          <li className="hover:text-indigo-400 transition">
          <Link to="/features" onClick={handleClose}>
              Features
            </Link>
          </li>
          <li className="hover:text-indigo-400 transition">
          <Link to="/usecases" onClick={handleClose}>
              Use Cases
            </Link>
          </li>
          <li className="hover:text-indigo-400 transition">
          <Link to="/pricing" onClick={handleClose} >Pricing</Link>
          </li>
          <li className="hover:text-indigo-400 transition">
          <Link to="/testiminols" onClick={handleClose} >Testimonials</Link>
          </li>
        </ul>

    
        <div className="border-t border-gray-700 my-6 mx-6"></div>

      
        <div className="flex flex-col gap-4 px-6 text-center d-flex">
       

          <Link
            to="/signup"
            onClick={handleClose}
            className="w-full py-2 bg-indigo-600 rounded-lg hover:bg-indigo-700 transition shadow-lg"
          >
            SignUp
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
