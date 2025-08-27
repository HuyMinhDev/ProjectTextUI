"use client";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Chào mừng đến với Website của chúng tôi
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Giải pháp hiện đại giúp bạn phát triển kinh doanh, quản lý hiệu quả và
          nâng tầm thương hiệu.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-full shadow-md hover:bg-gray-200 transition">
            Bắt đầu ngay
          </button>
          <button className="bg-transparent border border-white px-6 py-3 rounded-full hover:bg-white hover:text-blue-700 transition">
            Tìm hiểu thêm
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10">Tại sao chọn chúng tôi?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-3">Dễ sử dụng</h3>
              <p className="text-gray-600">
                Giao diện trực quan, đơn giản giúp bạn thao tác nhanh chóng và
                dễ dàng.
              </p>
            </div>
            <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-3">Bảo mật cao</h3>
              <p className="text-gray-600">
                Chúng tôi áp dụng công nghệ bảo mật tiên tiến để bảo vệ dữ liệu
                của bạn.
              </p>
            </div>
            <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-3">Hỗ trợ 24/7</h3>
              <p className="text-gray-600">
                Đội ngũ chăm sóc khách hàng luôn sẵn sàng đồng hành cùng bạn mọi
                lúc.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-indigo-600 to-blue-600 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Sẵn sàng bắt đầu hành trình cùng chúng tôi?
        </h2>
        <p className="text-lg mb-8">
          Đăng ký ngay để trải nghiệm miễn phí các tính năng tuyệt vời!
        </p>
        <button className="bg-white text-blue-700 font-semibold px-8 py-4 rounded-full shadow-lg hover:bg-gray-200 transition">
          Đăng ký ngay
        </button>
      </section>
    </div>
  );
}
