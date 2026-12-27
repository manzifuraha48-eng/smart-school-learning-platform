
"use client";

import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    setMessage("Login form submitted successfully!");
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold text-blue-900 text-center">
          Student Login
        </h1>

        <p className="text-gray-600 text-center mt-2">
          Welcome back to Smart School
        </p>

        <form onSubmit={handleLogin} className="mt-6">

          <label className="block mb-2 font-semibold">
            Email Address
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full border p-3 rounded-lg mb-4"
          />

          <label className="block mb-2 font-semibold">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full border p-3 rounded-lg mb-4"
          />

          <button
            type="submit"
            className="w-full bg-blue-700 text-white p-3 rounded-lg hover:bg-blue-800"
          >
            Login
          </button>

        </form>

        {message && (
          <p className="text-center mt-4 text-blue-700">
            {message}
          </p>
        )}

        <p className="text-center mt-5 text-gray-600">
          Don't have an account?{" "}
          <a href="/register" className="text-blue-700 font-bold">
            Register
          </a>
        </p>

        <a href="/" className="block text-center mt-4 text-blue-700">
          Back to Home
        </a>

      </div>
    </main>
  );
}
