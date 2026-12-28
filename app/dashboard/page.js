"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
    const [studentName, setStudentName] = useState("");
const [dashboardStats, setDashboardStats] = useState({
  totalTasks: 0,
  completedTasks: 0,
  upcomingExams: 0,
  unreadNotifications: 0,
});
useEffect(() => {
  const savedProfile = localStorage.getItem("smartSchoolProfile");

  if (savedProfile) {
    const profile = JSON.parse(savedProfile);
    setStudentName(profile.name || "");
  }
}, []);
useEffect(() => {
  const tasks = JSON.parse(
    localStorage.getItem("smartSchoolTasks") || "[]"
  );

  const exams = JSON.parse(
    localStorage.getItem("smartSchoolExams") || "[]"
  );

  const notifications = JSON.parse(
    localStorage.getItem("smartSchoolNotifications") || "[]"
  );

  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  setDashboardStats({
    totalTasks: tasks.length,
    completedTasks: tasks.filter((task) => task.completed).length,
    upcomingExams: exams.filter((exam) => exam.date >= todayString).length,
    unreadNotifications: notifications.filter(
      (notification) => !notification.read
    ).length,
  });
}, []);
  return (
    <main className="min-h-screen bg-gray-100">

      {/* Header */}
    
<nav className="bg-blue-900 text-white p-5">
  <div className="flex flex-wrap justify-between items-center gap-4">

    <h1 className="text-2xl font-bold">
      Smart School
    </h1>

    <div className="flex flex-wrap gap-5">
      <a href="/">Home</a>
      <a href="/subjects">Subjects</a>
      <a href="/quizzes">Quizzes</a>
      <a href="/progress">Progress</a>
      <a href="/profile">My Profile</a>
      <a href="/login">Logout</a>
    </div>
    <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

  <div className="rounded-lg bg-white p-5 shadow">
    <h2 className="text-gray-600">Study Tasks</h2>
    <p className="mt-2 text-3xl font-bold text-blue-600">
      {dashboardStats.totalTasks}
    </p>
  </div>

  <div className="rounded-lg bg-white p-5 shadow">
    <h2 className="text-gray-600">Completed Tasks</h2>
    <p className="mt-2 text-3xl font-bold text-green-600">
      {dashboardStats.completedTasks}
    </p>
  </div>

  <div className="rounded-lg bg-white p-5 shadow">
    <h2 className="text-gray-600">Upcoming Exams</h2>
    <p className="mt-2 text-3xl font-bold text-purple-600">
      {dashboardStats.upcomingExams}
    </p>
  </div>

  <div className="rounded-lg bg-white p-5 shadow">
    <h2 className="text-gray-600">Unread Notifications</h2>
    <p className="mt-2 text-3xl font-bold text-red-600">
      {dashboardStats.unreadNotifications}
    </p>
  </div>

</div>

  </div>
</nav>


      {/* Welcome */}
      <h2 className="text-3xl font-bold text-blue-900">
  Welcome, {studentName || "Student"}!
</h2>
      {/* Dashboard Cards */}
      <section className="px-8 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-bold text-blue-900">
            My Subjects
          </h3>
          <p className="mt-3 text-gray-600">
            Access your learning subjects and study materials.
          </p>
          <a href="/subjects" className="inline-block mt-4 bg-blue-700 text-white px-4 py-2 rounded-lg">
            View Subjects
          </a>
        </div>


        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-bold text-blue-900">
            Practice Quizzes
          </h3>
          <p className="mt-3 text-gray-600">
            Test your knowledge with examination questions.
          </p>
          <a href="/quizzes" className="inline-block mt-4 bg-blue-700 text-white px-4 py-2 rounded-lg">
            Start Quiz
          </a>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
  <h3 className="text-xl font-bold text-blue-900">
    Study Planner
  </h3>

  <p className="mt-3 text-gray-600">
    Organize your study tasks and examination preparation.
  </p>

  <a
    href="/planner"
    className="inline-block mt-4 bg-blue-700 text-white px-4 py-2 rounded-lg"
  >
    Open Planner
  </a>
</div>

<div className="rounded-lg bg-white p-6 shadow">
  <h2 className="mb-2 text-xl font-bold">
    Examination Timetable
  </h2>

  <p className="mb-4 text-gray-600">
    View and manage your examination dates.
  </p>

  <a
    href="/timetable"
    className="rounded bg-blue-600 px-4 py-2 text-white"
  >
    Open Timetable
  </a>
</div>


      
<div className="rounded-lg bg-white p-6 shadow">
  <h2 className="mb-2 text-xl font-bold">
    Notifications
  </h2>

  <p className="mb-4 text-gray-600">
    View your school reminders and announcements.
  </p>

  <a
    href="/notifications"
    className="rounded bg-blue-600 px-4 py-2 text-white"
  >
    Open Notifications
  </a>
</div>


        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-bold text-blue-900">
            Learning Progress
          </h3>
          <p className="mt-3 text-gray-600">
            Monitor your learning activities and performance.
          </p>
          <a href="/progress" className="inline-block mt-4 bg-blue-700 text-white px-4 py-2 rounded-lg">
            View Progress
          </a>
        </div>


      </section>

      {/* Information */}
      <section className="mx-8 mb-8 bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-bold text-blue-900">
          Keep Learning!
        </h3>
        <p className="mt-2 text-gray-600">
          Practise regularly and prepare yourself for national examinations.
        </p>
      </section>

    </main>
  );
}
