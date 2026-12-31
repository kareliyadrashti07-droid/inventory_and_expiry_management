
import { Outlet, NavLink, useNavigate } from 'react-router-dom';

import {
  LayoutDashboard,
  Package,
  Tags,
  Users,
  Truck,
  UserRound,
  ShoppingCart,
  Receipt,
  BarChart3,
  AlertTriangle,
  LogOut,
  Bell,
  Menu,
  X
} from 'lucide-react';

import { useState } from 'react';

function AdminLayout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/admin/dashboard',
      icon: LayoutDashboard
    },
    {
      name: 'Products',
      path: '/admin/products',
      icon: Package
    },
    {
      name: 'Categories',
      path: '/admin/categories',
      icon: Tags
    },
    {
      name: 'Staff',
      path: '/admin/staff',
      icon: Users
    },
    {
      name: 'Suppliers',
      path: '/admin/suppliers',
      icon: Truck
    },
    {
      name: 'Customers',
      path: '/admin/customers',
      icon: UserRound
    },
    {
      name: 'Purchases',
      path: '/admin/purchases',
      icon: ShoppingCart
    },
    {
      name: 'Sales',
      path: '/admin/sales',
      icon: Receipt
    },
    {
      name: 'Reports',
      path: '/admin/reports',
      icon: BarChart3
    },
    {
      name: 'Low Stock Alerts',
      path: '/admin/alerts/low-stock',
      icon: AlertTriangle
    },
    {
      name: 'Expiry Alerts',
      path: '/admin/alerts/expiry',
      icon: AlertTriangle
    }
  ];

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* Sidebar */}

      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-slate-900 text-white transition-all duration-300`}
      >

        <div className="flex items-center justify-center h-20 border-b border-slate-700">

          <Package size={28} className="text-blue-400" />

          {sidebarOpen && (
            <h2 className="ml-3 font-bold text-lg">
              InventoryPro
            </h2>
          )}

        </div>
          
        <nav className="p-4 space-y-2">

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                title={sidebarOpen ? '' : item.name}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-lg transition ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`
                }
              >

                <Icon size={20} />

                {sidebarOpen && (
                  <span>{item.name}</span>
                )}

              </NavLink>
            );
          })}

        </nav>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 p-4 m-4 text-red-400 hover:bg-slate-800 rounded-lg"
        >
          <LogOut size={20} />
          {sidebarOpen && 'Logout'}
        </button>

      </aside>

      {/* Main Content */}

      <div className="flex-1 min-w-0">

        {/* Navbar */}

        <header className="bg-white shadow-sm h-20 flex items-center justify-between px-6">

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-slate-700"
          >
            <Menu size={24} />
          </button>

          <div className="flex items-center gap-5">

            <button className="relative text-slate-600">
              <Bell size={22} />
              <span className="absolute -top-1 -right-1 bg-red-500 w-2 h-2 rounded-full"></span>
            </button>

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold">
                A
              </div>

              <div>
                <p className="font-semibold text-sm">
                  Admin
                </p>
                <p className="text-xs text-slate-500">
                  Administrator
                </p>
              </div>

            </div>

          </div>

        </header>

        {/* Page Content */}

        <main className="p-6">

          <Outlet />

        </main>

      </div>

    </div>
  );
}

export default AdminLayout;
