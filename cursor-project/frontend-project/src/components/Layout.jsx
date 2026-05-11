import { NavLink, Outlet, useNavigate } from "react-router-dom";
import api from "../api";

const itemClasses = ({ isActive }) =>
  `px-3 py-2 rounded-md text-sm font-medium ${
    isActive ? "bg-blue-700 text-white" : "text-slate-700 hover:bg-slate-200"
  }`;

function Layout() {
  const navigate = useNavigate();

  const logout = async () => {
    await api.post("/auth/logout");
    navigate("/login");
  };

  return (
    <div className="min-h-screen">
      <nav className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
          <h1 className="text-lg font-bold text-blue-800">SmartPark SIMS</h1>
          <div className="flex flex-wrap gap-2">
            <NavLink to="/spare-part" className={itemClasses}>
              SparePart
            </NavLink>
            <NavLink to="/stock-in" className={itemClasses}>
              StockIn
            </NavLink>
            <NavLink to="/stock-out" className={itemClasses}>
              StockOut
            </NavLink>
            <NavLink to="/reports" className={itemClasses}>
              Reports
            </NavLink>
            <button
              type="button"
              onClick={logout}
              className="rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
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
