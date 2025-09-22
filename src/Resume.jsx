import React from "react";
import { Phone, Mail, MapPin, Linkedin, Award, Briefcase, BookOpen, Code2, User } from "lucide-react";

const resumeData = {
  name: "BHUMA RACHANA",
  contact: {
    phone: "+91 7207273467",
    email: "bhumarachana26@gmail.com",
    linkedin: "https://www.linkedin.com/in/rachana-yadav-5191a3291",
    location: "Nandyal(D), Thudhicherla-518508",
  },
  careerObjective:
    "I'm looking for a job where I can improve my programming, communication, and teamwork skills. I want to contribute my knowledge and continue learning while being an active team member for the organization's success.",
  education: [
    { degree: "B.Tech - Computer Science & Engineering", college: "Gouthami Institution Of Technology & Management For Women", years: "2021 - 2025", cgpa: "8.20 / 10" },
    { degree: "Higher Secondary Education", college: "Sri Chaitanya Junior College, Kurnool", years: "2019 - 2021", percentage: "87%" },
    { degree: "Secondary School Certificate (SSC)", college: "Z.P.H. School, Nandyala", year: "2019", cgpa: "8.70 / 10" },
  ],
  skills: ["Python","Java","HTML","CSS","JavaScript","Machine Learning","Problem Solving","Analytical Skills","Time Management","Teamwork","Communication","Leadership"],
  projects: [
    { title: "Hate Speech Detection using Data Science", tech: "Python, Pandas, Scikit-learn, NLP", description: "Automatically identifies and classifies hate speech in text/audio communication, detecting the most probable comments containing hate speech." },
    { title: "Wishlist Product Price Comparison", tech: "HTML, CSS, React, JavaScript, Python", description: "Developed a tool to compare prices of wishlist products across multiple e-commerce platforms, helping users find the best deals efficiently." },
  ],
  internships: [
    { company: "BIST Technologies Pvt. Ltd [AICTE]", role: "Machine Learning Intern", duration: "Jan 2025 - Apr 2025" },
    { company: "1Stop", role: "Data Science Intern", duration: "Feb 2024 - Jul 2024" },
  ],
  certificates: ["Python Data Science","Digital Image Processing (Swayam)","Advance Computer Architecture (Swayam)","Cloud Computing (Swayam)"],
  hobbies: ["Chess", "Puzzle Solving", "Drawing"],
};

const Section = ({ icon: Icon, title, children }) => (
  <section className="mt-8">
    <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-semibold mb-4">
      <Icon className="text-pink-500" size={20} /> {title}
    </h2>
    <div>{children}</div>
  </section>
);

const Resume = () => {
  return (
    <div className="bg-black min-h-screen py-12 sm:py-16 px-4 sm:px-6 md:px-10 text-white">
      <div className="max-w-5xl mx-auto bg-black/50 shadow-sm shadow-white rounded-2xl p-6 sm:p-10">
        {/* Header */}
        <div className="text-center border-b pb-6 sm:pb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-wide">{resumeData.name}</h1>
          <p className="mt-2 text-sm sm:text-base">{resumeData.contact.location}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-6 mt-4 text-sm sm:text-base">
            <p className="flex items-center gap-1"><Phone size={16} /> {resumeData.contact.phone}</p>
            <p className="flex items-center gap-1"><Mail size={16} /> {resumeData.contact.email}</p>
            <a href={resumeData.contact.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-blue-500 hover:underline">
              <Linkedin size={16} /> LinkedIn
            </a>
          </div>
        </div>

        {/* Career Objective */}
        <Section icon={User} title="Career Objective">
          <p className="leading-relaxed text-sm sm:text-base">{resumeData.careerObjective}</p>
        </Section>

        {/* Education */}
        <Section icon={BookOpen} title="Education">
          <ul className="space-y-3">
            {resumeData.education.map((edu, idx) => (
              <li key={idx} className="p-4 sm:p-5 rounded-lg shadow-sm">
                <strong>{edu.degree}</strong> - {edu.college} <span className="text-sm">({edu.years || edu.year})</span>
                {edu.cgpa && <p>CGPA: {edu.cgpa}</p>}
                {edu.percentage && <p>Percentage: {edu.percentage}</p>}
              </li>
            ))}
          </ul>
        </Section>

        {/* Skills */}
        <Section icon={Code2} title="Technical & Soft Skills">
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {resumeData.skills.map((skill, idx) => (
              <span key={idx} className="text-pink-700 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-xs sm:text-sm shadow-sm">{skill}</span>
            ))}
          </div>
        </Section>

        {/* Projects */}
        <Section icon={Briefcase} title="Projects">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {resumeData.projects.map((proj, idx) => (
              <div key={idx} className="p-4 sm:p-5 rounded-lg shadow hover:shadow-md transition">
                <h3 className="font-bold text-lg sm:text-xl">{proj.title}</h3>
                <p className="text-sm sm:text-base mb-1">Tech: {proj.tech}</p>
                <p className="text-sm sm:text-base">{proj.description}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Internships */}
        <Section icon={Briefcase} title="Internships">
          <ul className="space-y-2">
            {resumeData.internships.map((intern, idx) => (
              <li key={idx} className="p-3 sm:p-4 rounded-lg shadow-sm text-sm sm:text-base">
                <strong>{intern.company}</strong> - {intern.role} <span className="text-sm">({intern.duration})</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Certificates */}
        <Section icon={Award} title="Certificates">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {resumeData.certificates.map((cert, idx) => (
              <li key={idx} className="p-3 sm:p-4 rounded-lg shadow-sm hover:shadow-md transition text-sm sm:text-base">
                {cert}
              </li>
            ))}
          </ul>
        </Section>

        {/* Hobbies */}
        <Section icon={User} title="Hobbies / Interests">
          <p className="text-sm sm:text-base">{resumeData.hobbies.join(", ")}</p>
        </Section>
      </div>
    </div>
  );
};

export default Resume;
