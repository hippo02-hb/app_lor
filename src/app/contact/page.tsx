'use client';

import { FiSend, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const ContactPage = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic
    alert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ sớm phản hồi.');
  };

  return (
    <div className="bg-gray-50">
        <div className="container mx-auto px-6 py-16 md:py-24">
            {/* Page Header */}
            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold text-gray-800">Liên hệ với chúng tôi</h1>
                <p className="text-gray-600 mt-2">Chúng tôi luôn sẵn lòng lắng nghe bạn. Hãy gửi cho chúng tôi một tin nhắn!</p>
            </div>

            <div className="bg-white shadow-2xl rounded-2xl overflow-hidden flex flex-col md:flex-row">
                {/* Left Side: Contact Info */}
                <div className="w-full md:w-1/3 bg-gradient-to-br from-purple-600 to-pink-500 text-white p-8 md:p-12">
                    <h2 className="text-3xl font-bold mb-6">Thông tin liên hệ</h2>
                    <p className="mb-8">Bạn có thể tìm thấy chúng tôi tại đây. Chúng tôi mong chờ được nghe từ bạn.</p>
                    <ul className="space-y-6">
                        <li className="flex items-start">
                            <FiMapPin className="w-6 h-6 mr-4 mt-1 flex-shrink-0" />
                            <span>Tòa nhà Landmark 81, 720A Điện Biên Phủ, Vinhomes Tân Cảng, Bình Thạnh, Thành phố Hồ Chí Minh</span>
                        </li>
                        <li className="flex items-center">
                            <FiMail className="w-6 h-6 mr-4" />
                            <span>support@s17.com</span>
                        </li>
                        <li className="flex items-center">
                            <FiPhone className="w-6 h-6 mr-4" />
                            <span>(+84) 123 456 789</span>
                        </li>
                    </ul>
                </div>

                {/* Right Side: Contact Form */}
                <div className="w-full md:w-2/3 p-8 md:p-12">
                    <h2 className="text-3xl font-bold text-gray-800 mb-6">Gửi tin nhắn</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Họ và tên</label>
                                <input type="text" id="name" required className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                                <input type="email" id="email" required className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500" />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">Chủ đề</label>
                            <input type="text" id="subject" required className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500" />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Tin nhắn</label>
                            <textarea id="message" rows={5} required className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500"></textarea>
                        </div>
                        <div>
                            <button type="submit" className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-lg transition-colors shadow-lg">
                                <FiSend className="mr-2" /> Gửi đi
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
  );
};

export default ContactPage;
