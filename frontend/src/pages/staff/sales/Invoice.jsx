
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Printer } from 'lucide-react';

const Invoice = () => {
  const { id } = useParams();

  const invoice = {
    invoiceNumber: 'INV001',
    customerName: 'Rahul Patel',
    phone: '9876543210',
    saleDate: '2026-12-28',
    paymentMethod: 'UPI',
    products: [
      {
        productName: 'Laptop',
        quantity: 1,
        price: 45000,
      },
      {
        productName: 'Keyboard',
        quantity: 1,
        price: 1200,
      },
    ],
  };

  const grandTotal = invoice.products.reduce(
    (total, product) => total + product.quantity * product.price,
    0
  );

  return (
    <div className="p-6">
      <div className="flex flex-wrap justify-between items-center mb-6 gap-3">
        <Link
          to="/staff/sales/history"
          className="flex items-center gap-2 text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Sales
        </Link>

        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          <Printer size={18} />
          Print Invoice
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-8 max-w-4xl mx-auto">
        <div className="flex justify-between border-b pb-5 mb-6">
          <div>
            <h1 className="text-2xl font-bold">INVENTORY SYSTEM</h1>
            <p className="text-gray-500">Sales Invoice</p>
          </div>

          <div className="text-right">
            <h2 className="font-bold text-xl">{invoice.invoiceNumber}</h2>
            <p className="text-gray-500">{invoice.saleDate}</p>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-bold mb-2">Customer Details</h3>
          <p>{invoice.customerName}</p>
          <p className="text-gray-500">{invoice.phone}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Product</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Price</th>
                <th className="p-3">Total</th>
              </tr>
            </thead>

            <tbody>
              {invoice.products.map((product, index) => (
                <tr key={index} className="border-b">
                  <td className="p-3">{product.productName}</td>
                  <td className="p-3">{product.quantity}</td>
                  <td className="p-3">₹{product.price.toLocaleString('en-IN')}</td>
                  <td className="p-3">
                    ₹{(product.quantity * product.price).toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 text-right">
          <p className="text-gray-500">
            Payment Method: {invoice.paymentMethod}
          </p>
          <h2 className="text-2xl font-bold mt-3">
            Grand Total: ₹{grandTotal.toLocaleString('en-IN')}
          </h2>
        </div>

        <p className="text-xs text-gray-400 mt-8">
          Invoice ID: {id}
        </p>
      </div>
    </div>
  );
};

export default Invoice;
