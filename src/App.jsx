import React from 'react';

export default function App() {
  // 1. Student Data for the Navigation Bar
  const student = {
    name: "Ekansh Bhalla",
    regNo: "2500030992",
    dept: "CSE"
  };

  // 2. Attendance Data for the Content Section (5 Subjects)
  const attendanceData = [
    { subject: "Front-end Frameworks", percentage: 85 },
    { subject: "DSA", percentage: 72 },
    { subject: "Digital Design & Computer Architecture", percentage: 55 },
    { subject: "Communication Skill For Engineers", percentage: 92 },
    { subject: "Mathematics for AI", percentage: 64 }
  ];

  // 3. Helper function for Color Coding Logic
  const getCardStyle = (percent) => {
    if (percent >= 75) return "bg-green-100 border-green-500 text-green-900"; // Green for > 75%
    if (percent >= 60) return "bg-yellow-100 border-yellow-500 text-yellow-900"; // Yellow for 60-75%
    return "bg-red-100 border-red-500 text-red-900"; // Red for < 60%
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* REQUIREMENT 1: Navigation Bar with Student Details */}
      <nav className="bg-blue-700 text-white p-4 shadow-lg">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide">Attendance Portal</h1>
          
          <div className="flex flex-wrap gap-6 mt-2 md:mt-0 text-sm md:text-base">
            <div className="flex flex-col items-center md:items-start">
              <span className="opacity-75 text-xs uppercase">Student Name</span>
              <span className="font-semibold">{student.name}</span>
            </div>
            <div className="flex flex-col items-center md:items-start">
              <span className="opacity-75 text-xs uppercase">Register No</span>
              <span className="font-semibold">{student.regNo}</span>
            </div>
            <div className="flex flex-col items-center md:items-start">
              <span className="opacity-75 text-xs uppercase">Department</span>
              <span className="font-semibold">{student.dept}</span>
            </div>
          </div>
        </div>
      </nav>

      {/* REQUIREMENT 2: Content Section with Attendance Cards */}
      <div className="container mx-auto p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-2">
          Subject Attendance Overview
        </h2>

        {/* Using Grid for responsive layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {attendanceData.map((item, index) => (
            <div 
              key={index} 
              // Applying conditional Tailwind classes based on percentage
              className={`p-6 rounded-xl shadow-md border-l-8 transition hover:scale-105 duration-300 ${getCardStyle(item.percentage)}`}
            >
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold">{item.subject}</h3>
                <span className="text-2xl font-extrabold">{item.percentage}%</span>
              </div>
              
              <p className="mt-2 text-sm opacity-80">
                Status: {item.percentage >= 75 ? 'Excellent' : item.percentage >= 60 ? 'Average' : 'Critical'}
              </p>

              {/* Visual Progress Bar */}
              <div className="w-full bg-white bg-opacity-50 rounded-full h-2.5 mt-4">
                <div 
                  className={`h-2.5 rounded-full ${
                    item.percentage >= 75 ? 'bg-green-600' : 
                    item.percentage >= 60 ? 'bg-yellow-600' : 
                    'bg-red-600'
                  }`} 
                  style={{ width: `${item.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}