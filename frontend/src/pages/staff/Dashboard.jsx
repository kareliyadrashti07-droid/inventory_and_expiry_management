
import {
  Package,
  ShoppingCart,
  AlertTriangle,
  Users
} from 'lucide-react';

function StaffDashboard() {

  const cards = [
    {
      title: 'Available Products',
      value: '250',
      icon: Package,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'My Total Sales',
      value: '45',
      icon: ShoppingCart,
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'Low Stock Products',
      value: '12',
      icon: AlertTriangle,
      color: 'bg-orange-100 text-orange-600'
    },
    {
      title: 'Total Customers',
      value: '80',
      icon: Users,
      color: 'bg-purple-100 text-purple-600'
    }
  ];

  return (

    <div>

      <h1 className="text-2xl font-bold text-slate-800">
        Staff Dashboard
      </h1>

      <p className="text-slate-500 mt-2 mb-6">
        Welcome! Here is your daily work overview.
      </p>

      {/* Dashboard Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        {cards.map((card) => {

          const Icon = card.icon;

          return (

            <div
              key={card.title}
              className="bg-white p-5 rounded-xl shadow-sm flex items-center justify-between"
            >

              <div>

                <p className="text-sm text-slate-500">
                  {card.title}
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  {card.value}
                </h2>

              </div>

              <div className={`p-3 rounded-xl ${card.color}`}>
                <Icon size={25} />
              </div>

            </div>

          );

        })}

      </div>

      {/* Recent Activity */}

      <div className="bg-white mt-8 p-6 rounded-xl shadow-sm">

        <h2 className="text-lg font-bold mb-4">
          Quick Information
        </h2>

        <div className="space-y-4">

          <div className="flex items-center gap-3 border-b pb-3">
            <Package className="text-blue-600" />
            <p className="text-slate-600">
              Check available products before creating sales.
            </p>
          </div>

          <div className="flex items-center gap-3 border-b pb-3">
            <AlertTriangle className="text-orange-500" />
            <p className="text-slate-600">
              Check low-stock and expiry alerts regularly.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <ShoppingCart className="text-green-600" />
            <p className="text-slate-600">
              Create sales and check your sales history.
            </p>
          </div>

        </div>

      </div>

    </div>

  );

}

export default StaffDashboard;
