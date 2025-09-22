import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Home,
  Briefcase,
  Info,
  Linkedin,
  Github,
  Menu,
  Mail,
  FileText
} from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-gray-900 text-white py-4 px-2 md:px-6 shadow-md w-full fixed top-0 left-0 z-50 ">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* LEFT: Brand + Main Nav */}
        <div className="flex items-center space-x-10">
          {/* Brand */}
          {/* <Link
            to="/"
            className="text-2xl font-bold tracking-wider bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent"
          >
            Rachana Bhuma
          </Link> */}

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex space-x-6 text-lg items-center">
            <li className="hover:text-pink-400 transition flex items-center gap-1">
              <Home size={20} />
              <Link to="/">Home</Link>
            </li>
            <li className="hover:text-pink-400 transition flex items-center gap-1">
              <Briefcase size={20} />
              <Link to="/projects">Projects</Link>
            </li>
            <li className="hover:text-pink-400 transition flex items-center gap-1">
              <Info size={20} />
              <Link to="/about">About</Link>
            </li>
            <li className="hover:text-pink-400 transition flex items-center gap-1">
              <Github size={20} />
              <a
                href="https://github.com/rachanabhuma"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
            <li className="hover:text-pink-400 transition flex items-center gap-1">
              <Linkedin size={20} />
              <a
                href="https://linkedin.com/in/rachana-bhuma-5191a3291"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        {/* RIGHT: Contact & Resume (only on desktop) */}
        <div className="hidden md:flex items-center space-x-4 text-lg">
          <Link
            to="/contact"
            className="hover:text-pink-400 transition flex items-center gap-1"
          >
            <Mail size={20} /> Contact
          </Link>
          <Link
            to="/resume"
            className="hover:text-pink-400 transition flex items-center gap-1"
          >
            <FileText size={20} /> Resume
          </Link>
          
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <ul className="md:hidden mt-4 space-y-4 text-lg font-medium">
          <li className="hover:text-pink-400 transition flex items-center gap-2">
            <Home size={20} />
            <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          </li>
          <li className="hover:text-pink-400 transition flex items-center gap-2">
            <Briefcase size={20} />
            <Link to="/projects" onClick={() => setIsOpen(false)}>Projects</Link>
          </li>
          <li className="hover:text-pink-400 transition flex items-center gap-2">
            <Info size={20} />
            <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
          </li>
          <li className="hover:text-pink-400 transition flex items-center gap-2">
            <Github size={20} />
            <a
              href="https://github.com/rachanabhuma"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
            >
              GitHub
            </a>
          </li>
          <li className="hover:text-pink-400 transition flex items-center gap-2">
            <Linkedin size={20} />
            <a
              href="https://linkedin.com/in/rachana-bhuma-5191a3291"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
            >
              LinkedIn
            </a>
          </li>
          <li className="hover:text-pink-400 transition flex items-center gap-2">
            <Mail size={20} />
            <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
          </li>
          <li className="hover:text-pink-400 transition flex items-center gap-2">
            <Info size={20} />
            <Link to="/resume" onClick={() => setIsOpen(false)}>Resume</Link>
          </li>
        </ul>
      )}
    </nav>
  )
}

export default Navbar
