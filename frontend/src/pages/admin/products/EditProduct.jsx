
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function EditProduct() {

  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    productName: 'Laptop',
    productCode: 'PRD001',
    category: 'Electronics',
    purchasePrice: '40000',
    sellingPrice: '45000',
    quantity: '15',
    minStockLevel: '5',
    manufacturingDate: '2026-01-01',
    expiryDate: '2027-12-31'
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

    console.log('Updated Product:', id, formData);

    alert('Product updated successfully! (Demo only)');

    navigate('/admin/products');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 max-w-4xl">

      <h1 className="text-2xl font-bold mb-6">
        Edit Product
      </h1>

      <form onSubmit={handleSubmit}>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {Object.keys(formData).map((field) => (

            <div key={field}>

              <label className="block mb-2 font-medium capitalize">
                {field.replace(/([A-Z])/g, ' $1')}
              </label>

              <input
                type={
                  field.includes('Date') ? 'date' :
                  ['purchasePrice', 'sellingPrice', 'quantity', 'minStockLevel'].includes(field)
                    ? 'number'
                    : 'text'
                }
                name={field}
                value={formData[field]}
                onChange={handleChange}
                required
                min={
                  ['purchasePrice', 'sellingPrice', 'quantity', 'minStockLevel'].includes(field)
                    ? '0'
                    : undefined
                }
                className="w-full border rounded-lg p-3"
              />

            </div>

          ))}

        </div>

        <button
          type="submit"
          className="mt-7 bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Update Product
        </button>

      </form>

    </div>
  );
}

export default EditProduct;
