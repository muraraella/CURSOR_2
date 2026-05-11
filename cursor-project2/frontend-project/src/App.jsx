import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import { getCurrentUser } from "./api/usersApi";
import LoginPage from "./pages/LoginPage";
import DepartmentPage from "./pages/DepartmentPage";
import EmployeePage from "./pages/EmployeePage";
import SalaryPage from "./pages/SalaryPage";
import ReportsPage from "./pages/ReportsPage";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const check = async () => {
      try {
        const data = await getCurrentUser();
        setIsAuthenticated(Boolean(data?.user));
      } catch {
        setIsAuthenticated(false);
      }
    };
    check();
  }, []);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage onLogin={setIsAuthenticated} />} />
      <Route
        path="/"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="employee" element={<EmployeePage />} />
        <Route path="department" element={<DepartmentPage />} />
        <Route path="salary" element={<SalaryPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route index element={<Navigate to="/employee" replace />} />
      </Route>
      <Route path="*" element={<Navigate to={isAuthenticated ? "/employee" : "/login"} replace />} />
    </Routes>
  );
}

export default App;
