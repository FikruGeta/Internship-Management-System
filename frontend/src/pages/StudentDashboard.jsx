function StudentDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-blue-600">
        Student Dashboard
      </h1>

      <p className="mt-3 text-gray-600">
        Welcome to your Internship Management Dashboard.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="font-bold">Applications</h2>
          <p>Manage your internship applications.</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="font-bold">Placement</h2>
          <p>View your internship placement.</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="font-bold">Reports</h2>
          <p>Submit your internship reports.</p>
        </div>

      </div>
    </div>
  );
}

export default StudentDashboard;