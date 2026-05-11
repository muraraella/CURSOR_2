import { useEffect, useState } from "react";
import { createDepartment, fetchDepartments, seedDepartments } from "../api/departmentApi";

const initial = { departmentCode: "", departmentName: "", grossSalary: "", totalDeduction: "" };

function DepartmentPage() {
  const [form, setForm] = useState(initial);
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState("");

  const loadDepartments = async () => {
    const res = await fetchDepartments();
    setDepartments(res.data);
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createDepartment({ ...form, grossSalary: Number(form.grossSalary), totalDeduction: Number(form.totalDeduction) });
      setForm(initial);
      setMessage("Department saved");
      loadDepartments();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to save");
    }
  };

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded bg-white p-4 shadow">
        <h2 className="mb-3 text-xl font-bold">Department Form</h2>
        <form className="space-y-3" onSubmit={handleSubmit}>
          {Object.keys(initial).map((key) => (
            <input
              key={key}
              className="w-full rounded border p-2"
              placeholder={key}
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              required
            />
          ))}
          <button className="rounded bg-brand-700 px-4 py-2 text-white hover:bg-brand-600" type="submit">Save Department</button>
          <button className="ml-2 rounded bg-slate-700 px-4 py-2 text-white hover:bg-slate-600" type="button" onClick={async () => { await seedDepartments(); loadDepartments(); }}>
            Seed Default Departments
          </button>
        </form>
        {message && <p className="mt-2 text-sm">{message}</p>}
      </div>
      <div className="rounded bg-white p-4 shadow">
        <h3 className="mb-2 font-semibold">Department List</h3>
        <div className="space-y-2 text-sm">
          {departments.map((d) => (
            <div key={d._id} className="rounded border p-2">
              {d.departmentCode} - {d.departmentName} | Gross: {d.grossSalary} | Deduction: {d.totalDeduction}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DepartmentPage;
