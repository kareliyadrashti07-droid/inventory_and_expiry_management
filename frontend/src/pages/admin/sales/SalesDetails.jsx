
import { useParams, useNavigate } from 'react-router-dom';

function SalesDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const sale = {
    id,
    invoiceNumber: 'INV-001',
    customerName: 'Rahul Patel',
    phone: '9876543210',
    paymentMethod: 'Cash',
    saleDate: '2026-12-20',
    products: [
      {
        productName: 'Laptop',
        quantity: 1,
        price: 45000
      },
      {
        productName: 'Keyboard',
        quantity: 2,
        price: 800
      }
    ]
  };

  const grandTotal = sale.products.reduce(
    (total, item) => total + item.quantity * item.price,
    0
  );

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Sales Details
        </h1>
        <p className="text-gray-500">
          Invoice: {sale.invoiceNumber}
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <p className="text-gray-500 text-sm">Customer</p>
            <h3 className="font-semibold">{sale.customerName}</h3>
            <p className="text-sm text-gray-500">{sale.phone}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Sale Date</p>
            <h3 className="font-semibold">{sale.saleDate}</h3>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Payment Method</p>
            <h3 className="font-semibold">{sale.paymentMethod}</h3>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-lg font-semibold mb-4">
          Sold Products
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-3">Product</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Price</th>
                <th className="p-3">Total</th>
              </tr>
            </thead>

            <tbody>
              {sale.products.map((item, index) => (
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
            ₹{grandTotal.toLocaleString('en-IN')}
          </h2>
        </div>

        <button
          onClick={() => navigate('/admin/sales')}
          className="mt-6 bg-gray-200 px-5 py-2 rounded-lg"
        >
          Back to Sales
        </button>
      </div>
    </div>
  );
}

export default SalesDetails;
