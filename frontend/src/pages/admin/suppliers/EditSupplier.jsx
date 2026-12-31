
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function EditSupplier() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    supplierName: 'ABC Traders',
    phone: '9876543210',
    email: 'abc@gmail.com',
    address: 'Ahmedabad, Gujarat'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log('Supplier ID:', id);
    console.log('Updated Supplier:', formData);

    alert('Supplier updated successfully!');
    navigate('/admin/suppliers');
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        Edit Supplier
      </h1>

      <p className="text-gray-500 mb-6">
        Update supplier information
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-sm max-w-3xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className="block mb-2 font-medium">
              Supplier Name
            </label>
            <input
              type="text"
              name="supplierName"
              value={formData.supplierName}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Address
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              rows="3"
              className="w-full border rounded-lg p-3"
            />
          </div>

        </div>

        <div className="flex gap-3 mt-6">
          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg"
          >
            Update Supplier
          </button>

          <button
            type="button"
            onClick={() => navigate('/admin/suppliers')}
            className="bg-gray-200 px-5 py-2 rounded-lg"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditSupplier;
