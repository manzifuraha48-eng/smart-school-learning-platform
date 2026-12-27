
export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gray-100">

      {/* Header */}
     <nav className="bg-blue-900 text-white p-5">
  <div className="flex flex-wrap justify-between items-center gap-4">

    <h1 className="text-2xl font-bold">Smart School</h1>

    <div className="flex flex-wrap gap-5">
      <a href="/">Home</a>
      <a href="/subjects">Subjects</a>
      <a href="/quizzes">Quizzes</a>
      <a href="/progress">Progress</a>
      <a href="/login">Logout</a>
    </div>

  </div>
</nav>

      {/* Welcome */}
      <section className="p-8">
        <h2 className="text-3xl font-bold text-blue-900">
          Student Dashboard
        </h2>

        <p className="mt-2 text-gray-600">
          Welcome to your learning dashboard!
        </p>
      </section>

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
