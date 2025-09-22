import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4 sm:px-6 md:px-12 py-12">
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl w-full">
        
        {/* Left Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">About Me</h2>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            Hi, I’m <span className="font-semibold">Rachana Bhuma</span>, a 
            passionate <span className="text-indigo-500 font-medium">Frontend Developer</span> 
            who enjoys building interactive and user-friendly web applications.  
            I specialize in React, Tailwind CSS, and modern JavaScript frameworks.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4 text-sm sm:text-base">
            I believe in writing clean, maintainable code and love turning 
            creative ideas into real-world solutions that impact users.
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 mt-6">My Journey</h2>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            I began my coding journey with HTML, CSS, and JavaScript, 
            and gradually explored advanced frameworks like React.        
            Along the way, I also gained experience in Python and SQL, 
            which gave me a strong understanding of both frontend 
            and backend development.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4 text-sm sm:text-base">
            My goal is to keep learning and contributing to projects 
            that combine creativity and technology, while constantly 
            improving my problem-solving and design skills.
          </p>
        </div>

        {/* Right Card */}
        <div className="rounded-2xl shadow-lg p-6 sm:p-8 bg-white">
          <div className="bg-blue-950 py-8 sm:py-10 px-4 sm:px-8 md:px-12 cursor-pointer" onClick={() => window.open("/cc.jpg", "_blank")}>
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 text-white">Completed Courses</h2>

            <div className="space-y-6 sm:space-y-8">
              {/* Certificate Cards */}
              <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform cursor-pointer">
                <h3 className="text-lg sm:text-xl font-semibold mb-1">Cloud Computing</h3>
                <p className="text-gray-600 text-sm sm:text-base">Completed on SWAYAM</p>
              </div>

              <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform cursor-pointer" onClick={() => window.open("/adv.jpg", "_blank")}>
                <h3 className="text-lg sm:text-xl font-semibold mb-1">Advanced Computer Architecture</h3>
                <p className="text-gray-600 text-sm sm:text-base">Completed on SWAYAM</p>
              </div>

              <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform cursor-pointer" onClick={() => window.open("/digi.jpg", "_blank")}>
                <h3 className="text-lg sm:text-xl font-semibold mb-1">Digital Image Processing</h3>
                <p className="text-gray-600 text-sm sm:text-base">Completed on SWAYAM</p>
              </div>

              <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform cursor-pointer" onClick={() => window.open("/py.jpg", "_blank")}>
                <h3 className="text-lg sm:text-xl font-semibold mb-1">Python Programming</h3>
                <p className="text-gray-600 text-sm sm:text-base"></p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
