'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiUser, FiMail, FiLock, FiHome, FiPhone, FiCheckCircle } from 'react-icons/fi';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    storeName: '',
    address: '',
    phone: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    // Redirect to the seller application page upon successful registration
    window.location.href = '/seller-application';
  };

  return (
    <div 
        className="relative min-h-screen flex items-center justify-center p-4 bg-cover bg-center"
        style={{ backgroundImage: "url('https://4kwallpapers.com/images/wallpapers/ocean-ultrawide-3840x2160-14786.jpg')" }}
    >
        <div className="absolute inset-0 bg-white/10"></div>
        <div className="relative bg-white/95 backdrop-blur-sm shadow-2xl rounded-2xl flex w-full max-w-5xl overflow-hidden">

            {/* Left Side: Benefits */}
            <div className="hidden md:flex w-full md:w-1/2 bg-gradient-to-br from-purple-600 to-pink-500 text-white p-12 flex-col justify-center">
                <h2 className="text-4xl font-bold mb-4">Mở Rộng Kinh Doanh Cùng S17</h2>
                <p className="mb-8">Gia nhập cộng đồng người bán và đưa sản phẩm của bạn đến với hàng triệu khách hàng tiềm năng.</p>
                <ul className="space-y-4">
                    <li className="flex items-center"><FiCheckCircle className="mr-3 text-lg"/> Phí hoa hồng chỉ từ 0%</li>
                    <li className="flex items-center"><FiCheckCircle className="mr-3 text-lg"/> Tiếp cận mạng lưới khách hàng rộng lớn</li>
                    <li className="flex items-center"><FiCheckCircle className="mr-3 text-lg"/> Công cụ quản lý và marketing chuyên nghiệp</li>
                    <li className="flex items-center"><FiCheckCircle className="mr-3 text-lg"/> Đội ngũ hỗ trợ người bán 24/7</li>
                </ul>
            </div>

            {/* Right Side: Form Section */}
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
                <h1 className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Đăng ký bán hàng</h1>
                <p className="text-gray-700 mb-6">Bắt đầu hành trình kinh doanh của bạn!</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative">
                            <FiUser className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-500" />
                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50/80 placeholder-gray-500 text-gray-900"
                                placeholder="Họ và tên"
                            />
                        </div>
                        <div className="relative">
                            <FiMail className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-500" />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50/80 placeholder-gray-500 text-gray-900"
                                placeholder="Email"
                            />
                        </div>
                    </div>
                    
                    <div className="relative">
                        <FiHome className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-500" />
                        <input
                            type="text"
                            name="storeName"
                            value={formData.storeName}
                            onChange={handleChange}
                            required
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50/80 placeholder-gray-500 text-gray-900"
                            placeholder="Tên cửa hàng"
                        />
                    </div>

                    <div className="relative">
                        <FiHome className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-500" />
                        <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            required
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50/80 placeholder-gray-500 text-gray-900"
                            placeholder="Địa chỉ cửa hàng"
                        />
                    </div>

                    <div className="relative">
                        <FiPhone className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-500" />
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50/80 placeholder-gray-500 text-gray-900"
                            placeholder="Số điện thoại"
                        />
                    </div>

                    <div className="relative">
                        <FiLock className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-500" />
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50/80 placeholder-gray-500 text-gray-900"
                            placeholder="Nhập mật khẩu"
                        />
                    </div>

                    <p className="text-xs text-gray-700 text-center pt-2">
                        Bằng việc đăng ký, bạn đồng ý với S17 về 
                        <Link href="#" className="text-pink-600 hover:underline font-semibold"> Điều khoản dịch vụ</Link> & 
                        <Link href="#" className="text-pink-600 hover:underline font-semibold"> Chính sách bảo mật</Link>.
                    </p>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-lg hover:opacity-90 transition-opacity shadow-lg"
                    >
                        Đăng ký và tiếp tục
                    </button>
                </form>
                
                <p className="text-center mt-6 text-gray-700">
                    Bạn đã có tài khoản? 
                    <Link href="/login" className="text-pink-600 hover:underline font-semibold"> Đăng nhập ngay</Link>
                </p>
            </div>
        </div>
    </div>
  );
};

export default RegisterPage;
