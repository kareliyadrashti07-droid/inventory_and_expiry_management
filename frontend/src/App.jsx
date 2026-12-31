
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Authentication
import Login from './pages/auth/Login';

// Layouts
import AdminLayout from './layouts/AdminLayout';
import StaffLayout from './layouts/StaffLayout';

// Admin Dashboard
import AdminDashboard from './pages/admin/Dashboard';

// Admin Products
import ProductList from './pages/admin/products/ProductList';
import AddProduct from './pages/admin/products/AddProduct';
import EditProduct from './pages/admin/products/EditProduct';

// Admin Categories
import CategoryList from './pages/admin/categories/CategoryList';
import AddCategory from './pages/admin/categories/AddCategory';
import EditCategory from './pages/admin/categories/EditCategory';

// Admin Staff
import StaffList from './pages/admin/users/StaffList';
import AddStaff from './pages/admin/users/AddStaff';
import EditStaff from './pages/admin/users/EditStaff';

// Admin Suppliers
import SupplierList from './pages/admin/suppliers/SupplierList';
import AddSupplier from './pages/admin/suppliers/AddSupplier';
import EditSupplier from './pages/admin/suppliers/EditSupplier';

// Admin Customers
import CustomerList from "./pages/admin/customers/CustomerList";
import AddCustomer from "./pages/admin/customers/AddCustomer";
import EditCustomer from "./pages/admin/customers/EditCustomer";

// Admin Purchases
import PurchaseList from './pages/admin/purchases/PurchaseList';
import CreatePurchase from './pages/admin/purchases/CreatePurchase';
import PurchaseDetails from './pages/admin/purchases/PurchaseDetails';

// Admin Sales
import SalesList from './pages/admin/sales/SalesList';
import SalesDetails from './pages/admin/sales/SalesDetails';

// Admin Reports
import SalesReport from './pages/admin/reports/SalesReport';
import PurchaseReport from './pages/admin/reports/PurchaseReport';
import StockReport from './pages/admin/reports/StockReport';

// Admin Alerts
import AdminLowStock from './pages/admin/alerts/LowStock';
import AdminExpiryAlerts from './pages/admin/alerts/ExpiryAlerts';

// Staff Dashboard
import StaffDashboard from './pages/staff/Dashboard';

// Staff Products
import StaffProductList from './pages/staff/products/ProductList';
import StaffProductDetails from './pages/staff/products/ProductDetails';

// Staff Customers
import StaffCustomerList from './pages/staff/customers/CustomerList';
import StaffAddCustomer from './pages/staff/customers/AddCustomer';

// Staff Sales
import CreateSale from './pages/staff/sales/CreateSale';
import SalesHistory from './pages/staff/sales/SalesHistory';
import Invoice from './pages/staff/sales/Invoice';

// Staff Alerts
import StaffLowStock from './pages/staff/alerts/LowStock';
import StaffExpiryAlerts from './pages/staff/alerts/ExpiryAlerts';

// Staff Profile
import StaffProfile from './pages/staff/Profile';

const App = () => {
  return (
    <Routes>

      {/* Login */}
      <Route path="/login" element={<Login />} />

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />

        {/* Products */}
        <Route path="products" element={<ProductList />} />
        <Route path="products/add" element={<AddProduct />} />
        <Route path="products/edit/:id" element={<EditProduct />} />

        {/* Categories */}
        <Route path="categories" element={<CategoryList />} />
        <Route path="categories/add" element={<AddCategory />} />
        <Route path="categories/edit/:id" element={<EditCategory />} />

        {/* Staff Management */}
        <Route path="staff" element={<StaffList />} />
        <Route path="staff/add" element={<AddStaff />} />
        <Route path="staff/edit/:id" element={<EditStaff />} />

        {/* Suppliers */}
        <Route path="suppliers" element={<SupplierList />} />
        <Route path="suppliers/add" element={<AddSupplier />} />
        <Route path="suppliers/edit/:id" element={<EditSupplier />} />

        {/* Customers */}
        <Route path="customers" element={<CustomerList />} />
        <Route path="customers/add" element={<AddCustomer />} />
        <Route path="customers/edit/:id" element={<EditCustomer />} />

        {/* Purchases */}
        <Route path="purchases" element={<PurchaseList />} />
        <Route path="purchases/create" element={<CreatePurchase />} />
        <Route path="purchases/:id" element={<PurchaseDetails />} />

        {/* Sales */}
        <Route path="sales" element={<SalesList />} />
        <Route path="sales/:id" element={<SalesDetails />} />

        {/* Reports */}
        <Route path="reports/sales" element={<SalesReport />} />
        <Route path="reports/purchases" element={<PurchaseReport />} />
        <Route path="reports/stock" element={<StockReport />} />

        {/* Alerts */}
        <Route path="alerts/low-stock" element={<AdminLowStock />} />
        <Route path="alerts/expiry" element={<AdminExpiryAlerts />} />
      </Route>

      {/* Staff Routes */}
      <Route path="/staff" element={<StaffLayout />}>
        <Route path="dashboard" element={<StaffDashboard />} />

        {/* Products */}
        <Route path="products" element={<StaffProductList />} />
        <Route path="products/:id" element={<StaffProductDetails />} />

        {/* Customers */}
        <Route path="customers" element={<StaffCustomerList />} />
        <Route path="customers/add" element={<StaffAddCustomer />} />

        {/* Sales */}
        <Route path="sales/create" element={<CreateSale />} />
        <Route path="sales/history" element={<SalesHistory />} />
        <Route path="sales/invoice/:id" element={<Invoice />} />

        {/* Alerts */}
        <Route path="alerts/low-stock" element={<StaffLowStock />} />
        <Route path="alerts/expiry" element={<StaffExpiryAlerts />} />

        {/* Profile */}
        <Route path="profile" element={<StaffProfile />} />
      </Route>

      {/* Default Routes */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />

    </Routes>
  );
};

export default App;
