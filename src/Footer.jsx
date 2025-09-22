import React from "react";
import { Mail, Phone, Linkedin, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r bg-gray-900 text-white py-8 mt-10">
      <div className="container mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        
        {/* About */}
        <div>
          <h2 className="text-xl font-semibold mb-3">About Me</h2>
          <p className="text-white text-sm leading-relaxed">
            Passionate frontend developer skilled in React, TailwindCSS, and modern web technologies. 
            I love building interactive and user-friendly applications.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Contact</h2>
          <ul className="space-y-2 text-white text-sm">
            <li className="flex items-center justify-center md:justify-start gap-2">
              <Phone size={16} className="text-pink-400" /> +91 72072 73467
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <Mail size={16} className="text-yellow-300" /> bhumarachana26@gmail.com
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <MapPin size={16} className="text-green-400" /> Thudhicherla, Nandyal (D)
            </li>
          </ul> 
        </div>

        {/* Socials */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Follow Me</h2>
          <ul className="flex justify-center md:justify-start gap-4">
            <li>
              <a
                href="https://linkedin.com/in/rachana-yadav-5191a3291"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition"
              >
                <Linkedin size={22} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-8 border-t border-blue-950 pt-4 text-center text-white text-sm">
        <div className=" p-3">
          © {new Date().getFullYear()} Rachana Bhuma. All rights reserved.
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
