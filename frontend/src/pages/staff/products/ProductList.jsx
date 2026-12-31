
import React, { useState } from 'react';
import { Search, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductList = () => {
  const [search, setSearch] = useState('');

  const products = [
    {
      id: 1,
      productName: 'Laptop',
      productCode: 'PRD001',
      category: 'Electronics',
      sellingPrice: 45000,
      quantity: 15,
      status: 'Active',
    },
    {
      id: 2,
      productName: 'Keyboard',
      productCode: 'PRD002',
      category: 'Accessories',
      sellingPrice: 1200,
      quantity: 5,
      status: 'Active',
    },
    {
      id: 3,
      productName: 'Office Chair',
      productCode: 'PRD003',
      category: 'Furniture',
      sellingPrice: 5500,
      quantity: 20,
      status: 'Active',
    },
  ];

  const filteredProducts = products.filter((product) =>
    product.productName.toLowerCase().includes(search.toLowerCase()) ||
    product.productCode.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">Products</h1>
      <p className="text-gray-500 mb-6">
        View available inventory products
      </p>

      <div className="bg-white rounded-xl shadow-sm p-5">
        <div className="relative mb-5">
          <Search
            className="absolute left-3 top-3 text-gray-400"
            size={18}
          />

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
                <th className="p-3">Category</th>
                <th className="p-3">Selling Price</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b">
                  <td className="p-3">{product.productName}</td>
                  <td className="p-3">{product.productCode}</td>
                  <td className="p-3">{product.category}</td>
                  <td className="p-3">
                    ₹{product.sellingPrice.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3">{product.quantity}</td>
                  <td className="p-3">
                    <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
                      {product.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <Link
                      to={`/staff/products/${product.id}`}
                      className="text-blue-600 hover:text-blue-800"
                      title="View Details"
                    >
                      <Eye size={20} />
                    </Link>
                  </td>
                </tr>
              ))}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center p-5 text-gray-500">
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

export default ProductList;
