import { useEffect, useState } from "react";
import { fetchDepartments } from "../api/departmentApi";
import { createEmployee, fetchEmployees } from "../api/employeeApi";

const initial = {
  employeeNumber: "",
  firstName: "",
  lastName: "",
  position: "",
  address: "",
  telephone: "",
  gender: "Male",
  hiredDate: "",
  department: "",
};

function EmployeePage() {
  const [form, setForm] = useState(initial);
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [message, setMessage] = useState("");

  const loadData = async () => {
    const deptRes = await fetchDepartments();
    const empRes = await fetchEmployees();
    setDepartments(deptRes.data);
    setEmployees(empRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createEmployee(form);
      setForm(initial);
      setMessage("Employee saved");
      loadData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to save");
    }
  };

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded bg-white p-4 shadow">
        <h2 className="mb-3 text-xl font-bold">Employee Form</h2>
        <form className="grid gap-3" onSubmit={handleSubmit}>
          <input className="rounded border p-2" placeholder="Employee Number" value={form.employeeNumber} onChange={(e) => setForm({ ...form, employeeNumber: e.target.value })} required />
          <input className="rounded border p-2" placeholder="First Name" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} required />
          <input className="rounded border p-2" placeholder="Last Name" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} required />
          <input className="rounded border p-2" placeholder="Position" value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} required />
          <input className="rounded border p-2" placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
          <input className="rounded border p-2" placeholder="Telephone" value={form.telephone} onChange={(e) => setForm({ ...form, telephone: e.target.value })} required />
          <select className="rounded border p-2" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
            <option>Male</option>
            <option>Female</option>
          </select>
          <input className="rounded border p-2" type="date" value={form.hiredDate} onChange={(e) => setForm({ ...form, hiredDate: e.target.value })} required />
          <select className="rounded border p-2" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} required>
            <option value="">Select Department</option>
            {departments.map((d) => (
              <option key={d._id} value={d._id}>{d.departmentCode} - {d.departmentName}</option>
            ))}
          </select>
          <button className="rounded bg-brand-700 px-4 py-2 text-white hover:bg-brand-600" type="submit">Save Employee</button>
        </form>
        {message && <p className="mt-2 text-sm">{message}</p>}
      </div>
      <div className="rounded bg-white p-4 shadow text-sm">
        <h3 className="mb-2 font-semibold">Employee List</h3>
        <div className="space-y-2">
          {employees.map((e) => (
            <div key={e._id} className="rounded border p-2">
              {e.firstName} {e.lastName} - {e.position} ({e.department?.departmentName})
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default EmployeePage;
