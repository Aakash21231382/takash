import React from "react";
import { FaFacebook, FaGoogle } from "react-icons/fa";
import { Link } from "react-router-dom";

const Signup = () => {

  const handldeSubmit  = (e) =>{
    e.preventDefault();
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-purple-100 px-4 ">


      <div className="w-full max-w-md bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-8 m-[20px] md:my-5">

        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Sign Up
        </h1>

       
        <form className="space-y-5" onSubmit={handldeSubmit}>

      
          <div>
            <label className="text-sm text-gray-600">Full Name</label>
            <input
              type="text"
              required
              placeholder="Enter your name"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Password</label>
            <input
              type="password"
              required
              placeholder="Create a password"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

   
          <div>
            <label className="text-sm text-gray-600">Confirm Password</label>
            <input
              type="password"
              required
              placeholder="Confirm your password"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

 
          <button
            type="submit"
            className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium"
          >
            Sign Up
          </button>
        </form>

        
        <div className="flex items-center my-6">
          <div className="flex-grow border-t"></div>
          <span className="mx-3 text-gray-400 text-sm">OR</span>
          <div className="flex-grow border-t"></div>
        </div>

     
        <div className="space-y-3">

          <button className="w-full flex items-center justify-center gap-3 py-2 border rounded-lg hover:bg-gray-100 transition">
            <FaFacebook className="text-blue-600" />
            Continue with Facebook
          </button>

          <button className="w-full flex items-center justify-center gap-3 py-2 border rounded-lg hover:bg-gray-100 transition">
            <FaGoogle className="text-red-500" />
            Continue with Google
          </button>

        </div>

      
        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 font-medium hover:underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;