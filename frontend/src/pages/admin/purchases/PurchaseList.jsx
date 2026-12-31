
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Eye } from 'lucide-react';

function PurchaseList() {
  const [search, setSearch] = useState('');

  const [purchases] = useState([
    {
      id: 1,
      supplier: 'ABC Traders',
      orderDate: '2026-12-20',
      totalAmount: 15000,
      orderStatus: 'Received'
    },
    {
      id: 2,
      supplier: 'XYZ Enterprises',
      orderDate: '2026-12-22',
      totalAmount: 25000,
      orderStatus: 'Pending'
    },
    {
      id: 3,
      supplier: 'Global Suppliers',
      orderDate: '2026-12-25',
      totalAmount: 12000,
      orderStatus: 'Cancelled'
    }
  ]);

  const filteredPurchases = purchases.filter((item) =>
    item.supplier.toLowerCase().includes(search.toLowerCase()) ||
    item.orderStatus.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Purchase Management
          </h1>
          <p className="text-gray-500">
            Manage supplier purchase orders
          </p>
        </div>

        <Link
          to="/admin/purchases/create"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={18} />
          Create Purchase
        </Link>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />

          <input
            type="text"
            placeholder="Search supplier or status..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-3">Purchase ID</th>
                <th className="p-3">Supplier</th>
                <th className="p-3">Order Date</th>
                <th className="p-3">Total Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredPurchases.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="p-3">PO-{item.id}</td>
                  <td className="p-3 font-medium">{item.supplier}</td>
                  <td className="p-3">{item.orderDate}</td>
                  <td className="p-3">₹{item.totalAmount.toLocaleString('en-IN')}</td>
                  <td className="p-3">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      item.orderStatus === 'Received'
                        ? 'bg-green-100 text-green-700'
                        : item.orderStatus === 'Pending'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {item.orderStatus}
                    </span>
                  </td>
                  <td className="p-3">
                    <Link
                      to={`/admin/purchases/${item.id}`}
                      className="text-blue-600"
                      title="View details"
                    >
                      <Eye size={18} />
                    </Link>
                  </td>
                </tr>
              ))}

              {filteredPurchases.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center p-6 text-gray-500">
                    No purchases found.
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

export default PurchaseList;
