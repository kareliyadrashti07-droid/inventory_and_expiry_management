
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function AddCategory() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    categoryName: '',
    description: '',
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

    console.log('Category Data:', formData);

    alert('Category added successfully! (Demo only)');

    navigate('/admin/categories');

  };

  return (

    <div>

      <button
        onClick={() => navigate('/admin/categories')}
        className="flex items-center gap-2 text-blue-600 mb-5"
      >
        <ArrowLeft size={18} />
        Back to Categories
      </button>

      <div className="bg-white rounded-xl shadow-sm p-6 max-w-3xl">

        <h1 className="text-2xl font-bold text-slate-800 mb-6">
          Add New Category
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
              placeholder="Enter category name"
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
              placeholder="Enter category description"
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
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Save Category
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

    </div>

  );

}

export default AddCategory;
