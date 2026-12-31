
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Package } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();

  // Temporary sample product data
  const product = {
    id: 1,
    productName: 'Laptop',
    productCode: 'PRD001',
    category: 'Electronics',
    purchasePrice: 40000,
    sellingPrice: 45000,
    quantity: 15,
    minStockLevel: 5,
    manufacturingDate: '2026-01-10',
    expiryDate: '2028-01-10',
    status: 'Active',
  };

  return (
    <div className="p-6">
      <Link
        to="/staff/products"
        className="flex items-center gap-2 text-blue-600 mb-5"
      >
        <ArrowLeft size={18} />
        Back to Products
      </Link>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <Package size={30} className="text-blue-600" />
          <div>
            <h1 className="text-2xl font-bold">Product Details</h1>
            <p className="text-gray-500">
              Product information and stock details
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <p className="text-gray-500 text-sm">Product Name</p>
            <p className="font-semibold">{product.productName}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Product Code</p>
            <p className="font-semibold">{product.productCode}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Category</p>
            <p className="font-semibold">{product.category}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Purchase Price</p>
            <p className="font-semibold">₹{product.purchasePrice}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Selling Price</p>
            <p className="font-semibold">₹{product.sellingPrice}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Available Quantity</p>
            <p className="font-semibold">{product.quantity}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Minimum Stock Level</p>
            <p className="font-semibold">{product.minStockLevel}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Manufacturing Date</p>
            <p className="font-semibold">{product.manufacturingDate}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Expiry Date</p>
            <p className="font-semibold">{product.expiryDate}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Status</p>
            <span className="inline-block bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
              {product.status}
            </span>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-6">
          Product ID: {id}
        </p>
      </div>
    </div>
  );
};

export default ProductDetails;
