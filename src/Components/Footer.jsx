import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0f0f0f] text-gray-300 pt-12 mt-0 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/*About */}
        <div>
          <h2 className="text-2xl font-bold text-pink-500 mb-4">Cinephile</h2>
          <p className="text-sm leading-relaxed text-gray-400">
            Discover the latest movies, TV shows, and blockbusters. Your
            cinematic journey starts here!
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-pink-400">
                Home
              </Link>
            </li>
            <li>
              <Link to="/movie" className="hover:text-pink-400">
                Movies
              </Link>
            </li>
            <li>
              <Link to="/show" className="hover:text-pink-400">
                TV Shows
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-pink-400">
                About Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Support</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-pink-400">
                Help Center
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-pink-400">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-pink-400">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-pink-400">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <a href="#" className="hover:text-pink-400">
              <FaFacebook />
            </a>
            <a href="#" className="hover:text-pink-400">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-pink-400">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-pink-400">
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center text-sm text-gray-500 border-t border-gray-800 mt-10 py-6">
        <span className="text-gray-400">© {new Date().getFullYear()} </span>
        <span className="text-pink-400 font-semibold">CineBuddies</span>
        <span className="text-gray-400">. All rights reserved.</span>
      </div>
    </footer>
  );
}
