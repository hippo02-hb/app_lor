'use client';

import Image from 'next/image';
import { FiPlus, FiEdit, FiTrash2, FiSearch } from 'react-icons/fi';

// Mock data for products
const products = [
  { id: 1, name: 'Áo thun tay lỡ', imageUrl: 'https://via.placeholder.com/80x80.png?text=Ao+Thun', price: 250000, stock: 120, status: 'Đang bán' },
  { id: 2, name: 'Laptop Gaming 2024', imageUrl: 'https://via.placeholder.com/80x80.png?text=Laptop', price: 25000000, stock: 15, status: 'Đang bán' },
  { id: 3, name: 'Đồng hồ thông minh', imageUrl: 'https://via.placeholder.com/80x80.png?text=Watch', price: 5000000, stock: 30, status: 'Hết hàng' },
  { id: 4, name: 'Giày thể thao', imageUrl: 'https://via.placeholder.com/80x80.png?text=Sneaker', price: 1200000, stock: 75, status: 'Đang bán' },
  { id: 5, name: 'Bàn phím cơ', imageUrl: 'https://via.placeholder.com/80x80.png?text=Keyboard', price: 2500000, stock: 0, status: 'Hết hàng' },
];

const ProductsPage = () => {
  const getStatusClass = (status: string) => {
    return status === 'Đang bán' ? 'bg-green-200 text-green-900' : 'bg-red-200 text-red-900';
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 md:mb-0">Danh sách Sản phẩm</h2>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <FiSearch className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-400" />
            <input type="text" placeholder="Tìm sản phẩm..." className="pl-10 pr-4 py-2 border rounded-lg"/>
          </div>
          <button className="flex items-center bg-pink-500 text-white py-2 px-4 rounded-lg hover:bg-pink-600 font-semibold">
            <FiPlus className="mr-2" /> Thêm sản phẩm
          </button>
        </div>
      </div>

      {/* Products Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-gray-600">
              <th className="py-3 px-4">Sản phẩm</th>
              <th className="py-3 px-4">Giá</th>
              <th className="py-3 px-4">Tồn kho</th>
              <th className="py-3 px-4">Trạng thái</th>
              <th className="py-3 px-4 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4 flex items-center">
                  <Image src={product.imageUrl} alt={product.name} width={48} height={48} className="object-cover rounded-md mr-4"/>
                  <span className="font-semibold text-gray-800">{product.name}</span>
                </td>
                <td className="py-3 px-4 text-gray-800 font-medium">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}</td>
                <td className="py-3 px-4 text-gray-800 font-medium">{product.stock}</td>
                <td className="py-3 px-4">
                  <span className={`px-3 py-1 text-sm font-bold rounded-full ${getStatusClass(product.status)}`}>
                    {product.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <button className="text-gray-500 hover:text-blue-500 p-2">
                    <FiEdit size={18}/>
                  </button>
                  <button className="text-gray-500 hover:text-red-500 p-2">
                    <FiTrash2 size={18}/>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductsPage;
