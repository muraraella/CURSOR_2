import { Link, Outlet, useNavigate } from "react-router-dom";
import { logoutUser } from "../api/usersApi";

function Layout() {
  const navigate = useNavigate();

  const onLogout = async () => {
    await logoutUser();
    navigate("/login");
  };

  return (
    <div className="min-h-screen">
      <nav className="bg-brand-700 text-white shadow">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <h1 className="text-lg font-bold">EPMS</h1>
          <div className="flex flex-wrap gap-2">
            <Link className="rounded px-3 py-1 hover:bg-brand-600" to="/employee">Employee</Link>
            <Link className="rounded px-3 py-1 hover:bg-brand-600" to="/department">Department</Link>
            <Link className="rounded px-3 py-1 hover:bg-brand-600" to="/salary">Salary</Link>
            <Link className="rounded px-3 py-1 hover:bg-brand-600" to="/reports">Reports</Link>
            <button className="rounded bg-red-500 px-3 py-1 hover:bg-red-600" onClick={onLogout} type="button">
              Logout
            </button>
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-6xl p-4">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
