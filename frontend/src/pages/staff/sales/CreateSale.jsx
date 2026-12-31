
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Save } from 'lucide-react';

const CreateSale = () => {
  const navigate = useNavigate();

  const availableProducts = [
    { id: 1, name: 'Laptop', price: 45000, stock: 15 },
    { id: 2, name: 'Keyboard', price: 1200, stock: 10 },
    { id: 3, name: 'Mouse', price: 600, stock: 20 },
  ];

  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash');

  const [items, setItems] = useState([
    { productId: '', quantity: 1 },
  ]);

  const addItem = () => {
    setItems([...items, { productId: '', quantity: 1 }]);
  };

  const updateItem = (index, field, value) => {
    const updatedItems = [...items];
    updatedItems[index][field] = value;
    setItems(updatedItems);
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const getProduct = (id) =>
    availableProducts.find((product) => product.id === Number(id));

  const totalAmount = items.reduce((total, item) => {
    const product = getProduct(item.productId);
    return total + (product ? product.price * Number(item.quantity) : 0);
  }, 0);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!customerName.trim()) {
      alert('Please enter customer name.');
      return;
    }

    if (items.some((item) => !item.productId || Number(item.quantity) < 1)) {
      alert('Please select products and valid quantities.');
      return;
    }

    const hasStockError = items.some((item) => {
      const product = getProduct(item.productId);
      return !product || Number(item.quantity) > product.stock;
    });

    if (hasStockError) {
      alert('Requested quantity is greater than available stock.');
      return;
    }

    const saleData = {
      customerName,
      paymentMethod,
      products: items.map((item) => {
        const product = getProduct(item.productId);

        return {
          productName: product.name,
          quantity: Number(item.quantity),
          price: product.price,
          total: product.price * Number(item.quantity),
        };
      }),
      grandTotal: totalAmount,
      saleDate: new Date().toISOString(),
    };

    console.log('Sale Data:', saleData);

    alert('Sale created successfully! (Demo only)');
    navigate('/staff/sales/history');
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">Create Sale</h1>
      <p className="text-gray-500 mb-6">Create a new customer sale</p>

      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <label className="block font-medium mb-2">Customer Name</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter customer name"
            className="w-full border rounded-lg px-4 py-2"
            required
          />

          <label className="block font-medium mt-5 mb-2">
            Payment Method
          </label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full border rounded-lg px-4 py-2"
          >
            <option>Cash</option>
            <option>UPI</option>
            <option>Card</option>
            <option>Bank Transfer</option>
          </select>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-bold">Sale Products</h2>

            <button
              type="button"
              onClick={addItem}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              <Plus size={18} />
              Add Product
            </button>
          </div>

          {items.map((item, index) => {
            const product = getProduct(item.productId);

            return (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4 items-end"
              >
                <div>
                  <label className="block mb-2">Product</label>
                  <select
                    value={item.productId}
                    onChange={(e) =>
                      updateItem(index, 'productId', e.target.value)
                    }
                    className="w-full border rounded-lg px-3 py-2"
                    required
                  >
                    <option value="">Select Product</option>
                    {availableProducts.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} (Stock: {p.stock})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block mb-2">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    max={product?.stock || undefined}
                    value={item.quantity}
                    onChange={(e) =>
                      updateItem(index, 'quantity', e.target.value)
                    }
                    className="w-full border rounded-lg px-3 py-2"
                    required
                  />
                </div>

                <div>
                  <label className="block mb-2">Price</label>
                  <p className="border rounded-lg px-3 py-2">
                    ₹{product ? product.price.toLocaleString('en-IN') : 0}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <p className="flex-1 border rounded-lg px-3 py-2">
                    ₹{product
                      ? (product.price * Number(item.quantity || 0)).toLocaleString('en-IN')
                      : 0}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    disabled={items.length === 1}
                    className="text-red-500 disabled:opacity-30"
                    title="Remove product"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold">Grand Total</h2>
            <p className="text-2xl font-bold text-blue-600">
              ₹{totalAmount.toLocaleString('en-IN')}
            </p>
          </div>

          <button
            type="submit"
            className="flex items-center gap-2 bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
          >
            <Save size={18} />
            Save Sale
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateSale;
