
"use client";

import { useEffect, useState } from "react";

export default function TimetablePage() {
  const [exams, setExams] = useState([]);
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [room, setRoom] = useState("");

  useEffect(() => {
    const savedExams = localStorage.getItem("smartSchoolExams");

    if (savedExams) {
      setExams(JSON.parse(savedExams));
    }
  }, []);

  function addExam(e) {
    e.preventDefault();

    if (!subject || !date || !time || !room) {
      alert("Please fill in all fields.");
      return;
    }

    const newExam = {
      id: Date.now(),
      subject,
      date,
      time,
      room,
    };

    const updatedExams = [...exams, newExam].sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );

    setExams(updatedExams);
    localStorage.setItem(
      "smartSchoolExams",
      JSON.stringify(updatedExams)
    );

    setSubject("");
    setDate("");
    setTime("");
    setRoom("");
  }

  function deleteExam(id) {
    const updatedExams = exams.filter((exam) => exam.id !== id);

    setExams(updatedExams);
    localStorage.setItem(
      "smartSchoolExams",
      JSON.stringify(updatedExams)
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-800">
          Examination Timetable
        </h1>

        <p className="mb-6 text-gray-600">
          Add and manage your examination schedule.
        </p>

        <form
          onSubmit={addExam}
          className="mb-8 space-y-4 rounded-lg bg-white p-6 shadow"
        >
          <h2 className="text-xl font-semibold text-gray-800">
            Add an Examination
          </h2>

          <input
            type="text"
            placeholder="Subject name"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded border p-3 text-gray-800"
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded border p-3 text-gray-800"
          />

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full rounded border p-3 text-gray-800"
          />

          <input
            type="text"
            placeholder="Examination room"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            className="w-full rounded border p-3 text-gray-800"
          />

          <button
            type="submit"
            className="rounded bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Add Examination
          </button>
        </form>

        <section className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold text-gray-800">
            My Examinations
          </h2>

          {exams.length === 0 ? (
            <p className="text-gray-500">
              No examinations added yet.
            </p>
          ) : (
            <div className="space-y-4">
              {exams.map((exam) => (
                <div
                  key={exam.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded border p-4"
                >
                  <div>
                    <h3 className="font-bold text-gray-800">
                      {exam.subject}
                    </h3>

                    <p className="text-gray-600">
                      Date: {exam.date}
                    </p>

                    <p className="text-gray-600">
                      Time: {exam.time}
                    </p>

                    <p className="text-gray-600">
                      Room: {exam.room}
                    </p>
                  </div>

                  <button
                    onClick={() => deleteExam(exam.id)}
                    className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <a
          href="/dashboard"
          className="mt-6 inline-block text-blue-600 hover:underline"
        >
          Back to Dashboard
        </a>
      </div>
    </main>
  );
}
