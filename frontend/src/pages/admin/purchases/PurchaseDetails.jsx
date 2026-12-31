
import { useParams, useNavigate } from 'react-router-dom';

function PurchaseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const purchase = {
    id: id,
    supplier: 'ABC Traders',
    orderDate: '2026-12-20',
    orderStatus: 'Received',
    items: [
      {
        productName: 'Laptop',
        quantity: 2,
        price: 45000
      },
      {
        productName: 'Keyboard',
        quantity: 5,
        price: 800
      }
    ]
  };

  const totalAmount = purchase.items.reduce(
    (total, item) => total + item.quantity * item.price,
    0
  );

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Purchase Details
        </h1>

        <p className="text-gray-500">
          Purchase Order: PO-{purchase.id}
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <p className="text-gray-500 text-sm">Supplier</p>
            <h3 className="font-semibold">{purchase.supplier}</h3>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Order Date</p>
            <h3 className="font-semibold">{purchase.orderDate}</h3>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Status</p>
            <span className="inline-block mt-1 px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
              {purchase.orderStatus}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-lg font-semibold mb-4">
          Purchased Products
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-3">Product</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Purchase Price</th>
                <th className="p-3">Total</th>
              </tr>
            </thead>

            <tbody>
              {purchase.items.map((item, index) => (
                <tr key={index} className="border-b">
                  <td className="p-3">{item.productName}</td>
                  <td className="p-3">{item.quantity}</td>
                  <td className="p-3">
                    ₹{item.price.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3 font-medium">
                    ₹{(item.quantity * item.price).toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-right mt-5 border-t pt-4">
          <p className="text-gray-500">Grand Total</p>
          <h2 className="text-2xl font-bold">
            ₹{totalAmount.toLocaleString('en-IN')}
          </h2>
        </div>

        <button
          onClick={() => navigate('/admin/purchases')}
          className="mt-6 bg-gray-200 px-5 py-2 rounded-lg"
        >
          Back to Purchases
        </button>
      </div>
    </div>
  );
}

export default PurchaseDetails;
