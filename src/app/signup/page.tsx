'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FiArrowRight, FiUser, FiMail, FiLock, FiCheckCircle } from 'react-icons/fi';

const SignupPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Mật khẩu không khớp!');
      return;
    }
    console.log('Signup successful for:', email);
    setError('');
    router.push('/profile');
  };

  return (
    <div 
        className="relative min-h-screen flex items-center justify-center p-4 bg-cover bg-center"
        style={{ backgroundImage: "url('https://24hstore.vn/upload_images/images/Hinh-nen-phong-canh-thien-nhien-dep/hinh_nen_phong_canh_thien_nhien_3D_(8).jpg')" }}
    >
      <div className="absolute inset-0 bg-white/10"></div>
      <div className="relative bg-white/95 backdrop-blur-sm shadow-2xl rounded-2xl flex w-full max-w-5xl overflow-hidden">
        {/* Left Side: Benefits */}
        <div className="hidden md:flex w-full md:w-1/2 bg-gradient-to-br from-purple-600 to-pink-500 text-white p-12 flex-col justify-center">
            <h2 className="text-4xl font-bold mb-4">Trải nghiệm mua sắm tuyệt vời</h2>
            <p className="mb-8">Tham gia cùng hàng triệu người dùng và khám phá thế giới mua sắm trong tầm tay.</p>
            <ul className="space-y-4">
                <li className="flex items-center"><FiCheckCircle className="mr-3 text-lg"/> Ưu đãi độc quyền mỗi ngày</li>
                <li className="flex items-center"><FiCheckCircle className="mr-3 text-lg"/> Giao hàng siêu tốc toàn quốc</li>
                <li className="flex items-center"><FiCheckCircle className="mr-3 text-lg"/> Thanh toán an toàn, bảo mật</li>
                <li className="flex items-center"><FiCheckCircle className="mr-3 text-lg"/> Hỗ trợ khách hàng 24/7</li>
            </ul>
        </div>

        {/* Right Side: Form Section */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
            <h1 className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Tạo tài khoản</h1>
            <p className="text-gray-700 mb-6">Bắt đầu hành trình mua sắm của bạn!</p>

            {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-center">{error}</p>}

            <form onSubmit={handleSignup} className="space-y-5">
                <div className="relative">
                    <FiUser className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-500" />
                    <input 
                      type="text" 
                      placeholder="Họ và tên"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50/80 placeholder-gray-500 text-gray-900" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                </div>
                <div className="relative">
                    <FiMail className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-500" />
                    <input 
                      type="email" 
                      placeholder="Nhập email của bạn"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50/80 placeholder-gray-500 text-gray-900" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                </div>
                <div className="relative">
                    <FiLock className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-500" />
                    <input 
                      type="password" 
                      placeholder="Nhập mật khẩu"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50/80 placeholder-gray-500 text-gray-900" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                </div>
                <div className="relative">
                    <FiLock className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-500" />
                    <input 
                      type="password" 
                      placeholder="Nhập lại mật khẩu"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50/80 placeholder-gray-500 text-gray-900" 
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                </div>
                <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-lg hover:opacity-90 transition-opacity shadow-lg">Đăng ký</button>
            </form>

            <p className="text-center mt-6 text-gray-700">
                Đã có tài khoản? <Link href="/login" className="text-pink-600 hover:underline font-semibold">Đăng nhập ngay</Link>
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

export default SignupPage;
