
import React, { useState } from 'react';
import { Search, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';

const CustomerList = () => {
  const [search, setSearch] = useState('');

  const [customers] = useState([
    {
      id: 1,
      customerName: 'Rahul Patel',
      phone: '9876543210',
      email: 'rahul@gmail.com',
    },
    {
      id: 2,
      customerName: 'Priya Shah',
      phone: '9876543211',
      email: 'priya@gmail.com',
    },
    {
      id: 3,
      customerName: 'Amit Kumar',
      phone: '9876543212',
      email: 'amit@gmail.com',
    },
  ]);

  const filteredCustomers = customers.filter((customer) =>
    customer.customerName.toLowerCase().includes(search.toLowerCase()) ||
    customer.phone.includes(search) ||
    customer.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Customers</h1>
          <p className="text-gray-500">
            View and manage customer information
          </p>
        </div>

        <Link
          to="/staff/customers/add"
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <UserPlus size={18} />
          Add Customer
        </Link>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <div className="relative mb-5">
          <Search
            className="absolute left-3 top-3 text-gray-400"
            size={18}
          />

          <input
            type="text"
            placeholder="Search name, phone or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Customer Name</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Email</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="border-b">
                  <td className="p-3">{customer.customerName}</td>
                  <td className="p-3">{customer.phone}</td>
                  <td className="p-3">{customer.email}</td>
                </tr>
              ))}

              {filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan="3" className="text-center p-5 text-gray-500">
                    No customers found.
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

export default CustomerList;
