
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">

      {/* Navigation */}
      <nav className="bg-blue-900 text-white p-5">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <h1 className="text-2xl font-bold">
            Smart School
          </h1>

          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="/" className="hover:text-yellow-300">Home</a>
            <a href="#subjects" className="hover:text-yellow-300">Subjects</a>
            <a href="#quizzes" className="hover:text-yellow-300">Quizzes</a>
            <a href="#about" className="hover:text-yellow-300">About</a>
          </div>
        </div>
      </nav>

      {/* Welcome Section */}
      <section className="text-center p-12">
        <h2 className="text-4xl font-bold text-blue-900">
          Welcome to Smart School
        </h2>

        <p className="mt-4 text-gray-700">
          Learn, practise and prepare for your national examinations.
        </p>

       <div className="flex justify-center gap-4 mt-6 flex-wrap">

  <a
    href="/register"
    className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
  >
    Create Account
  </a>

  <a
    href="/login"
    className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800"
  >
    Student Login
  </a>

</div>
      </section>

      {/* Subjects */}
      <section id="subjects" className="p-10">
        <h2 className="text-3xl font-bold text-center mb-8">
          Our Subjects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold">Mathematics</h3>
            <p className="mt-2">Study mathematics topics and exercises.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold">Computer Science</h3>
            <p className="mt-2">Learn programming and computer concepts.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold">Physics</h3>
            <p className="mt-2">Explore physics lessons and practice.</p>
          </div>
        </div>
      </section>

      {/* Quizzes */}
      <section id="quizzes" className="bg-blue-100 p-10 text-center">
        <h2 className="text-3xl font-bold">Practice Quizzes</h2>
        <p className="mt-3">Test your knowledge and improve your skills.</p>
      </section>

      {/* About */}
      <section id="about" className="p-10 text-center">
        <h2 className="text-3xl font-bold">About Smart School</h2>
        <p className="mt-3">
          Smart School helps students learn and prepare for national examinations.
        </p>
      </section>

    </main>
  );
}
