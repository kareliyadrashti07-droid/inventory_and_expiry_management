
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';

function CategoryList() {

  const [search, setSearch] = useState('');

  const [categories, setCategories] = useState([
    {
      id: 1,
      categoryName: 'Electronics',
      description: 'Electronic products and devices',
      status: 'Active'
    },
    {
      id: 2,
      categoryName: 'Accessories',
      description: 'Computer and mobile accessories',
      status: 'Active'
    },
    {
      id: 3,
      categoryName: 'Furniture',
      description: 'Office and home furniture',
      status: 'Inactive'
    }
  ]);

  const filteredCategories = categories.filter(category =>
    category.categoryName.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {

    if (window.confirm('Are you sure you want to delete this category?')) {
      setCategories(categories.filter(category => category.id !== id));
    }

  };

  return (

    <div>

      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Categories
          </h1>

          <p className="text-slate-500 mt-1">
            Manage product categories.
          </p>
        </div>

        <Link
          to="/admin/categories/add"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <Plus size={20} />
          Add Category
        </Link>

      </div>

      <div className="bg-white rounded-xl shadow-sm p-5">

        <div className="relative max-w-sm mb-5">

          <Search
            size={18}
            className="absolute left-3 top-3 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-slate-100 text-slate-600">

              <tr>
                <th className="p-3">No.</th>
                <th className="p-3">Category Name</th>
                <th className="p-3">Description</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>

            </thead>

            <tbody>

              {filteredCategories.map((category, index) => (

                <tr
                  key={category.id}
                  className="border-b hover:bg-slate-50"
                >

                  <td className="p-3">{index + 1}</td>

                  <td className="p-3 font-medium">
                    {category.categoryName}
                  </td>

                  <td className="p-3">
                    {category.description}
                  </td>

                  <td className="p-3">

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        category.status === 'Active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {category.status}
                    </span>

                  </td>

                  <td className="p-3">

                    <div className="flex gap-3">

                      <Link
                        to={`/admin/categories/edit/${category.id}`}
                        className="text-blue-600"
                      >
                        <Pencil size={18} />
                      </Link>

                      <button
                        onClick={() => handleDelete(category.id)}
                        className="text-red-500"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

              {filteredCategories.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center p-6 text-slate-500">
                    No categories found.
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

export default CategoryList;
