
import React, { useState } from 'react';
import { CalendarWarning, Search } from 'lucide-react';

const ExpiryAlerts = () => {
  const [search, setSearch] = useState('');

  const products = [
    {
      id: 1,
      productName: 'Product A',
      productCode: 'PRD101',
      expiryDate: '2026-12-25',
    },
    {
      id: 2,
      productName: 'Product B',
      productCode: 'PRD102',
      expiryDate: '2027-01-10',
    },
    {
      id: 3,
      productName: 'Product C',
      productCode: 'PRD103',
      expiryDate: '2027-02-15',
    },
  ];

  const getExpiryStatus = (expiryDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const expiry = new Date(`${expiryDate}T00:00:00`);
    const daysLeft = Math.ceil(
      (expiry - today) / (1000 * 60 * 60 * 24)
    );

    if (daysLeft < 0) return 'Expired';
    if (daysLeft <= 30) return 'Expiring Soon';
    return 'Safe';
  };

  const filteredProducts = products.filter((product) =>
    product.productName.toLowerCase().includes(search.toLowerCase()) ||
    product.productCode.toLowerCase().includes(search.toLowerCase())
  );

  const alertCount = products.filter(
    (product) => getExpiryStatus(product.expiryDate) !== 'Safe'
  ).length;

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <CalendarWarning size={30} className="text-orange-500" />
        <div>
          <h1 className="text-2xl font-bold">Expiry Alerts</h1>
          <p className="text-gray-500">
            Monitor expired and soon-to-expire products
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-5 mb-6">
        <p className="text-gray-500">Products Requiring Attention</p>
        <h2 className="text-3xl font-bold text-orange-500 mt-2">
          {alertCount}
        </h2>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-5">
        <div className="relative mb-5">
          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-2"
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
                    <td className="p-3">{product.productName}</td>
                    <td className="p-3">{product.productCode}</td>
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
