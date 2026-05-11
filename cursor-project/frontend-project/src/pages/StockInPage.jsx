import { useEffect, useState } from "react";
import api from "../api";

function StockInPage() {
  const [parts, setParts] = useState([]);
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ sparePartId: "", stockInQuantity: 1, stockInDate: "" });

  const load = async () => {
    const [partsRes, recordsRes] = await Promise.all([api.get("/spare-parts"), api.get("/stock-in")]);
    setParts(partsRes.data);
    setRecords(recordsRes.data);
  };

  useEffect(() => {
    Promise.all([api.get("/spare-parts"), api.get("/stock-in")]).then(([partsRes, recordsRes]) => {
      setParts(partsRes.data);
      setRecords(recordsRes.data);
    });
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/stock-in", form);
    setForm({ sparePartId: "", stockInQuantity: 1, stockInDate: "" });
    load();
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Stock In</h2>
      <form onSubmit={submit} className="grid gap-3 rounded bg-white p-4 shadow md:grid-cols-2">
        <select className="rounded border p-2" required value={form.sparePartId} onChange={(e) => setForm({ ...form, sparePartId: e.target.value })}>
          <option value="">Select Spare Part</option>
          {parts.map((part) => (
            <option key={part._id} value={part._id}>
              {part.name} ({part.category})
            </option>
          ))}
        </select>
        <input className="rounded border p-2" type="number" min="1" required value={form.stockInQuantity} onChange={(e) => setForm({ ...form, stockInQuantity: Number(e.target.value) })} placeholder="StockIn Quantity" />
        <input className="rounded border p-2 md:col-span-2" type="date" required value={form.stockInDate} onChange={(e) => setForm({ ...form, stockInDate: e.target.value })} />
        <button className="rounded bg-blue-700 px-4 py-2 text-white md:col-span-2">Save Stock In</button>
      </form>

      <div className="overflow-x-auto rounded bg-white shadow">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-200">
            <tr>
              <th className="p-2">Spare Part</th>
              <th className="p-2">Quantity</th>
              <th className="p-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {records.map((row) => (
              <tr key={row._id} className="border-t">
                <td className="p-2">{row.sparePartId?.name}</td>
                <td className="p-2">{row.stockInQuantity}</td>
                <td className="p-2">{new Date(row.stockInDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StockInPage;
