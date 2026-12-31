
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';

function StaffList() {
  const [search, setSearch] = useState('');

  const [staff, setStaff] = useState([
    {
      id: 1,
      name: 'Rahul Patel',
      email: 'rahul@gmail.com',
      phone: '9876543210',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Priya Shah',
      email: 'priya@gmail.com',
      phone: '9876543211',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      email: 'amit@gmail.com',
      phone: '9876543212',
      status: 'Inactive'
    }
  ]);

  const filteredStaff = staff.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.email.toLowerCase().includes(search.toLowerCase())
  );

  const deleteStaff = (id) => {
    if (window.confirm('Are you sure you want to delete this staff member?')) {
      setStaff(staff.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Staff Management
          </h1>
          <p className="text-gray-500">
            Manage your staff members
          </p>
        </div>

        <Link
          to="/admin/staff/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={18} />
          Add Staff
        </Link>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search staff by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredStaff.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="p-3 font-medium">{item.name}</td>
                  <td className="p-3">{item.email}</td>
                  <td className="p-3">{item.phone}</td>
                  <td className="p-3">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      item.status === 'Active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3 flex gap-3">
                    <Link
                      to={`/admin/staff/edit/${item.id}`}
                      className="text-blue-600"
                      title="Edit"
                    >
                      <Edit size={18} />
                    </Link>

                    <button
                      onClick={() => deleteStaff(item.id)}
                      className="text-red-600"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredStaff.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center p-6 text-gray-500">
                    No staff members found.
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

export default StaffList;
