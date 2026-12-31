
import { useState } from 'react';

function PurchaseReport() {
  const [purchases] = useState([
    {
      id: 1,
      supplier: 'ABC Traders',
      amount: 15000,
      date: '2026-12-20'
    },
    {
      id: 2,
      supplier: 'XYZ Enterprises',
      amount: 25000,
      date: '2026-12-22'
    },
    {
      id: 3,
      supplier: 'Global Suppliers',
      amount: 12000,
      date: '2026-12-25'
    }
  ]);

  const totalPurchases = purchases.reduce(
    (total, item) => total + item.amount,
    0
  );

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Purchase Report
        </h1>
        <p className="text-gray-500">
          View your purchase records
        </p>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm mb-6">
        <p className="text-gray-500">Total Purchases</p>
        <h2 className="text-3xl font-bold text-blue-600 mt-2">
          ₹{totalPurchases.toLocaleString('en-IN')}
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Total {purchases.length} purchase orders
        </p>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h2 className="font-semibold text-lg mb-4">
          Purchase Transactions
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3">Purchase ID</th>
                <th className="p-3">Supplier</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>

            <tbody>
              {purchases.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="p-3">PO-{item.id}</td>
                  <td className="p-3">{item.supplier}</td>
                  <td className="p-3">
                    ₹{item.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3">{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default PurchaseReport;
