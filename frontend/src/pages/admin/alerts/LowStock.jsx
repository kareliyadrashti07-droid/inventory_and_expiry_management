
import React, { useState } from 'react';
import { AlertTriangle, Search } from 'lucide-react';

const LowStock = () => {
  const [search, setSearch] = useState('');

  const products = [
    {
      id: 1,
      name: 'Laptop',
      code: 'PRD001',
      quantity: 5,
      minStockLevel: 10,
    },
    {
      id: 2,
      name: 'Keyboard',
      code: 'PRD002',
      quantity: 3,
      minStockLevel: 15,
    },
    {
      id: 3,
      name: 'Mouse',
      code: 'PRD003',
      quantity: 8,
      minStockLevel: 20,
    },
  ];

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()) ||
    product.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <AlertTriangle className="text-red-500" size={30} />
        <div>
          <h1 className="text-2xl font-bold">Low Stock Alerts</h1>
          <p className="text-gray-500">
            Products that need restocking
          </p>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm mb-6">
        <h2 className="text-gray-500">Low Stock Products</h2>
        <p className="text-3xl font-bold text-red-500 mt-2">
          {products.length}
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
                <th className="p-3">Available Quantity</th>
                <th className="p-3">Minimum Stock</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b">
                  <td className="p-3">{product.name}</td>
                  <td className="p-3">{product.code}</td>
                  <td className="p-3">{product.quantity}</td>
                  <td className="p-3">{product.minStockLevel}</td>
                  <td className="p-3">
                    <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm">
                      Low Stock
                    </span>
                  </td>
                </tr>
              ))}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center p-5 text-gray-500">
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

export default LowStock;
