import { useEffect, useState } from "react";
import api from "../api";

function SparePartPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", category: "", quantity: 0, unitPrice: 0 });

  const load = async () => {
    const { data } = await api.get("/spare-parts");
    setItems(data);
  };

  useEffect(() => {
    api.get("/spare-parts").then(({ data }) => setItems(data));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/spare-parts", form);
    setForm({ name: "", category: "", quantity: 0, unitPrice: 0 });
    load();
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Spare Parts</h2>
      <form onSubmit={submit} className="grid gap-3 rounded bg-white p-4 shadow md:grid-cols-2">
        <input className="rounded border p-2" placeholder="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="rounded border p-2" placeholder="Category" required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input className="rounded border p-2" type="number" min="0" placeholder="Quantity" required value={form.quantity} onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })} />
        <input className="rounded border p-2" type="number" min="0" step="0.01" placeholder="Unit Price" required value={form.unitPrice} onChange={(e) => setForm({ ...form, unitPrice: Number(e.target.value) })} />
        <button className="rounded bg-blue-700 px-4 py-2 text-white md:col-span-2">Save Spare Part</button>
      </form>

      <div className="overflow-x-auto rounded bg-white shadow">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-200">
            <tr>
              <th className="p-2">Name</th>
              <th className="p-2">Category</th>
              <th className="p-2">Quantity</th>
              <th className="p-2">Unit Price</th>
              <th className="p-2">Total Price</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id} className="border-t">
                <td className="p-2">{item.name}</td>
                <td className="p-2">{item.category}</td>
                <td className="p-2">{item.quantity}</td>
                <td className="p-2">{item.unitPrice}</td>
                <td className="p-2">{item.totalPrice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SparePartPage;
