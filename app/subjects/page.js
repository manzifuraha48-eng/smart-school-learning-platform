
"use client";

import { useState } from "react";

export default function SubjectsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const subjects = [
    {
      name: "Mathematics",
      description: "Learn mathematical concepts and solve problems.",
      topics: ["Algebra", "Geometry", "Statistics"],
    },
    {
      name: "Computer Science",
      description: "Learn programming and computer systems.",
      topics: ["Programming", "Databases", "Networking"],
    },
    {
      name: "Physics",
      description: "Understand forces, energy, and the physical world.",
      topics: ["Mechanics", "Electricity", "Waves"],
    },
  ];

  const filteredSubjects = subjects.filter((subject) =>
    `${subject.name} ${subject.description} ${subject.topics.join(" ")}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-blue-900 mb-6">
        Our Subjects
      </h1>

      <input
        type="text"
        placeholder="Search subjects or topics..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        className="w-full max-w-xl p-3 border rounded-lg mb-8"
      />

      {filteredSubjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredSubjects.map((subject) => (
            <div
              key={subject.name}
              className="bg-white p-6 rounded-lg shadow"
            >
              <h2 className="text-xl font-bold text-blue-800 mb-3">
                {subject.name}
              </h2>

              <p className="text-gray-700 mb-4">
                {subject.description}
              </p>

              <h3 className="font-semibold mb-2">Topics:</h3>

              <ul className="list-disc pl-5 text-gray-700">
                {subject.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-red-600">
          No subjects or topics found. Try another search.
        </p>
      )}
    </main>
  );
}
