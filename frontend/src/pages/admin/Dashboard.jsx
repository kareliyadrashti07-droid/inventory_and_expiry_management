
import {
  Package,
  ShoppingCart,
  AlertTriangle,
  Users
} from 'lucide-react';

function Dashboard() {

  const cards = [
    {
      title: 'Total Products',
      value: '250',
      icon: Package,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Total Sales',
      value: '120',
      icon: ShoppingCart,
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'Low Stock',
      value: '15',
      icon: AlertTriangle,
      color: 'bg-orange-100 text-orange-600'
    },
    {
      title: 'Total Staff',
      value: '8',
      icon: Users,
      color: 'bg-purple-100 text-purple-600'
    }
  ];

  return (
    <div>

      <h1 className="text-2xl font-bold text-slate-800">
        Admin Dashboard
      </h1>

      <p className="text-slate-500 mt-2 mb-6">
        Welcome to Inventory & Expiry Management System.
      </p>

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

    </div>
  );
}

export default Dashboard;
