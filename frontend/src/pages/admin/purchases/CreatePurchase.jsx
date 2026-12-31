
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';

function CreatePurchase() {
  const navigate = useNavigate();

  const [supplierId, setSupplierId] = useState('');

  const [items, setItems] = useState([
    { productId: '', quantity: 1, price: 0 }
  ]);

  const products = [
    { id: '1', name: 'Laptop', price: 45000 },
    { id: '2', name: 'Keyboard', price: 800 },
    { id: '3', name: 'Mouse', price: 500 },
    { id: '4', name: 'Monitor', price: 12000 }
  ];

  const suppliers = [
    { id: '1', name: 'ABC Traders' },
    { id: '2', name: 'XYZ Enterprises' },
    { id: '3', name: 'Global Suppliers' }
  ];

  const updateItem = (index, field, value) => {
    const updatedItems = [...items];

    updatedItems[index][field] = value;

    if (field === 'productId') {
      const selectedProduct = products.find(
        (product) => product.id === value
      );

      updatedItems[index].price = selectedProduct
        ? selectedProduct.price
        : 0;
    }

    setItems(updatedItems);
  };

  const addItem = () => {
    setItems([
      ...items,
      { productId: '', quantity: 1, price: 0 }
    ]);
  };

  const removeItem = (index) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const totalAmount = items.reduce(
    (total, item) => total + Number(item.quantity) * Number(item.price),
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    const purchaseData = {
      supplierId,
      items,
      totalAmount,
      orderStatus: 'pending',
      orderDate: new Date(),
      createdBy: 'admin'
    };

    console.log('Purchase Data:', purchaseData);

    alert('Purchase order created successfully!');
    navigate('/admin/purchases');
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        Create Purchase
      </h1>

      <p className="text-gray-500 mb-6">
        Create a new supplier purchase order
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-sm"
      >
        <div className="max-w-md mb-6">
          <label className="block mb-2 font-medium">
            Select Supplier
          </label>

          <select
            value={supplierId}
            onChange={(e) => setSupplierId(e.target.value)}
            required
            className="w-full border rounded-lg p-3"
          >
            <option value="">Select Supplier</option>

            {suppliers.map((supplier) => (
              <option key={supplier.id} value={supplier.id}>
                {supplier.name}
              </option>
            ))}
          </select>
        </div>

        <h2 className="text-lg font-semibold mb-4">
          Purchase Products
        </h2>

        <div className="space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-4 gap-4 border rounded-lg p-4"
            >
              <div>
                <label className="block mb-2 text-sm font-medium">
                  Product
                </label>

                <select
                  value={item.productId}
                  onChange={(e) =>
                    updateItem(index, 'productId', e.target.value)
                  }
                  required
                  className="w-full border rounded-lg p-2"
                >
                  <option value="">Select Product</option>

                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Quantity
                </label>

                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) =>
                    updateItem(index, 'quantity', e.target.value)
                  }
                  required
                  className="w-full border rounded-lg p-2"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Purchase Price
                </label>

                <input
                  type="number"
                  min="0"
                  value={item.price}
                  onChange={(e) =>
                    updateItem(index, 'price', e.target.value)
                  }
                  required
                  className="w-full border rounded-lg p-2"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  disabled={items.length === 1}
                  className="bg-red-100 text-red-600 p-2 rounded-lg disabled:opacity-40"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addItem}
          className="mt-4 flex items-center gap-2 text-blue-600"
        >
          <Plus size={18} />
          Add Another Product
        </button>

        <div className="mt-6 text-right border-t pt-4">
          <p className="text-gray-500">Total Purchase Amount</p>

          <h2 className="text-2xl font-bold text-gray-800">
            ₹{totalAmount.toLocaleString('en-IN')}
          </h2>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg"
          >
            Save Purchase
          </button>

          <button
            type="button"
            onClick={() => navigate('/admin/purchases')}
            className="bg-gray-200 px-5 py-2 rounded-lg"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreatePurchase;
