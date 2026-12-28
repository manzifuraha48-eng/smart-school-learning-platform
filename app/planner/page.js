
"use client";

import { useEffect, useState } from "react";

export default function Planner() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const savedTasks = localStorage.getItem("smartSchoolTasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  function addTask(e) {
    e.preventDefault();

    if (!newTask.trim() || !date) return;

    const updatedTasks = [
      ...tasks,
      {
        id: Date.now(),
        title: newTask,
        date: date,
        completed: false,
      },
    ];

    setTasks(updatedTasks);
    localStorage.setItem(
      "smartSchoolTasks",
      JSON.stringify(updatedTasks)
    );

    setNewTask("");
    setDate("");
  }

  function completeTask(id) {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    setTasks(updatedTasks);
    localStorage.setItem(
      "smartSchoolTasks",
      JSON.stringify(updatedTasks)
    );
  }

  function deleteTask(id) {
    const updatedTasks = tasks.filter((task) => task.id !== id);

    setTasks(updatedTasks);
    localStorage.setItem(
      "smartSchoolTasks",
      JSON.stringify(updatedTasks)
    );
  }

  return (
    <main className="min-h-screen bg-gray-100">

      <nav className="bg-blue-900 text-white p-5 flex justify-between">
        <h1 className="text-2xl font-bold">Smart School</h1>
        <a href="/dashboard">Dashboard</a>
      </nav>

      <section className="max-w-3xl mx-auto p-6">

        <h2 className="text-3xl font-bold text-blue-900">
          My Study Planner
        </h2>

        <p className="text-gray-600 mt-2">
          Organize your study activities and prepare for examinations.
        </p>

        <div className="bg-white p-6 rounded-xl shadow mt-8">

          <h3 className="text-xl font-bold mb-4">
            Add a Study Task
          </h3>

          <form onSubmit={addTask}>

            <input
              type="text"
              placeholder="Example: Study Mathematics"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              className="w-full border p-3 rounded-lg mb-4"
              required
            />

            <label className="block mb-2 font-semibold">
              Study Date
            </label>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border p-3 rounded-lg mb-4"
              required
            />

            <button
              type="submit"
              className="w-full bg-blue-700 text-white p-3 rounded-lg"
            >
              Add Study Task
            </button>

          </form>
        </div>

        <div className="bg-white p-6 rounded-xl shadow mt-8">

          <h3 className="text-xl font-bold mb-4">
            My Study Tasks
          </h3>

          {tasks.length === 0 ? (
            <p className="text-gray-600">
              No study tasks yet. Add your first task.
            </p>
          ) : (
            <div className="space-y-4">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="border p-4 rounded-lg flex flex-wrap justify-between gap-3"
                >
                  <div>
                    <p className={`font-semibold ${
                      task.completed ? "line-through text-gray-400" : ""
                    }`}>
                      {task.title}
                    </p>

                    <p className="text-sm text-gray-500">
                      Date: {task.date}
                    </p>

                    <p className="text-sm text-green-700">
                      {task.completed ? "Completed" : "Pending"}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => completeTask(task.id)}
                      className="bg-green-700 text-white px-3 py-2 rounded"
                    >
                      {task.completed ? "Undo" : "Complete"}
                    </button>

                    <button
                      onClick={() => deleteTask(task.id)}
                      className="bg-red-600 text-white px-3 py-2 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

      </section>
    </main>
  );
}
