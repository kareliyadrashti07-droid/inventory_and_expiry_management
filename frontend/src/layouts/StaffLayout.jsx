
import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';

import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingCart,
  History,
  AlertTriangle,
  UserCircle,
  LogOut,
  Bell,
  Menu
} from 'lucide-react';

function StaffLayout() {

  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/staff/dashboard',
      icon: LayoutDashboard
    },
    {
      name: 'Products',
      path: '/staff/products',
      icon: Package
    },
    {
      name: 'Customers',
      path: '/staff/customers',
      icon: Users
    },
    {
      name: 'Create Sale',
      path: '/staff/sales/create',
      icon: ShoppingCart
    },
    {
      name: 'Sales History',
      path: '/staff/sales/history',
      icon: History
    },
    {
      name: 'Low Stock',
      path: '/staff/alerts/low-stock',
      icon: AlertTriangle
    },
    {
      name: 'Expiry Alerts',
      path: '/staff/alerts/expiry',
      icon: AlertTriangle
    },
    {
      name: 'My Profile',
      path: '/staff/profile',
      icon: UserCircle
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

        <div className="h-20 flex items-center justify-center border-b border-slate-700">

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

        <header className="h-20 bg-white shadow-sm flex items-center justify-between px-6">

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu size={24} />
          </button>

          <div className="flex items-center gap-5">

            <button className="relative">
              <Bell size={22} />

              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold">
                S
              </div>

              <div>
                <p className="text-sm font-semibold">
                  Staff Member
                </p>

                <p className="text-xs text-slate-500">
                  Staff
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

export default StaffLayout;
