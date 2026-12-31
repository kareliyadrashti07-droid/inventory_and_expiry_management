
import { useState } from 'react';

function StockReport() {
  const [products] = useState([
    {
      id: 1,
      productName: 'Laptop',
      quantity: 25,
      minStockLevel: 10,
      status: 'Available'
    },
    {
      id: 2,
      productName: 'Keyboard',
      quantity: 5,
      minStockLevel: 10,
      status: 'Low Stock'
    },
    {
      id: 3,
      productName: 'Mouse',
      quantity: 50,
      minStockLevel: 15,
      status: 'Available'
    },
    {
      id: 4,
      productName: 'Monitor',
      quantity: 3,
      minStockLevel: 5,
      status: 'Low Stock'
    }
  ]);

  const totalProducts = products.length;

  const totalQuantity = products.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const lowStockCount = products.filter(
    (item) => item.quantity <= item.minStockLevel
  ).length;

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Stock Report
        </h1>
        <p className="text-gray-500">
          View current inventory stock
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-gray-500">Total Products</p>
          <h2 className="text-3xl font-bold mt-2">{totalProducts}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-gray-500">Total Stock Quantity</p>
          <h2 className="text-3xl font-bold mt-2">{totalQuantity}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-gray-500">Low Stock Products</p>
          <h2 className="text-3xl font-bold text-red-600 mt-2">
            {lowStockCount}
          </h2>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h2 className="font-semibold text-lg mb-4">
          Product Stock Details
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3">Product</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Minimum Stock</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {products.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="p-3">{item.productName}</td>
                  <td className="p-3">{item.quantity}</td>
                  <td className="p-3">{item.minStockLevel}</td>
                  <td className="p-3">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      item.quantity <= item.minStockLevel
                        ? 'bg-red-100 text-red-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {item.quantity <= item.minStockLevel
                        ? 'Low Stock'
                        : 'Available'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default StockReport;
