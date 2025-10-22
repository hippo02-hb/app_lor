'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FiSave, FiCamera } from 'react-icons/fi';

const SettingsPage = () => {
  const [shopName, setShopName] = useState('Chín Hổ Mang');
  const [shopDescription, setShopDescription] = useState('Chuyên cung cấp các sản phẩm độc đáo, hiếm có và chất lượng cao. Phong cách mạnh mẽ, quyết đoán.');
  const [shopAddress, setShopAddress] = useState('123 Đường ABC, Quận 1, TP. Hồ Chí Minh');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle save settings logic
    console.log({ shopName, shopDescription, shopAddress });
    alert('Đã lưu thay đổi!');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">

      {/* Left Column: Profile Card */}
      <div className="lg:col-span-1">
        <div className="bg-white p-6 rounded-lg shadow-lg text-center">
          <div className="relative w-32 h-32 mx-auto mb-4">
            <Image 
              src="https://img.freepik.com/free-vector/hand-drawn-cobra-illustration_23-2149221189.jpg" 
              alt="Shop Avatar" 
              width={128}
              height={128}
              className="w-full h-full rounded-full object-cover shadow-md"
            />
            <button className="absolute bottom-0 right-0 bg-pink-500 text-white p-2 rounded-full hover:bg-pink-600">
              <FiCamera />
            </button>
          </div>
          <h2 className="text-xl font-bold text-gray-800">{shopName}</h2>
          <p className="text-gray-700 font-medium">Người bán chuyên nghiệp</p>
        </div>
      </div>

      {/* Right Column: Settings Form */}
      <div className="lg:col-span-2">
        <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Cài đặt Cửa hàng</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="shopName" className="block text-sm font-medium text-gray-700 mb-1">Tên cửa hàng</label>
              <input
                type="text"
                id="shopName"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-800"
              />
            </div>

            <div>
              <label htmlFor="shopDescription" className="block text-sm font-medium text-gray-700 mb-1">Mô tả cửa hàng</label>
              <textarea
                id="shopDescription"
                rows={4}
                value={shopDescription}
                onChange={(e) => setShopDescription(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-800"
              ></textarea>
            </div>

            <div>
              <label htmlFor="shopAddress" className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ</label>
              <input
                type="text"
                id="shopAddress"
                value={shopAddress}
                onChange={(e) => setShopAddress(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-800"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="flex items-center bg-pink-500 text-white py-2 px-6 rounded-lg hover:bg-pink-600 font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                <FiSave className="mr-2" /> Lưu thay đổi
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
