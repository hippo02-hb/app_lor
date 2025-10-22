'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiTrash2, FiShoppingBag, FiCreditCard } from 'react-icons/fi';

const initialCartItems = [
  { id: 1, name: 'Áo thun tay lỡ Graphic', category: 'Thời trang', price: 350000, quantity: 2, imageUrl: 'https://via.placeholder.com/150x150.png?text=Ao+Thun' },
  { id: 7, name: 'Bàn phím cơ RGB', category: 'Điện tử', price: 2300000, quantity: 1, imageUrl: 'https://via.placeholder.com/150x150.png?text=Keyboard' },
];

const CartPage = () => {
  const [cartItems, setCartItems] = useState(initialCartItems.map(item => ({ ...item, priceDisplay: item.price.toLocaleString('vi-VN') + 'đ' })));

  const handleQuantityChange = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item => item.id === id ? { ...item, quantity: newQuantity } : item));
  };

  const handleRemove = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 30000; // Example shipping cost
  const total = subtotal + shipping;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        {/* Page Header */}
        <h1 className="text-4xl font-bold text-gray-800 mb-10 text-center">Giỏ hàng của bạn</h1>

        {cartItems.length === 0 ? (
          // Empty Cart State
          <div className="text-center bg-white p-12 rounded-lg shadow-md">
            <FiShoppingBag className="mx-auto text-gray-300 text-6xl mb-4" />
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Giỏ hàng đang trống</h2>
            <p className="text-gray-600 mb-6">Hãy quay lại cửa hàng để lựa chọn những sản phẩm bạn yêu thích nhé!</p>
            <Link href="/shop">
              <button className="inline-flex items-center justify-center bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-6 rounded-full transition-colors shadow-lg">
                Quay lại cửa hàng
              </button>
            </Link>
          </div>
        ) : (
          // Cart Content
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Cart Items List */}
            <div className="w-full lg:w-2/3">
              <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
                {cartItems.map(item => (
                  <div key={item.id} className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-200 pb-6 last:border-b-0">
                    <div className="flex items-center mb-4 sm:mb-0">
                      <Image src={item.imageUrl} alt={item.name} width={100} height={100} className="rounded-lg shadow-md" />
                      <div className="ml-4">
                        <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
                        <p className="text-gray-500 text-sm">{item.category}</p>
                        <p className="font-semibold text-pink-500 mt-1">{item.priceDisplay}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)} className="px-3 py-1 text-lg font-semibold text-gray-700">-</button>
                        <span className="px-4 py-1 text-gray-800">{item.quantity}</span>
                        <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)} className="px-3 py-1 text-lg font-semibold text-gray-700">+</button>
                      </div>
                      <button onClick={() => handleRemove(item.id)} className="p-2 text-gray-500 hover:text-red-600 transition-colors">
                        <FiTrash2 size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-1/3">
              <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
                <h2 className="text-2xl font-bold text-gray-800 border-b border-gray-200 pb-4 mb-4">Tóm tắt đơn hàng</h2>
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-700">
                    <span>Tạm tính</span>
                    <span className="font-semibold">{subtotal.toLocaleString('vi-VN')}đ</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Phí vận chuyển</span>
                    <span className="font-semibold">{shipping.toLocaleString('vi-VN')}đ</span>
                  </div>
                </div>
                <div className="flex justify-between font-bold text-xl text-gray-800 border-t border-gray-200 mt-4 pt-4">
                  <span>Tổng cộng</span>
                  <span>{total.toLocaleString('vi-VN')}đ</span>
                </div>
                <button className="mt-6 w-full flex items-center justify-center bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold py-3 rounded-lg hover:opacity-90 transition-opacity shadow-lg">
                  <FiCreditCard className="mr-2"/> Tiến hành thanh toán
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
