import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">

      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-5 gap-10">

        {/* Logo + Desc */}
        <div className="lg:col-span-2">
        <Link to="/" className="text-2xl font-bold cursor-pointer">
          Aa<span className="text-indigo-600">k</span>ash
        </Link>

          <p className="text-gray-400 mb-6 leading-relaxed">
            Building the future of work with autonomous AI agents that help
            businesses automate complex tasks and make better decisions.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a className="p-2 bg-gray-800 rounded-lg hover:bg-indigo-600 transition cursor-pointer">
              <FaFacebook />
            </a>
            <a className="p-2 bg-gray-800 rounded-lg hover:bg-indigo-600 transition cursor-pointer">
              <FaTwitter />
            </a>
            <a className="p-2 bg-gray-800 rounded-lg hover:bg-indigo-600 transition cursor-pointer">
              <FaLinkedin />
            </a>
            <a className="p-2 bg-gray-800 rounded-lg hover:bg-indigo-600 transition cursor-pointer">
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Product */}
        <div>
          <h2 className="text-white font-semibold mb-4">Product</h2>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Features</li>
            <li className="hover:text-white cursor-pointer">Pricing</li>
            <li className="hover:text-white cursor-pointer">API</li>
            <li className="hover:text-white cursor-pointer">Integration</li>
            <li className="hover:text-white cursor-pointer">Documentation</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h2 className="text-white font-semibold mb-4">Company</h2>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Blog</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Press</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h2 className="text-white font-semibold mb-4">Resources</h2>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Community</li>
            <li className="hover:text-white cursor-pointer">Help Center</li>
            <li className="hover:text-white cursor-pointer">Partners</li>
            <li className="hover:text-white cursor-pointer">Status</li>
            <li className="hover:text-white cursor-pointer">Security</li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 my-10 mx-6"></div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">

        <p className="text-gray-500">
          © 2025 AgentAI. All rights reserved.
        </p>

        <ul className="flex gap-6 text-gray-400">
          <li className="hover:text-white cursor-pointer">Terms</li>
          <li className="hover:text-white cursor-pointer">Privacy</li>
          <li className="hover:text-white cursor-pointer">Cookies</li>
        </ul>
      </div>

    </footer>
  );
};

export default Footer;