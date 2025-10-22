'use client';

import { FiSearch, FiChevronDown } from 'react-icons/fi';

// Mock data for orders
const orders = [
  { id: '#12345', customer: 'Nguyễn Thị Lan', date: '2024-07-28', total: '1.250.000đ', status: 'Đang xử lý' },
  { id: '#12344', customer: 'Trần Văn An', date: '2024-07-27', total: '850.000đ', status: 'Đã giao' },
  { id: '#12343', customer: 'Lê Hoàng', date: '2024-07-27', total: '2.500.000đ', status: 'Đã giao' },
  { id: '#12342', customer: 'Phạm Thị Bích', date: '2024-07-26', total: '450.000đ', status: 'Đã hủy' },
  { id: '#12341', customer: 'Võ Minh Tuấn', date: '2024-07-25', total: '3.150.000đ', status: 'Đã giao' },
  { id: '#12340', customer: 'Đặng Thị Thu', date: '2024-07-25', total: '780.000đ', status: 'Đang xử lý' },
];

const OrdersPage = () => {
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Đang xử lý': return 'bg-yellow-200 text-yellow-900';
      case 'Đã giao': return 'bg-green-200 text-green-900';
      case 'Đã hủy': return 'bg-red-200 text-red-900';
      default: return 'bg-gray-200 text-gray-900';
    }
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 md:mb-0">Danh sách Đơn hàng</h2>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <FiSearch className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-400" />
            <input type="text" placeholder="Tìm đơn hàng..." className="pl-10 pr-4 py-2 border rounded-lg"/>
          </div>
          <button className="flex items-center border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50">
            Lọc theo trạng thái <FiChevronDown className="ml-2" />
          </button>
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-gray-600">
              <th className="py-3 px-4">Mã đơn</th>
              <th className="py-3 px-4">Khách hàng</th>
              <th className="py-3 px-4">Ngày đặt</th>
              <th className="py-3 px-4">Tổng tiền</th>
              <th className="py-3 px-4">Trạng thái</th>
              <th className="py-3 px-4 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4 font-semibold text-pink-500 cursor-pointer hover:underline">{order.id}</td>
                <td className="py-3 px-4 text-gray-800 font-medium">{order.customer}</td>
                <td className="py-3 px-4 text-gray-800 font-medium">{order.date}</td>
                <td className="py-3 px-4 text-gray-800 font-medium">{order.total}</td>
                <td className="py-3 px-4">
                  <span className={`px-3 py-1 text-sm font-bold rounded-full ${getStatusClass(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <button className="text-gray-500 hover:text-blue-500 p-2">Xem chi tiết</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersPage;
