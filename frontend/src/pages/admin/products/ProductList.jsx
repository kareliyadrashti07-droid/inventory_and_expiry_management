
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';

function ProductList() {

  const [search, setSearch] = useState('');

  const [products, setProducts] = useState([
    {
      id: 1,
      productName: 'Laptop',
      productCode: 'PRD001',
      category: 'Electronics',
      purchasePrice: 40000,
      sellingPrice: 45000,
      quantity: 15,
      expiryDate: '2027-12-31'
    },
    {
      id: 2,
      productName: 'Keyboard',
      productCode: 'PRD002',
      category: 'Accessories',
      purchasePrice: 500,
      sellingPrice: 800,
      quantity: 5,
      expiryDate: ''
    },
    {
      id: 3,
      productName: 'Mouse',
      productCode: 'PRD003',
      category: 'Accessories',
      purchasePrice: 300,
      sellingPrice: 500,
      quantity: 25,
      expiryDate: ''
    }
  ]);

  const filteredProducts = products.filter(product =>
    product.productName.toLowerCase().includes(search.toLowerCase()) ||
    product.productCode.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(product => product.id !== id));
    }
  };

  return (
    <div>

      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Products
          </h1>

          <p className="text-slate-500 mt-1">
            Manage your inventory products.
          </p>
        </div>

        <Link
          to="/admin/products/add"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <Plus size={20} />
          Add Product
        </Link>

      </div>

      <div className="bg-white rounded-xl shadow-sm p-5">

        <div className="relative mb-5 max-w-sm">

          <Search className="absolute left-3 top-3 text-slate-400" size={18} />

          <input
            type="text"
            placeholder="Search product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-slate-100 text-slate-600 text-sm">

              <tr>
                <th className="p-3">Product</th>
                <th className="p-3">Code</th>
                <th className="p-3">Category</th>
                <th className="p-3">Purchase Price</th>
                <th className="p-3">Selling Price</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Expiry Date</th>
                <th className="p-3">Action</th>
              </tr>

            </thead>

            <tbody>

              {filteredProducts.map(product => (

                <tr key={product.id} className="border-b hover:bg-slate-50">

                  <td className="p-3 font-medium">
                    {product.productName}
                  </td>

                  <td className="p-3">
                    {product.productCode}
                  </td>

                  <td className="p-3">
                    {product.category}
                  </td>

                  <td className="p-3">
                    ₹{product.purchasePrice}
                  </td>

                  <td className="p-3">
                    ₹{product.sellingPrice}
                  </td>

                  <td className="p-3">
                    {product.quantity}
                  </td>

                  <td className="p-3">
                    {product.expiryDate || 'N/A'}
                  </td>

                  <td className="p-3">

                    <div className="flex gap-3">

                      <Link
                        to={`/admin/products/edit/${product.id}`}
                        className="text-blue-600"
                        title="Edit"
                      >
                        <Pencil size={18} />
                      </Link>

                      <button
                        onClick={() => handleDelete(product.id)}
                        className="text-red-500"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center p-6 text-slate-500">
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
}

export default ProductList;
