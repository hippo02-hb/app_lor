'use client';

import Link from 'next/link';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-800 pt-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Us */}
          <div>
            <h3 className="font-bold text-lg mb-4">Về S17</h3>
            <p className="text-gray-500">
              S17 là nền tảng thương mại điện tử hàng đầu, mang đến cho bạn trải nghiệm mua sắm tuyệt vời.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Liên kết nhanh</h3>
            <ul className="space-y-2 text-gray-500">
              <li><Link href="/" className="hover:text-pink-400 transition">Trang chủ</Link></li>
              <li><Link href="/shop" className="hover:text-pink-400 transition">Cửa hàng</Link></li>
              <li><Link href="/about" className="hover:text-pink-400 transition">Về chúng tôi</Link></li>
              <li><Link href="/contact" className="hover:text-pink-400 transition">Liên hệ</Link></li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="font-bold text-lg mb-4">Theo dõi chúng tôi</h3>
            <div className="flex space-x-4 text-gray-500">
              <a href="#" className="hover:text-pink-400 transition"><FiFacebook size={24} /></a>
              <a href="#" className="hover:text-pink-400 transition"><FiTwitter size={24} /></a>
              <a href="#" className="hover:text-pink-400 transition"><FiInstagram size={24} /></a>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-lg mb-4">Bản tin</h3>
            <p className="text-gray-500 mb-2">Đăng ký để nhận thông tin cập nhật và ưu đãi mới nhất.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Nhập email của bạn" 
                className="w-full px-4 py-2 rounded-l-md focus:outline-none bg-white text-gray-900 border border-gray-300"
              />
              <button className="bg-pink-500 hover:bg-pink-600 px-4 py-2 rounded-r-md transition text-white">Đăng ký</button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 py-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} S17. Đã đăng ký Bản quyền.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
