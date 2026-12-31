
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function EditCategory() {

  const navigate = useNavigate();

  const { id } = useParams();

  const [formData, setFormData] = useState({
    categoryName: 'Electronics',
    description: 'Electronic products and devices',
    status: 'Active'
  });

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    console.log('Updated Category:', id, formData);

    alert('Category updated successfully! (Demo only)');

    navigate('/admin/categories');

  };

  return (

    <div className="bg-white rounded-xl shadow-sm p-6 max-w-3xl">

      <h1 className="text-2xl font-bold text-slate-800 mb-6">
        Edit Category
      </h1>

      <form onSubmit={handleSubmit}>

        <div className="mb-5">

          <label className="block font-medium mb-2">
            Category Name
          </label>

          <input
            type="text"
            name="categoryName"
            value={formData.categoryName}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3"
          />

        </div>

        <div className="mb-5">

          <label className="block font-medium mb-2">
            Description
          </label>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            className="w-full border rounded-lg p-3"
          />

        </div>

        <div className="mb-5">

          <label className="block font-medium mb-2">
            Status
          </label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >

            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>

          </select>

        </div>

        <div className="flex gap-3">

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Update Category
          </button>

          <button
            type="button"
            onClick={() => navigate('/admin/categories')}
            className="bg-slate-200 px-6 py-3 rounded-lg"
          >
            Cancel
          </button>

        </div>

      </form>

    </div>

  );

}

export default EditCategory;
