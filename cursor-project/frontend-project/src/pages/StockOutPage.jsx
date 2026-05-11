import { useEffect, useState } from "react";
import api from "../api";

const emptyForm = { sparePartId: "", stockOutQuantity: 1, stockOutUnitPrice: 0, stockOutDate: "" };

function StockOutPage() {
  const [parts, setParts] = useState([]);
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState("");

  const load = async () => {
    const [partsRes, rowsRes] = await Promise.all([api.get("/spare-parts"), api.get("/stock-out")]);
    setParts(partsRes.data);
    setRows(rowsRes.data);
  };

  useEffect(() => {
    Promise.all([api.get("/spare-parts"), api.get("/stock-out")]).then(([partsRes, rowsRes]) => {
      setParts(partsRes.data);
      setRows(rowsRes.data);
    });
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/stock-out/${editingId}`, form);
    } else {
      await api.post("/stock-out", form);
    }
    setEditingId("");
    setForm(emptyForm);
    load();
  };

  const remove = async (id) => {
    await api.delete(`/stock-out/${id}`);
    load();
  };

  const beginEdit = (row) => {
    setEditingId(row._id);
    setForm({
      sparePartId: row.sparePartId?._id || "",
      stockOutQuantity: row.stockOutQuantity,
      stockOutUnitPrice: row.stockOutUnitPrice,
      stockOutDate: row.stockOutDate?.slice(0, 10),
    });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Stock Out (Insert, Update, Delete, Retrieve)</h2>
      <form onSubmit={submit} className="grid gap-3 rounded bg-white p-4 shadow md:grid-cols-2">
        <select className="rounded border p-2" required value={form.sparePartId} onChange={(e) => setForm({ ...form, sparePartId: e.target.value })} disabled={Boolean(editingId)}>
          <option value="">Select Spare Part</option>
          {parts.map((part) => (
            <option key={part._id} value={part._id}>
              {part.name} ({part.quantity} in stock)
            </option>
          ))}
        </select>
        <input className="rounded border p-2" type="number" min="1" required value={form.stockOutQuantity} onChange={(e) => setForm({ ...form, stockOutQuantity: Number(e.target.value) })} placeholder="StockOut Quantity" />
        <input className="rounded border p-2" type="number" min="0" step="0.01" required value={form.stockOutUnitPrice} onChange={(e) => setForm({ ...form, stockOutUnitPrice: Number(e.target.value) })} placeholder="StockOut Unit Price" />
        <input className="rounded border p-2" type="date" required value={form.stockOutDate} onChange={(e) => setForm({ ...form, stockOutDate: e.target.value })} />
        <button className="rounded bg-blue-700 px-4 py-2 text-white md:col-span-2">
          {editingId ? "Update Stock Out" : "Save Stock Out"}
        </button>
      </form>

      <div className="overflow-x-auto rounded bg-white shadow">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-200">
            <tr>
              <th className="p-2">Spare Part</th>
              <th className="p-2">Quantity</th>
              <th className="p-2">Unit Price</th>
              <th className="p-2">Total Price</th>
              <th className="p-2">Date</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row._id} className="border-t">
                <td className="p-2">{row.sparePartId?.name}</td>
                <td className="p-2">{row.stockOutQuantity}</td>
                <td className="p-2">{row.stockOutUnitPrice}</td>
                <td className="p-2">{row.stockOutTotalPrice}</td>
                <td className="p-2">{new Date(row.stockOutDate).toLocaleDateString()}</td>
                <td className="flex gap-2 p-2">
                  <button type="button" className="rounded bg-amber-500 px-2 py-1 text-white" onClick={() => beginEdit(row)}>
                    Edit
                  </button>
                  <button type="button" className="rounded bg-red-600 px-2 py-1 text-white" onClick={() => remove(row._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StockOutPage;
