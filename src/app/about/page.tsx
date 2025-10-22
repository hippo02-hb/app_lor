'use client';

import Image from 'next/image';
import { FiUsers, FiTarget, FiHeart } from 'react-icons/fi';

const AboutPage = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-500 to-purple-600 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Về S17</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto">
            Kết nối người bán và người mua, kiến tạo một hệ sinh thái thương mại điện tử bền vững và sáng tạo.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="prose prose-lg max-w-none text-gray-700">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Câu chuyện của chúng tôi</h2>
              <p>
                S17 được thành lập với một ý tưởng đơn giản: tạo ra một nền tảng không chỉ là nơi mua bán, mà còn là một cộng đồng nơi mọi người có thể khám phá, sáng tạo và phát triển. Chúng tôi nhận thấy tiềm năng to lớn trong việc kết nối các nhà bán lẻ độc lập, các nghệ nhân và doanh nghiệp nhỏ với hàng triệu khách hàng trên khắp Việt Nam.
              </p>
              <p>
                Từ những ngày đầu tiên, chúng tôi đã nỗ lực không ngừng để xây dựng một nền tảng mạnh mẽ, an toàn và dễ sử dụng, trao quyền cho người bán và mang lại niềm vui mua sắm cho người mua.
              </p>
            </div>
            <div className="flex justify-center">
              <Image 
                src="https://i.ytimg.com/vi/1xnq_dmSSKI/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGDogXyhyMA8=&rs=AOn4CLCM-a3Dja112M2OyD_aKaJvJ5TUow" 
                alt="Hành trình của S17" 
                width={1280}
                height={720}
                className="w-full h-auto max-h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-12">Giá trị cốt lõi</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-8 bg-white rounded-lg shadow-lg">
              <FiHeart className="mx-auto text-pink-500 text-4xl mb-4" />
              <h3 className="font-bold text-xl mb-2 text-gray-800">Đam mê phục vụ</h3>
              <p className="text-gray-600">Khách hàng và đối tác là trung tâm trong mọi quyết định của chúng tôi. Sự hài lòng của bạn là thành công của chúng tôi.</p>
            </div>
            <div className="p-8 bg-white rounded-lg shadow-lg">
              <FiTarget className="mx-auto text-purple-600 text-4xl mb-4" />
              <h3 className="font-bold text-xl mb-2 text-gray-800">Luôn đổi mới</h3>
              <p className="text-gray-600">Chúng tôi không ngừng tìm kiếm và áp dụng công nghệ mới để cải tiến trải nghiệm mua sắm và bán hàng.</p>
            </div>
            <div className="p-8 bg-white rounded-lg shadow-lg">
              <FiUsers className="mx-auto text-blue-500 text-4xl mb-4" />
              <h3 className="font-bold text-xl mb-2 text-gray-800">Cộng đồng gắn kết</h3>
              <p className="text-gray-600">Xây dựng một cộng đồng tích cực, nơi người bán và người mua có thể tin tưởng và hỗ trợ lẫn nhau.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-12">Đội ngũ của chúng tôi</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {/* Placeholder Team Members */}
            <div className="max-w-xs text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4"></div>
              <h4 className="font-bold text-lg text-gray-800">Nguyễn Văn A</h4>
              <p className="text-gray-500">CEO & Founder</p>
            </div>
            <div className="max-w-xs text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4"></div>
              <h4 className="font-bold text-lg text-gray-800">Trần Thị B</h4>
              <p className="text-gray-500">Head of Technology</p>
            </div>
            <div className="max-w-xs text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4"></div>
              <h4 className="font-bold text-lg text-gray-800">Lê Văn C</h4>
              <p className="text-gray-500">Head of Marketing</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
