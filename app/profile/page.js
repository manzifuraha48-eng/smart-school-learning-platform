
"use client";

import { useEffect, useState } from "react";

export default function Profile() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [level, setLevel] = useState("S6");
  const [combination, setCombination] = useState("SOD");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const savedProfile = localStorage.getItem("smartSchoolProfile");

    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setName(profile.name || "");
      setEmail(profile.email || "");
      setLevel(profile.level || "S6");
      setCombination(profile.combination || "SOD");
    }
  }, []);

  function handleSave(event) {
    event.preventDefault();

    const profile = {
      name,
      email,
      level,
      combination,
    };

    localStorage.setItem(
      "smartSchoolProfile",
      JSON.stringify(profile)
    );

    setMessage("Your profile has been saved successfully!");
  }

  return (
    <main className="min-h-screen bg-gray-100">

      <nav className="bg-blue-900 text-white p-5 flex justify-between">
        <h1 className="text-2xl font-bold">Smart School</h1>
        <a href="/dashboard">Dashboard</a>
      </nav>

      <section className="max-w-xl mx-auto p-6">

        <div className="bg-white rounded-xl shadow-lg p-8">

          <h2 className="text-3xl font-bold text-blue-900 text-center">
            Student Profile
          </h2>

          <p className="text-gray-600 text-center mt-2">
            Manage your student information.
          </p>

          <form onSubmit={handleSave} className="mt-8">

            <label className="block font-semibold mb-2">
              Full Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
              className="w-full border p-3 rounded-lg mb-5"
            />

            <label className="block font-semibold mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full border p-3 rounded-lg mb-5"
            />

            <label className="block font-semibold mb-2">
              Student Level
            </label>

            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full border p-3 rounded-lg mb-5"
            >
              <option value="S4">S4</option>
              <option value="S5">S5</option>
              <option value="S6">S6</option>
            </select>

            <label className="block font-semibold mb-2">
              Combination
            </label>

            <input
              type="text"
              value={combination}
              onChange={(e) => setCombination(e.target.value)}
              placeholder="Example: SOD"
              className="w-full border p-3 rounded-lg mb-5"
            />

            <button
              type="submit"
              className="w-full bg-blue-700 text-white p-3 rounded-lg hover:bg-blue-800"
            >
              Save Profile
            </button>

          </form>

          {message && (
            <p className="text-green-700 text-center mt-5">
              {message}
            </p>
          )}

        </div>
      </section>
    </main>
  );
}
