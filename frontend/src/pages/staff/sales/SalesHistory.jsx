
import React, { useState } from 'react';
import { Search, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const SalesHistory = () => {
  const [search, setSearch] = useState('');

  const sales = [
    {
      id: 1,
      invoiceNumber: 'INV001',
      customerName: 'Rahul Patel',
      grandTotal: 46200,
      paymentMethod: 'UPI',
      saleDate: '2026-12-28',
    },
    {
      id: 2,
      invoiceNumber: 'INV002',
      customerName: 'Priya Shah',
      grandTotal: 1200,
      paymentMethod: 'Cash',
      saleDate: '2026-12-29',
    },
    {
      id: 3,
      invoiceNumber: 'INV003',
      customerName: 'Amit Kumar',
      grandTotal: 600,
      paymentMethod: 'Card',
      saleDate: '2026-12-30',
    },
  ];

  const filteredSales = sales.filter((sale) =>
    sale.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
    sale.customerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">Sales History</h1>
      <p className="text-gray-500 mb-6">
        View your previous sales transactions
      </p>

      <div className="bg-white rounded-xl shadow-sm p-5">
        <div className="relative mb-5">
          <Search
            className="absolute left-3 top-3 text-gray-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search invoice or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-2"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Invoice Number</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Grand Total</th>
                <th className="p-3">Payment</th>
                <th className="p-3">Sale Date</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredSales.map((sale) => (
                <tr key={sale.id} className="border-b">
                  <td className="p-3">{sale.invoiceNumber}</td>
                  <td className="p-3">{sale.customerName}</td>
                  <td className="p-3 font-semibold">
                    ₹{sale.grandTotal.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3">{sale.paymentMethod}</td>
                  <td className="p-3">{sale.saleDate}</td>
                  <td className="p-3">
                    <Link
                      to={`/staff/sales/invoice/${sale.id}`}
                      className="text-blue-600"
                      title="View Invoice"
                    >
                      <Eye size={20} />
                    </Link>
                  </td>
                </tr>
              ))}

              {filteredSales.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center p-5 text-gray-500">
                    No sales found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SalesHistory;
