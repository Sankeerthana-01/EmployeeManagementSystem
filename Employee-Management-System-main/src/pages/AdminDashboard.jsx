import { Link, Outlet } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="flex">
      {/* Sidebar */}
      <aside className="w-64 h-screen bg-gray-100 p-4">
        <h2 className="text-xl font-bold mb-6">EMS</h2>
        <nav className="flex flex-col space-y-2">
          {/* 👇 relative links */}
          <Link to="">Dashboard</Link>
          <Link to="employees">Employees</Link>
          <Link to="attendance">Attendance</Link>
          <Link to="leave">Leave</Link>
          <Link to="payroll">Payroll</Link>
          <Link to="departments">Departments</Link>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        <Outlet /> {/* ✅ nested pages render here */}
      </main>
    </div>
  );
};

export default AdminDashboard;
