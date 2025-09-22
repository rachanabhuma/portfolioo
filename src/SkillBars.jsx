import React, { useEffect, useState } from "react";

const skills = [
  { name: "HTML", level: 100, color: "bg-orange-500" },
  { name: "CSS", level: 100, color: "bg-blue-500" },
  { name: "JavaScript", level: 95, color: "bg-yellow-500" },
  { name: "Python", level: 96, color: "bg-green-600" },
  { name: "React", level: 60, color: "bg-cyan-500" },
  { name: "SQL", level: 95, color: "bg-purple-600" },
];

const SkillBars = () => {
  const [animatedLevels, setAnimatedLevels] = useState(
    skills.map(() => 0) // start from 0 for animation
  );

  useEffect(() => {
    // animate after mount
    setTimeout(() => {
      setAnimatedLevels(skills.map((s) => s.level));
    }, 300);
  }, []);

  return (
    <div className="bg-gray-900 p-30">
    <div className="max-w-lg mx-auto p-6 bg-gray-100 rounded-xl shadow-lg space-y-4 ">
      <h2 className="text-2xl font-bold text-center text-gray-800">My Skills</h2>
      {skills.map((skill, index) => (
        <div key={index} className="space-y-1">
          {/* Label + % */}
          <div className="flex justify-between text-sm font-semibold text-gray-700">
            <span>{skill.name}</span>
            <span>{skill.level}%</span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-300 rounded-full h-6 overflow-hidden">
            <div
              className={`${skill.color} h-6 flex items-center justify-end text-xs text-white font-bold pr-2 transition-all duration-1000 ease-out`}
              style={{ width: `${animatedLevels[index]}%` }}
            >
              {animatedLevels[index]}%
            </div>
          </div>
        </div>
      ))}
    </div>
    </div>
  );
};

export default SkillBars;
