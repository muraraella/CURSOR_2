import { useEffect, useState } from "react";
import api from "../api";

function ReportsPage() {
  const [dailyStatus, setDailyStatus] = useState([]);
  const [dailyStockOut, setDailyStockOut] = useState([]);

  useEffect(() => {
    Promise.all([
      api.get("/reports/daily-stock-status"),
      api.get("/reports/daily-stockout"),
    ]).then(([statusRes, outRes]) => {
      setDailyStatus(statusRes.data);
      setDailyStockOut(outRes.data);
    });
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Reports</h2>
      <section>
        <h3 className="mb-2 font-semibold text-blue-800">Daily Stock Status</h3>
        <div className="overflow-x-auto rounded bg-white shadow">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-200">
              <tr>
                <th className="p-2">Spare Name</th>
                <th className="p-2">Stored Quantity</th>
                <th className="p-2">StockOut Quantity</th>
                <th className="p-2">Remaining Quantity</th>
              </tr>
            </thead>
            <tbody>
              {dailyStatus.map((row, idx) => (
                <tr key={`${row.spareName}-${idx}`} className="border-t">
                  <td className="p-2">{row.spareName}</td>
                  <td className="p-2">{row.storedQuantity}</td>
                  <td className="p-2">{row.stockOutQuantity}</td>
                  <td className="p-2">{row.remainingQuantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h3 className="mb-2 font-semibold text-blue-800">Daily StockOut Report</h3>
        <div className="overflow-x-auto rounded bg-white shadow">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-200">
              <tr>
                <th className="p-2">Spare Part</th>
                <th className="p-2">Quantity</th>
                <th className="p-2">Unit Price</th>
                <th className="p-2">Total Price</th>
                <th className="p-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {dailyStockOut.map((row) => (
                <tr key={row._id} className="border-t">
                  <td className="p-2">{row.sparePartId?.name}</td>
                  <td className="p-2">{row.stockOutQuantity}</td>
                  <td className="p-2">{row.stockOutUnitPrice}</td>
                  <td className="p-2">{row.stockOutTotalPrice}</td>
                  <td className="p-2">{new Date(row.stockOutDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default ReportsPage;
