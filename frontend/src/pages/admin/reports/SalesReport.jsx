
import { useState } from 'react';
import { Download } from 'lucide-react';

function SalesReport() {
  const [sales] = useState([
    {
      invoiceNumber: 'INV-001',
      customer: 'Rahul Patel',
      amount: 5000,
      date: '2026-12-20'
    },
    {
      invoiceNumber: 'INV-002',
      customer: 'Priya Shah',
      amount: 8500,
      date: '2026-12-22'
    },
    {
      invoiceNumber: 'INV-003',
      customer: 'Amit Kumar',
      amount: 12000,
      date: '2026-12-25'
    }
  ]);

  const totalSales = sales.reduce(
    (total, item) => total + item.amount,
    0
  );

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Sales Report
        </h1>
        <p className="text-gray-500">
          View your sales performance
        </p>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm mb-6">
        <p className="text-gray-500">Total Sales</p>
        <h2 className="text-3xl font-bold text-blue-600 mt-2">
          ₹{totalSales.toLocaleString('en-IN')}
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Total {sales.length} transactions
        </p>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h2 className="font-semibold text-lg mb-4">Sales Transactions</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3">Invoice</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>

            <tbody>
              {sales.map((item, index) => (
                <tr key={index} className="border-b">
                  <td className="p-3">{item.invoiceNumber}</td>
                  <td className="p-3">{item.customer}</td>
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

export default SalesReport;
