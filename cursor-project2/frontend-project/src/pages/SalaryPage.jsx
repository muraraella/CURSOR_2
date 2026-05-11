import { useEffect, useState } from "react";
import { createSalary, deleteSalary, fetchEmployeesForSalary, fetchSalaries, updateSalary } from "../api/salaryApi";

const initial = { employee: "", department: "", grossSalary: "", totalDeduction: "", netSalary: "", month: "" };

function SalaryPage() {
  const [form, setForm] = useState(initial);
  const [employees, setEmployees] = useState([]);
  const [rows, setRows] = useState([]);
  const [editingId, setEditingId] = useState("");
  const [message, setMessage] = useState("");

  const loadData = async () => {
    const [empRes, salaryRes] = await Promise.all([fetchEmployeesForSalary(), fetchSalaries()]);
    setEmployees(empRes.data);
    setRows(salaryRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const onSelectEmployee = (employeeId) => {
    const found = employees.find((e) => e._id === employeeId);
    if (!found) return;
    const gross = found.department?.grossSalary || 0;
    const deduction = found.department?.totalDeduction || 0;
    setForm({
      ...form,
      employee: employeeId,
      department: found.department?._id || "",
      grossSalary: gross,
      totalDeduction: deduction,
      netSalary: gross - deduction,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateSalary(editingId, form);
        setEditingId("");
      } else {
        await createSalary(form);
      }
      setForm(initial);
      setMessage("Salary saved");
      loadData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed");
    }
  };

  const onEdit = (row) => {
    setEditingId(row._id);
    setForm({
      employee: row.employee?._id || "",
      department: row.department?._id || "",
      grossSalary: row.grossSalary,
      totalDeduction: row.totalDeduction,
      netSalary: row.netSalary,
      month: row.month,
    });
  };

  return (
    <div className="space-y-4">
      <div className="rounded bg-white p-4 shadow">
        <h2 className="mb-3 text-xl font-bold">Salary Form (Insert/Update/Delete/Retrieve)</h2>
        <form className="grid gap-3 md:grid-cols-2" onSubmit={handleSubmit}>
          <select className="rounded border p-2" value={form.employee} onChange={(e) => onSelectEmployee(e.target.value)} required>
            <option value="">Select Employee</option>
            {employees.map((e) => (
              <option key={e._id} value={e._id}>{e.firstName} {e.lastName} - {e.position}</option>
            ))}
          </select>
          <input className="rounded border p-2 bg-slate-100" value={form.grossSalary} readOnly />
          <input className="rounded border p-2 bg-slate-100" value={form.totalDeduction} readOnly />
          <input className="rounded border p-2 bg-slate-100" value={form.netSalary} readOnly />
          <input className="rounded border p-2" placeholder="Month (e.g. 2026-05)" value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })} required />
          <button className="rounded bg-brand-700 px-4 py-2 text-white hover:bg-brand-600" type="submit">
            {editingId ? "Update Salary" : "Save Salary"}
          </button>
        </form>
        {message && <p className="mt-2 text-sm">{message}</p>}
      </div>
      <div className="rounded bg-white p-4 shadow">
        <h3 className="mb-2 font-semibold">Salary Records</h3>
        <div className="space-y-2 text-sm">
          {rows.map((r) => (
            <div key={r._id} className="flex flex-wrap items-center justify-between gap-2 rounded border p-2">
              <span>
                {r.employee?.firstName} {r.employee?.lastName} | {r.department?.departmentName} | Net: {r.netSalary} | {r.month}
              </span>
              <div className="space-x-2">
                <button className="rounded bg-amber-500 px-3 py-1 text-white" onClick={() => onEdit(r)} type="button">Edit</button>
                <button className="rounded bg-red-600 px-3 py-1 text-white" onClick={async () => { await deleteSalary(r._id); loadData(); }} type="button">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SalaryPage;
