'use client';

import { FiShoppingCart, FiUsers, FiBarChart2, FiPackage } from 'react-icons/fi';

// Mock Data for this page
const stats = [
  { name: 'Tổng doanh thu', value: '120.000.000đ', icon: FiBarChart2, color: 'text-green-500' },
  { name: 'Đơn hàng mới', value: '45', icon: FiShoppingCart, color: 'text-blue-500' },
  { name: 'Sản phẩm', value: '112', icon: FiPackage, color: 'text-purple-500' },
  { name: 'Khách hàng', value: '1,200', icon: FiUsers, color: 'text-pink-500' },
];

const recentOrders = [
  { id: '#12345', customer: 'Nguyễn Thị Lan', total: '1.250.000đ', status: 'Đang xử lý' },
  { id: '#12344', customer: 'Trần Văn An', total: '850.000đ', status: 'Đã giao' },
  { id: '#12343', customer: 'Lê Hoàng', total: '2.500.000đ', status: 'Đã giao' },
  { id: '#12342', customer: 'Phạm Thị Bích', total: '450.000đ', status: 'Đã hủy' },
];

const DashboardOverviewPage = () => {
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Đang xử lý': return 'bg-yellow-200 text-yellow-900';
      case 'Đã giao': return 'bg-green-200 text-green-900';
      case 'Đã hủy': return 'bg-red-200 text-red-900';
      default: return 'bg-gray-200 text-gray-900';
    }
  };

  return (
    <div>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map(stat => (
          <div key={stat.name} className="bg-white p-6 rounded-lg shadow-lg flex items-center transition-transform transform hover:-translate-y-1">
            <stat.icon className={`w-12 h-12 mr-6 ${stat.color}`} />
            <div>
              <p className="text-sm text-gray-500">{stat.name}</p>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Đơn hàng gần đây</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200 text-gray-600">
                <th className="py-3 px-4 font-semibold">Mã đơn</th>
                <th className="py-3 px-4 font-semibold">Khách hàng</th>
                <th className="py-3 px-4 font-semibold">Tổng tiền</th>
                <th className="py-3 px-4 font-semibold">Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-3 px-4 font-semibold text-pink-500 cursor-pointer hover:underline">{order.id}</td>
                  <td className="py-3 px-4 text-gray-800 font-medium">{order.customer}</td>
                  <td className="py-3 px-4 text-gray-800 font-medium">{order.total}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${getStatusClass(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverviewPage;
