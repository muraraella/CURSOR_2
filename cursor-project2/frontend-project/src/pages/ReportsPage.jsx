import { useEffect, useState } from "react";
import { fetchMonthlyReport } from "../api/salaryApi";

function ReportsPage() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await fetchMonthlyReport();
      setRows(res.data);
    };
    load();
  }, []);

  return (
    <div className="rounded bg-white p-4 shadow">
      <h2 className="mb-4 text-xl font-bold">Monthly Employee Payroll Report</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="bg-slate-100">
              <th className="border p-2">FirstName</th>
              <th className="border p-2">LastName</th>
              <th className="border p-2">Position</th>
              <th className="border p-2">Department</th>
              <th className="border p-2">Net Salary</th>
              <th className="border p-2">Month</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr key={`${r.firstName}-${idx}`}>
                <td className="border p-2">{r.firstName}</td>
                <td className="border p-2">{r.lastName}</td>
                <td className="border p-2">{r.position}</td>
                <td className="border p-2">{r.department}</td>
                <td className="border p-2">{r.netSalary}</td>
                <td className="border p-2">{r.month}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ReportsPage;
