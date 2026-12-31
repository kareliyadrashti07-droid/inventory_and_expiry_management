
import React, { useState } from 'react';
import { CalendarWarning, Search } from 'lucide-react';

const ExpiryAlerts = () => {
  const [search, setSearch] = useState('');

  const products = [
    {
      id: 1,
      name: 'Product A',
      code: 'PRD101',
      expiryDate: '2027-01-05',
    },
    {
      id: 2,
      name: 'Product B',
      code: 'PRD102',
      expiryDate: '2027-02-15',
    },
    {
      id: 3,
      name: 'Product C',
      code: 'PRD103',
      expiryDate: '2026-12-20',
    },
  ];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getExpiryStatus = (expiryDate) => {
    const expiry = new Date(expiryDate + 'T00:00:00');
    const difference = Math.ceil(
      (expiry - today) / (1000 * 60 * 60 * 24)
    );

    if (difference < 0) return 'Expired';
    if (difference <= 30) return 'Expiring Soon';
    return 'Safe';
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()) ||
    product.code.toLowerCase().includes(search.toLowerCase())
  );

  const alertProducts = products.filter(
    (product) => getExpiryStatus(product.expiryDate) !== 'Safe'
  );

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <CalendarWarning className="text-orange-500" size={30} />
        <div>
          <h1 className="text-2xl font-bold">Expiry Alerts</h1>
          <p className="text-gray-500">
            Monitor expired and soon-to-expire products
          </p>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm mb-6">
        <h2 className="text-gray-500">Products Requiring Attention</h2>
        <p className="text-3xl font-bold text-orange-500 mt-2">
          {alertProducts.length}
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-5">
        <div className="relative mb-5">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search product name or code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Product Name</th>
                <th className="p-3">Product Code</th>
                <th className="p-3">Expiry Date</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => {
                const status = getExpiryStatus(product.expiryDate);

                return (
                  <tr key={product.id} className="border-b">
                    <td className="p-3">{product.name}</td>
                    <td className="p-3">{product.code}</td>
                    <td className="p-3">{product.expiryDate}</td>
                    <td className="p-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          status === 'Expired'
                            ? 'bg-red-100 text-red-600'
                            : status === 'Expiring Soon'
                            ? 'bg-orange-100 text-orange-600'
                            : 'bg-green-100 text-green-600'
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center p-5 text-gray-500">
                    No products found.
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

export default ExpiryAlerts;
