
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye } from 'lucide-react';

function SalesList() {
  const [search, setSearch] = useState('');

  const [sales] = useState([
    {
      id: 1,
      invoiceNumber: 'INV-001',
      customerName: 'Rahul Patel',
      grandTotal: 5000,
      paymentMethod: 'Cash',
      saleDate: '2026-12-20'
    },
    {
      id: 2,
      invoiceNumber: 'INV-002',
      customerName: 'Priya Shah',
      grandTotal: 8500,
      paymentMethod: 'UPI',
      saleDate: '2026-12-22'
    },
    {
      id: 3,
      invoiceNumber: 'INV-003',
      customerName: 'Amit Kumar',
      grandTotal: 12000,
      paymentMethod: 'Card',
      saleDate: '2026-12-25'
    }
  ]);

  const filteredSales = sales.filter((item) =>
    item.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
    item.customerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Sales Management
        </h1>
        <p className="text-gray-500">
          View and manage customer sales
        </p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />

          <input
            type="text"
            placeholder="Search invoice or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-3">Invoice No.</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Grand Total</th>
                <th className="p-3">Payment Method</th>
                <th className="p-3">Sale Date</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredSales.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="p-3 font-medium">{item.invoiceNumber}</td>
                  <td className="p-3">{item.customerName}</td>
                  <td className="p-3">
                    ₹{item.grandTotal.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3">{item.paymentMethod}</td>
                  <td className="p-3">{item.saleDate}</td>
                  <td className="p-3">
                    <Link
                      to={`/admin/sales/${item.id}`}
                      className="text-blue-600"
                      title="View sale"
                    >
                      <Eye size={18} />
                    </Link>
                  </td>
                </tr>
              ))}

              {filteredSales.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center p-6 text-gray-500">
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
}

export default SalesList;
