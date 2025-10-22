'use client';

import Image from 'next/image';
import { FiUser, FiMapPin, FiPackage, FiHeart, FiTag, FiBell, FiChevronRight, FiGift, FiClock } from 'react-icons/fi';

// --- MOCK DATA ---
const user = {
  name: 'Alice',
  email: 'alice@example.com',
  avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  joinDate: '2023-01-15',
};

const stats = [
    { name: 'Đơn hàng đang chờ', value: '2', icon: FiPackage, color: 'bg-blue-100 text-blue-600' },
    { name: 'Voucher của bạn', value: '5', icon: FiGift, color: 'bg-purple-100 text-purple-600' },
    { name: 'Sản phẩm yêu thích', value: '18', icon: FiHeart, color: 'bg-red-100 text-red-600' },
    { name: 'Đã xem gần đây', value: '4', icon: FiClock, color: 'bg-yellow-100 text-yellow-600' },
];

const recentOrders = [
    { id: '#S17-8652', date: '2024-07-28', total: '1.250.000đ', status: 'Đang xử lý' },
    { id: '#S17-8651', date: '2024-07-25', total: '750.000đ', status: 'Đã giao' },
    { id: '#S17-8649', date: '2024-07-22', total: '350.000đ', status: 'Đã hủy' },
];

const recentlyViewed = [
    { id: 1, name: 'Tai nghe Sony WH-1000XM5', price: '7.490.000đ', image: 'https://images.unsplash.com/photo-1626569109439-4b7854c3a7fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80' },
    { id: 2, name: 'Bàn phím cơ Keychron Q1', price: '4.200.000đ', image: 'https://images.unsplash.com/photo-1618384887928-16ec334cd959?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80' },
    { id: 3, name: 'Chuột Logitech MX Master 3S', price: '2.890.000đ', image: 'https://images.unsplash.com/photo-1628374794820-3366f04902b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80' },
];

// --- HELPER COMPONENTS ---
const StatusBadge = ({ status }: { status: string }) => {
    const statusClasses: { [key: string]: string } = {
        'Đang xử lý': 'bg-yellow-100 text-yellow-800',
        'Đã giao': 'bg-green-100 text-green-800',
        'Đã hủy': 'bg-red-100 text-red-800',
    };
    return (
        <span className={`px-3 py-1 text-xs font-bold rounded-full ${statusClasses[status] || 'bg-gray-100 text-gray-800'}`}>
            {status}
        </span>
    );
};

const StatCard = ({ item }: { item: typeof stats[0] }) => (
    <div className="bg-white p-5 rounded-xl shadow-md flex items-center space-x-4">
        <div className={`p-3 rounded-full ${item.color}`}>{<item.icon className="w-6 h-6" />}</div>
        <div>
            <p className="text-gray-500 text-sm font-medium">{item.name}</p>
            <p className="text-2xl font-bold text-gray-800">{item.value}</p>
        </div>
    </div>
);

const ProfilePage = () => {
  return (
    <div className="flex space-x-8">
      {/* Side Navigation */}
      <aside className="w-1/4 flex-shrink-0">
        <div className="bg-white p-6 rounded-xl shadow-lg h-full">
          <div className="flex flex-col items-center mb-8">
            <Image src={user.avatar} alt="Avatar" width={96} height={96} className="rounded-full object-cover mb-4 border-4 border-pink-200" />
            <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
            <p className="text-sm text-gray-500">Thành viên từ {user.joinDate}</p>
          </div>
          <nav className="space-y-3">
            {[ { label: 'Tổng quan', icon: FiUser, active: true }, { label: 'Thông tin cá nhân', icon: FiUser }, { label: 'Địa chỉ', icon: FiMapPin }, { label: 'Lịch sử đơn hàng', icon: FiPackage }, { label: 'Sản phẩm yêu thích', icon: FiHeart }, { label: 'Voucher của bạn', icon: FiTag }, { label: 'Thông báo', icon: FiBell } ].map(item => (
              <a href="#" key={item.label} className={`flex items-center px-4 py-3 rounded-lg font-semibold transition-all ${item.active ? 'bg-pink-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}`}>
                <item.icon className="w-5 h-5 mr-4" />
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="w-3/4">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Chào mừng trở lại, {user.name}!</h1>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map(item => <StatCard key={item.name} item={item} />)}
        </div>
        
        <div className="flex space-x-8">
            {/* Recent Orders */}
            <div className="w-2/3">
                <div className="bg-white p-6 rounded-xl shadow-lg h-full">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-gray-800">Đơn hàng gần đây</h3>
                        <a href="#" className="text-sm font-semibold text-pink-500 hover:underline flex items-center">Xem tất cả <FiChevronRight className="ml-1"/></a>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-gray-500 text-sm font-semibold">
                                    <th className="py-3 px-4">Mã đơn</th>
                                    <th className="py-3 px-4">Ngày mua</th>
                                    <th className="py-3 px-4">Tổng tiền</th>
                                    <th className="py-3 px-4 text-right">Trạng thái</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentOrders.map(order => (
                                <tr key={order.id} className="border-t border-gray-100 hover:bg-gray-50">
                                    <td className="py-3 px-4 font-semibold text-gray-700">{order.id}</td>
                                    <td className="py-3 px-4 text-gray-600">{order.date}</td>
                                    <td className="py-3 px-4 text-gray-800 font-bold">{order.total}</td>
                                    <td className="py-3 px-4 text-right"><StatusBadge status={order.status} /></td>
                                </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Recently Viewed */}
            <div className="w-1/3">
                <div className="bg-white p-6 rounded-xl shadow-lg h-full">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Sản phẩm đã xem</h3>
                    <div className="space-y-4">
                        {recentlyViewed.map(item => (
                            <a href="#" key={item.id} className="flex items-center space-x-4 p-2 rounded-lg hover:bg-gray-100 transition-all">
                                <Image src={item.image} alt={item.name} width={64} height={64} className="rounded-lg object-cover" />
                                <div>
                                    <p className="font-semibold text-gray-800 text-sm">{item.name}</p>
                                    <p className="text-pink-500 font-bold text-sm">{item.price}</p>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;
