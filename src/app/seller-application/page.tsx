'use client';

import { useState } from 'react';
import { FiHome, FiFileText, FiUploadCloud, FiCheckCircle, FiArrowRight, FiArrowLeft } from 'react-icons/fi';

const steps = [
  { id: 1, name: 'Thông tin Cửa hàng', icon: FiHome },
  { id: 2, name: 'Thông tin Doanh nghiệp', icon: FiFileText },
  { id: 3, name: 'Tải lên Giấy tờ', icon: FiUploadCloud },
  { id: 4, name: 'Hoàn tất', icon: FiCheckCircle },
];

const SellerApplicationPage = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const nextStep = () => setCurrentStep(prev => (prev < steps.length ? prev + 1 : prev));
  const prevStep = () => setCurrentStep(prev => (prev > 1 ? prev - 1 : prev));

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header and Steps */}
        <div className="p-8 bg-gray-100 border-b border-gray-200">
          <h1 className="text-3xl font-bold text-gray-800 text-center mb-2">Đăng ký trở thành Người bán S17</h1>
          <p className="text-center text-gray-600 mb-8">Chỉ vài bước để bắt đầu kinh doanh và tiếp cận hàng triệu khách hàng.</p>
          <div className="flex justify-between items-center">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-base ${currentStep >= step.id ? 'bg-pink-500 text-white' : 'bg-gray-300 text-gray-800'}`}>
                  {currentStep > step.id ? <FiCheckCircle className="w-6 h-6"/> : <step.icon className="w-5 h-5" />}
                </div>
                <div className={`ml-3 hidden md:block ${currentStep >= step.id ? 'text-gray-800 font-semibold' : 'text-gray-600 font-medium'}`}>
                  {step.name}
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-auto border-t-2 mx-4 ${currentStep > index + 1 ? 'border-pink-500' : 'border-gray-300'}`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="p-8">
          {currentStep === 1 && (
            <section>
              <h2 className="text-xl font-semibold mb-6 text-gray-900">Bước 1: Cửa hàng của bạn</h2>
              <div className="space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tên cửa hàng / thương hiệu</label>
                    <input type="text" placeholder="Ví dụ: S17 Store" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50 text-gray-900 placeholder-gray-500" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ngành hàng chính</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50 text-gray-900">
                        <option>Thời trang</option>
                        <option>Điện tử</option>
                        <option>Gia dụng</option>
                        <option>Sức khỏe & Sắc đẹp</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả ngắn về cửa hàng</label>
                    <textarea placeholder="Mô tả sản phẩm, phong cách,..." rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50 text-gray-900 placeholder-gray-500"></textarea>
                </div>
              </div>
            </section>
          )}
          {currentStep === 2 && (
            <section>
                <h2 className="text-xl font-semibold mb-6 text-gray-900">Bước 2: Thông tin Pháp lý</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tên công ty (theo GPKD)</label>
                        <input type="text" placeholder="Điền tên công ty của bạn" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50 text-gray-900 placeholder-gray-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Mã số thuế</label>
                        <input type="text" placeholder="Điền mã số thuế" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50 text-gray-900 placeholder-gray-500" />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ đăng ký kinh doanh</label>
                        <input type="text" placeholder="Điền địa chỉ đầy đủ" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50 text-gray-900 placeholder-gray-500" />
                    </div>
                </div>
            </section>
          )}
          {currentStep === 3 && (
             <section>
                <h2 className="text-xl font-semibold mb-6 text-gray-900">Bước 3: Tải lên Giấy tờ</h2>
                <p className="text-sm text-gray-600 mb-4">Vui lòng tải lên bản scan hoặc ảnh chụp rõ nét. Chấp nhận file .JPG, .PNG, .PDF (tối đa 5MB).</p>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Giấy phép kinh doanh</label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                            <div className="space-y-1 text-center">
                                <FiUploadCloud className="mx-auto h-12 w-12 text-gray-400"/>
                                <div className="flex text-sm text-gray-600">
                                <label htmlFor="file-upload-1" className="relative cursor-pointer bg-white rounded-md font-medium text-pink-600 hover:text-pink-500 focus-within:outline-none"><span>Tải tệp lên</span><input id="file-upload-1" type="file" className="sr-only"/></label>
                                <p className="pl-1">hoặc kéo và thả</p>
                                </div>
                            </div>
                        </div>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Giấy tờ về thuế</label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                            <div className="space-y-1 text-center">
                                <FiUploadCloud className="mx-auto h-12 w-12 text-gray-400"/>
                                <div className="flex text-sm text-gray-600">
                                <label htmlFor="file-upload-2" className="relative cursor-pointer bg-white rounded-md font-medium text-pink-600 hover:text-pink-500 focus-within:outline-none"><span>Tải tệp lên</span><input id="file-upload-2" type="file" className="sr-only"/></label>
                                <p className="pl-1">hoặc kéo và thả</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
          )}
           {currentStep === 4 && (
            <section className="text-center">
                <FiCheckCircle className="mx-auto h-20 w-20 text-green-500 mb-4"/>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Hồ sơ đã được gửi thành công!</h2>
                <p className="text-gray-600">Cảm ơn bạn đã đăng ký. Chúng tôi sẽ xem xét hồ sơ của bạn và phản hồi trong vòng 3-5 ngày làm việc.</p>
                <p className="text-gray-600 mt-2">Bạn sẽ nhận được thông báo qua email: <span className="font-semibold">nguoiban@demo.com</span></p>
                <button onClick={() => alert('Về trang chủ')} className="mt-8 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90">
                    Về trang chủ
                </button>
            </section>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-between items-center">
          <div>
            {currentStep > 1 && currentStep < 4 && (
              <button onClick={prevStep} className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                <FiArrowLeft className="mr-2"/> Quay lại
              </button>
            )}
          </div>
          <div>
            {currentStep < 3 && (
              <button onClick={nextStep} className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-pink-600 hover:bg-pink-700">
                Tiếp theo <FiArrowRight className="ml-2"/>
              </button>
            )}
            {currentStep === 3 && (
                 <button onClick={nextStep} className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700">
                    Hoàn tất và Gửi hồ sơ <FiCheckCircle className="ml-2"/>
                </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerApplicationPage;
