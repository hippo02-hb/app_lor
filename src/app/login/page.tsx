'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';

// Demo accounts are now in note.txt
const adminAccount = {
  email: 'admin@shop.com',
  password: 'password123',
};

const customerAccount = {
    email: 'khachhang@demo.com',
    password: 'password123',
}

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (email === adminAccount.email && password === adminAccount.password) {
      router.push('/dashboard');
    } else if (email === customerAccount.email && password === customerAccount.password) {
      router.push('/profile');
    } else {
      // For this demo, any other valid login is treated as a customer
      console.log("Login attempt with:", email);
      router.push('/profile'); 
    }
  };

  return (
    <div 
      className="relative min-h-screen flex items-center justify-center p-4 bg-cover bg-center"
      style={{ backgroundImage: "url('https://hoanghamobile.com/tin-tuc/wp-content/uploads/2024/10/tai-anh-phong-canh-dep-14.jpg')" }}
    >
      <div className="absolute inset-0 bg-white/10"></div>
      <div className="relative bg-white/95 backdrop-blur-sm shadow-2xl rounded-2xl flex w-full max-w-5xl overflow-hidden">
        
        {/* Left Side: Welcome Banner */}
        <div className="hidden md:flex w-full md:w-1/2 bg-gradient-to-br from-purple-600 to-pink-500 text-white p-12 flex-col justify-center">
            <h2 className="text-4xl font-bold mb-4">Chào mừng đến với S17</h2>
            <p className="mb-8">Sàn thương mại điện tử uy tín hàng đầu, mang đến trải nghiệm mua sắm tuyệt vời.</p>
            <ul className="space-y-4">
                <li className="flex items-center"><FiCheckCircle className="mr-3 text-lg"/> Miễn phí vận chuyển toàn quốc</li>
                <li className="flex items-center"><FiCheckCircle className="mr-3 text-lg"/> Hoàn tiền 100% nếu hàng lỗi</li>
                <li className="flex items-center"><FiCheckCircle className="mr-3 text-lg"/> Hỗ trợ khách hàng 24/7</li>
            </ul>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Đăng nhập</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Google Sign-in */}
            <button
              type="button"
              className="w-full flex items-center justify-center py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition-all"
            >
              <FcGoogle className="w-6 h-6 mr-3" />
              <span className="font-semibold text-gray-800">Đăng nhập bằng Google</span>
            </button>

            <div className="relative flex items-center">
              <div className="flex-grow border-t border-gray-300"></div>
              <span className="flex-shrink mx-4 text-gray-500">hoặc</span>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>

            {/* Email Input */}
            <div className="relative">
              <FiMail className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-900 placeholder-gray-700 bg-gray-50/80"
                placeholder="Email"
              />
            </div>

            {/* Password Input */}
            <div className="relative">
              <FiLock className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-900 placeholder-gray-700 bg-gray-50/80"
                placeholder="Mật khẩu"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 -translate-y-1/2 right-3 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            <div className="flex justify-end">
              <Link href="#" className="text-sm text-pink-600 hover:underline font-semibold">Quên mật khẩu?</Link>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-lg hover:opacity-90 transition-opacity shadow-lg"
            >
              Đăng nhập
            </button>
          </form>
          
          <p className="text-center text-gray-700 mt-6">
            Bạn là khách hàng mới? 
            <Link href="/signup" className="text-pink-600 hover:underline font-semibold"> Tạo tài khoản ngay</Link>
          </p>

          <div className="flex-grow"></div>

          {/* Seller CTA */}
          <div className="mt-6 p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white text-center shadow-lg">
            <h3 className="font-bold">Bạn muốn bán hàng?</h3>
            <p className="text-sm mb-3">Mở gian hàng và tiếp cận hàng ngàn khách hàng.</p>
            <Link 
              href="/register"
              className="inline-flex items-center justify-center bg-white text-purple-600 font-bold py-2 px-4 rounded-full hover:bg-gray-100 transition-transform transform hover:scale-105 shadow-md"
            >
              <FiArrowRight className="mr-2"/> Trở thành người bán S17
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
