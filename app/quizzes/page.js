
"use client";

import { useState } from "react";

const questions = [
  {
    question: "What is 5 + 5?",
    options: ["8", "10", "15", "20"],
    answer: "10",
  },
  {
    question: "Which language is used to create web page structure?",
    options: ["HTML", "Python", "Java", "C++"],
    answer: "HTML",
  },
  {
    question: "What does CPU stand for?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
      "Control Processing User",
    ],
    answer: "Central Processing Unit",
  },
];

export default function Quizzes() {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    let total = 0;

    questions.forEach((question, index) => {
      if (answers[index] === question.answer) {
        total++;
      }
    });

    setScore(total);
  }

  return (
    <main className="min-h-screen bg-gray-100">

      <nav className="bg-blue-900 text-white p-5 flex justify-between">
        <h1 className="text-2xl font-bold">Smart School</h1>
        <a href="/dashboard">Dashboard</a>
      </nav>

      <section className="max-w-3xl mx-auto p-6">

        <h2 className="text-3xl font-bold text-blue-900 text-center">
          Practice Quiz
        </h2>

        <p className="text-center text-gray-600 mt-3">
          Answer all three questions and submit your quiz.
        </p>

        <form onSubmit={handleSubmit} className="mt-8">

          {questions.map((question, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow mb-6">

              <h3 className="font-bold text-lg mb-4">
                {index + 1}. {question.question}
              </h3>

              {question.options.map((option) => (
                <label key={option} className="block mb-3 cursor-pointer">
                  <input
                    type="radio"
                    name={`question-${index}`}
                    value={option}
                    checked={answers[index] === option}
                    onChange={() => {
                      setAnswers({
                        ...answers,
                        [index]: option,
                      });
                      setScore(null);
                    }}
                    className="mr-2"
                  />
                  {option}
                </label>
              ))}

            </div>
          ))}

          <button
            type="submit"
            className="w-full bg-blue-700 text-white p-3 rounded-lg hover:bg-blue-800"
          >
            Submit Quiz
          </button>

        </form>

        {score !== null && (
          <div className="bg-green-100 p-6 rounded-xl mt-6 text-center">
            <h3 className="text-2xl font-bold text-green-800">
              Your Result
            </h3>

            <p className="text-xl mt-2">
              You scored {score} out of {questions.length}
            </p>

            <p className="mt-2">
              {score >= 2
                ? "Well done! Keep learning."
                : "Keep practising. You can improve!"}
            </p>
          </div>
        )}

      </section>
    </main>
  );
}
