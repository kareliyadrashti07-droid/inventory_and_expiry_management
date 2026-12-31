
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditCustomer = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // Temporary sample customers
  const sampleCustomers = [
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
  ];

  // Find customer by ID
  const customer = sampleCustomers.find(
    (item) => item._id === id
  );

  const [formData, setFormData] = useState(
    customer || {
      customerName: "",
      phone: "",
      email: "",
      address: "",
    }
  );

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Update Customer
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Updated Customer:", formData);

    alert("Customer Updated Successfully!");

    navigate("/admin/customers");
  };

  if (!customer) {
    return (
      <div className="container mt-4">
        <h3>Customer Not Found</h3>

        <button
          className="btn btn-secondary"
          onClick={() => navigate("/admin/customers")}
        >
          Back to Customer List
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">

      <h2>Edit Customer</h2>

      <p className="text-muted">
        Update customer information.
      </p>

      <div className="card shadow-sm">
        <div className="card-body">

          <form onSubmit={handleSubmit}>

            {/* Customer Name */}
            <div className="mb-3">
              <label className="form-label">
                Customer Name
              </label>

              <input
                type="text"
                name="customerName"
                className="form-control"
                value={formData.customerName}
                onChange={handleChange}
                required
              />
            </div>

            {/* Phone */}
            <div className="mb-3">
              <label className="form-label">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                className="form-control"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            {/* Email */}
            <div className="mb-3">
              <label className="form-label">
                Email
              </label>

              <input
                type="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            {/* Address */}
            <div className="mb-3">
              <label className="form-label">
                Address
              </label>

              <textarea
                name="address"
                className="form-control"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            {/* Buttons */}
            <button
              type="submit"
              className="btn btn-success"
            >
              Update Customer
            </button>

            <button
              type="button"
              className="btn btn-secondary ms-2"
              onClick={() => navigate("/admin/customers")}
            >
              Cancel
            </button>

          </form>

        </div>
      </div>

    </div>
  );
};

export default EditCustomer;
