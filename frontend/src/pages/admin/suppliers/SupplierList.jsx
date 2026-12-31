
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';

function SupplierList() {
  const [search, setSearch] = useState('');

  const [suppliers, setSuppliers] = useState([
    {
      id: 1,
      supplierName: 'ABC Traders',
      phone: '9876543210',
      email: 'abc@gmail.com',
      address: 'Ahmedabad, Gujarat'
    },
    {
      id: 2,
      supplierName: 'XYZ Enterprises',
      phone: '9876543211',
      email: 'xyz@gmail.com',
      address: 'Rajkot, Gujarat'
    },
    {
      id: 3,
      supplierName: 'Global Suppliers',
      phone: '9876543212',
      email: 'global@gmail.com',
      address: 'Surendranagar, Gujarat'
    }
  ]);

  const filteredSuppliers = suppliers.filter((item) =>
    item.supplierName.toLowerCase().includes(search.toLowerCase()) ||
    item.email.toLowerCase().includes(search.toLowerCase())
  );

  const deleteSupplier = (id) => {
    if (window.confirm('Are you sure you want to delete this supplier?')) {
      setSuppliers(suppliers.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Suppliers
          </h1>
          <p className="text-gray-500">
            Manage your supplier information
          </p>
        </div>

        <Link
          to="/admin/suppliers/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={18} />
          Add Supplier
        </Link>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search supplier..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-3">Supplier Name</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Email</th>
                <th className="p-3">Address</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredSuppliers.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="p-3 font-medium">{item.supplierName}</td>
                  <td className="p-3">{item.phone}</td>
                  <td className="p-3">{item.email}</td>
                  <td className="p-3">{item.address}</td>

                  <td className="p-3">
                    <div className="flex gap-3">
                      <Link
                        to={`/admin/suppliers/edit/${item.id}`}
                        className="text-blue-600"
                        title="Edit"
                      >
                        <Edit size={18} />
                      </Link>

                      <button
                        onClick={() => deleteSupplier(item.id)}
                        className="text-red-600"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredSuppliers.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center p-6 text-gray-500">
                    No suppliers found.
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

export default SupplierList;
