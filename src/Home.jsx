import React from 'react'
import { Phone, Mail, Linkedin, MapPin } from 'lucide-react'
import { useNavigate } from "react-router-dom";

const skills = [
  "html.jpg",
  "css.jpg",
  "java.jpg",
  "react.jpg",
  "python.jpg",
  "sql.jpg",
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <div className="relative flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16 min-h-[90vh] bg-gray-900 overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/port2.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Left: Name */}
        <div className="relative z-10 text-center md:text-left mb-6 md:mb-0">
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold text-white font-serif">
            Rachana Bhuma
          </h1>
          <p className="text-base md:text-xl lg:text-2xl text-yellow-400 mt-4">
            Frontend Developer
          </p>
        </div>

        {/* Right: Profile Image */}
        <div className="relative z-10 mb-6 md:mb-0">
          <img
            src="profile.jpg"
            alt="Rachana Bhuma"
            className="w-28 h-28 sm:w-36 sm:h-36 md:w-48 md:h-48 lg:w-60 lg:h-60 object-cover rounded-full shadow-2xl border-4 border-white mx-auto md:mx-0"
          />
        </div>
      </div>

      {/* Contact Info */}
      {/* <div className="w-full max-w-xs p-4 text-left mx-auto md:mx-0 md:absolute md:bottom-10 md:right-6 space-y-2 text-white">
        <h3 className="flex items-center gap-2 text-sm sm:text-base">
          <Phone className="text-pink-400" size={18} /> +91 72072 73467
        </h3>
        <h3 className="flex items-center gap-2 text-sm sm:text-base">
          <Mail className="text-yellow-300" size={18} /> bhumarachana26@gmail.com
        </h3>
        <h3 className="flex items-center gap-2 text-sm sm:text-base">
          <MapPin className="text-green-400" size={18} /> Thudhicherla, Nandyal - 518508
        </h3>
      </div> */}

      {/* Education + Internships */}
      <div className="shadow-lg shadow-blue-200 bg-gray-900 flex flex-col lg:flex-row p-6 md:p-10 gap-6">
        {/* Education */}
        <div className="p-2 w-full">
          <ul className="text-left space-y-3 bg-gray-900 p-4 sm:p-6 w-full lg:w-[550px] rounded-2xl shadow-lg shadow-black hover:bg-black text-white">
            <li className="font-semibold text-base sm:text-lg">Gouthami Institution Of Technology Management For Women</li>
            <li>B.Tech - Computer Science & Engineering</li>
            <li>CGPA: 8.20 / 10 (2021–2025)</li>
            <li className="mt-4 font-semibold text-base sm:text-lg">Higher Secondary Education</li>
            <li>Sri Chaitanya Junior College, Kurnool</li>
            <li>Percentage: 87% (2019–2021)</li>
            <li className="mt-4 font-semibold text-base sm:text-lg">Secondary School Certificate (SSC)</li>
            <li>Z.P.H. School, Nandyala</li>
            <li>CGPA: 8.70 / 10 (2019)</li>
          </ul>
        </div>

        {/* Internships */}
        <div className="w-full shadow-lg shadow-black bg-gray-900 p-6 md:p-10 gap-6 text-white flex flex-col">
          <div className="cursor-pointer hover:text-pink-500" onClick={() => window.open("/intern.jpg", "_blank")}>
            <ul className="space-y-2">
              <li className="font-semibold text-base sm:text-lg">1Stop Data Science Internship</li>
              <li>It is a 5 month internship on DATA SCIENCE at 1Stop platform...</li>
              <li>(Feb 2024 - July 2024)</li>
            </ul>
          </div>

          <div className="cursor-pointer hover:text-pink-500 mt-6" onClick={() => window.open("/bist.jpg", "_blank")}>
            <ul className="space-y-2">
              <li className="font-semibold text-base sm:text-lg">BIST TECHNOLOGYES PVT.LMTD [AICTE]</li>
              <li>It is a 4 months internship ON MACHINE LEARNING...</li>
              <li>(Jan 2025 - April 2025)</li>
              <li className="font-semibold text-base sm:text-lg">KnowX Innovations Pvt Ltd</li>
              <li>They specialize in IoT, AI, software and firmware design...</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Skills */}
      <h1 className="text-center text-white text-2xl sm:text-3xl font-serif p-3 bg-gray-900">Skills</h1>
      <div className="bg-gray-900 grid grid-cols-2 sm:grid-cols-3 gap-6 p-10 justify-items-center">
        {skills.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={img.split(".")[0]}
            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-40 lg:h-40 cursor-pointer transition-all duration-500 hover:scale-110 hover:rounded-full shadow-lg shadow-black"
            onClick={() => navigate("/skills")}
          />
        ))}
      </div>
    </div>
  )
}

export default Home
