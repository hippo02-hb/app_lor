'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FiShoppingCart, FiBox, FiTag, FiCpu, FiWatch, FiHeart } from 'react-icons/fi';

// Mock data for products
const featuredProducts = [
  {
    id: 1,
    name: 'Áo thun tay lỡ',
    category: 'Thời trang',
    price: '250.000đ',
    imageUrl: 'https://via.placeholder.com/300x300.png?text=Ao+Thun',
  },
  {
    id: 2,
    name: 'Laptop Gaming 2024',
    category: 'Thiết bị điện tử',
    price: '25.000.000đ',
    imageUrl: 'https://via.placeholder.com/300x300.png?text=Laptop',
  },
    {
    id: 3,
    name: 'Đồng hồ thông minh',
    category: 'Phụ kiện',
    price: '5.000.000đ',
    imageUrl: 'https://via.placeholder.com/300x300.png?text=Smartwatch',
  },
  {
    id: 4,
    name: 'Giày thể thao',
    category: 'Thời trang',
    price: '1.200.000đ',
    imageUrl: 'https://via.placeholder.com/300x300.png?text=Sneaker',
  },
];

const HomePage = () => {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center text-white py-32 md:py-48 px-6"
        style={{ backgroundImage: "url('https://via.placeholder.com/1600x600.png?text=S17+Marketplace')" }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Sàn thương mại điện tử S17</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
            Khám phá hàng ngàn sản phẩm độc đáo từ các nhà bán hàng trên khắp Việt Nam.
          </p>
          <Link 
            href="/shop"
            className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 shadow-lg"
          >
            Mua sắm ngay
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-12">Danh mục nổi bật</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            <Link href="/shop/thoi-trang" className="group">
              <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow transform hover:-translate-y-1">
                <FiBox className="mx-auto text-pink-500 text-5xl mb-4" />
                <h3 className="font-bold text-lg text-gray-800">Thời trang</h3>
              </div>
            </Link>
            <Link href="/shop/thiet-bi-dien-tu" className="group">
              <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow transform hover:-translate-y-1">
                <FiCpu className="mx-auto text-purple-600 text-5xl mb-4" />
                <h3 className="font-bold text-lg text-gray-800">Điện tử</h3>
              </div>
            </Link>
            <Link href="/shop/phu-kien" className="group">
              <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow transform hover:-translate-y-1">
                <FiWatch className="mx-auto text-blue-500 text-5xl mb-4" />
                <h3 className="font-bold text-lg text-gray-800">Phụ kiện</h3>
              </div>
            </Link>
             <Link href="/shop/gia-dung" className="group">
              <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow transform hover:-translate-y-1">
                <FiHeart className="mx-auto text-red-500 text-5xl mb-4" />
                <h3 className="font-bold text-lg text-gray-800">Gia dụng</h3>
              </div>
            </Link>
            <Link href="/shop/khuyen-mai" className="group">
              <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow transform hover:-translate-y-1">
                <FiTag className="mx-auto text-green-500 text-5xl mb-4" />
                <h3 className="font-bold text-lg text-gray-800">Khuyến mãi</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>

       {/* Featured Products Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-12">Sản phẩm nổi bật</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <div key={product.id} className="group bg-white border border-gray-200 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
                <Link href={`/product/${product.id}`} className="block">
                  <Image src={product.imageUrl} alt={product.name} width={300} height={300} className="w-full h-64 object-cover" />
                  <div className="p-4">
                    <p className="text-sm text-gray-500 mb-1">{product.category}</p>
                    <h3 className="font-bold text-lg text-gray-800 truncate">{product.name}</h3>
                    <p className="font-semibold text-pink-500 text-lg mt-2">{product.price}</p>
                  </div>
                </Link>
                <div className="p-4 bg-gray-50 border-t border-gray-200">
                   <button className="w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-pink-500 hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500">
                      <FiShoppingCart className="mr-2"/> Thêm vào giỏ
                    </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
