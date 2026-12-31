
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CustomerList = () => {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([
    {
      _id: "1",
      customerName: "Rahul Patel",
      phone: "9876543210",
      email: "rahul@gmail.com",
      address: "Ahmedabad",
    },
    {
      _id: "2",
      customerName: "Priya Shah",
      phone: "9876543211",
      email: "priya@gmail.com",
      address: "Surendranagar",
    },
    {
      _id: "3",
      customerName: "Amit Desai",
      phone: "9876543212",
      email: "amit@gmail.com",
      address: "Rajkot",
    },
  ]);

  const [search, setSearch] = useState("");

  // Search Customer
  const filteredCustomers = customers.filter((customer) =>
    customer.customerName
      .toLowerCase()
      .includes(search.toLowerCase()) ||
    customer.phone.includes(search)
  );

  // Delete Customer
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (confirmDelete) {
      setCustomers(
        customers.filter((customer) => customer._id !== id)
      );

      alert("Customer Deleted Successfully!");
    }
  };

  return (
    <div className="container mt-4">

      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Customer Management</h2>
          <p className="text-muted">
            Manage all your customers here.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => navigate("/admin/customers/add")}
        >
          + Add Customer
        </button>
      </div>

      {/* Search */}
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search by customer name or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Customer Table */}
      <div className="card shadow-sm">
        <div className="card-body table-responsive">

          <table className="table table-bordered table-hover align-middle">

            <thead className="table-dark">
              <tr>
                <th>Sr. No.</th>
                <th>Customer Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer, index) => (
                  <tr key={customer._id}>
                    <td>{index + 1}</td>
                    <td>{customer.customerName}</td>
                    <td>{customer.phone}</td>
                    <td>{customer.email || "-"}</td>
                    <td>{customer.address}</td>

                    <td>
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() =>
                          navigate(`/admin/customers/edit/${customer._id}`)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(customer._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>

        </div>
      </div>

      {/* Total Customers */}
      <p className="mt-3">
        <strong>Total Customers:</strong> {filteredCustomers.length}
      </p>

    </div>
  );
};

export default CustomerList;
