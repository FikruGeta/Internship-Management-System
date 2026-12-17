function SupervisorDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-blue-600">
        Supervisor Dashboard
      </h1>

      <p className="mt-3 text-gray-600">
        Welcome to the Internship Supervisor Dashboard.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="font-bold">Assigned Students</h2>
          <p>View and manage assigned students.</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="font-bold">Progress Monitoring</h2>
          <p>Monitor student internship progress.</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="font-bold">Evaluations</h2>
          <p>Evaluate student internship performance.</p>
        </div>

      </div>
    </div>
  );
}

export default SupervisorDashboard;