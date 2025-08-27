"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { motion } from "framer-motion";

export default function LatestNewCard() {
  const newsArticles = [
    {
      id: 1,
      image: "/images/LatestNew1.svg",
      avatar: "/images/ChiHai.svg",
      author: "Võ Chí Hải",
      date: "12 May 2025",
      title: "Sports Make Us A Lot Stronger And Healthier Tha...",
      comments: 25,
      readTime: "10 Min",
    },
    {
      id: 2,
      image: "/images/LatestNew2.svg",
      avatar: "/images/ChiHai.svg",
      author: "Võ Chí Hải",
      date: "12 May 2025",
      title: "Sports Make Us A Lot Stronger And Healthier Tha...",
      comments: 25,
      readTime: "10 Min",
    },
    {
      id: 3,
      image: "/images/LatestNew3.svg",
      avatar: "/images/ChiHai.svg",
      author: "Võ Chí Hải",
      date: "12 May 2025",
      title: "Sports Make Us A Lot Stronger And Healthier Tha...",
      comments: 25,
      readTime: "10 Min",
    },
    {
      id: 4,
      image: "/images/LatestNew1.svg",
      avatar: "/images/ChiHai.svg",
      author: "Võ Chí Hải",
      date: "12 May 2025",
      title: "Sports Make Us A Lot Stronger And Healthier Tha...",
      comments: 25,
      readTime: "10 Min",
    },
    {
      id: 5,
      image: "/images/LatestNew2.svg",
      avatar: "/images/ChiHai.svg",
      author: "Võ Chí Hải",
      date: "12 May 2025",
      title: "Sports Make Us A Lot Stronger And Healthier Tha...",
      comments: 25,
      readTime: "10 Min",
    },
    {
      id: 6,
      image: "/images/LatestNew3.svg",
      avatar: "/images/ChiHai.svg",
      author: "Võ Chí Hải",
      date: "12 May 2025",
      title: "Sports Make Us A Lot Stronger And Healthier Tha...",
      comments: 25,
      readTime: "10 Min",
    },
  ];

  return (
    <div className="min-h-screen">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-[3.75rem] max-w-[627px] mx-auto flex flex-col gap-2"
        >
          <h1 className="font-inter font-bold text-[60px] leading-[72px] tracking-[-0.02em] text-center text-[#002D6D]">
            The Latest News
          </h1>
          <p className="font-inter font-normal text-lg leading-[28px] text-center text-[#4B5563]">
            Get the latest buzz from the sports world – stay informed and
            inspired by thrilling updates and remarkable achievements across
            various sports.
          </p>
        </motion.div>

        {/* News Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="relative max-w-[1236px] mx-auto"
        >
          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: ".custom-prev",
              nextEl: ".custom-next",
            }}
            loop={true}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {newsArticles.map((article, index) => (
              <SwiperSlide key={article.id}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.2,
                    ease: "easeOut",
                  }}
                  className="flex flex-col gap-4 overflow-hidden bg-white border border-[#D1D5DB] rounded-2xl transition-shadow w-[384px] h-[565px] mx-auto"
                >
                  {/* Image */}
                  <div className="aspect-[4/3.4] overflow-hidden">
                    <img
                      src={article.image}
                      alt="Sports news"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  {/* Content */}
                  <div className="flex flex-col gap-4 px-4">
                    <div className="flex justify-between items-center gap-4 w-full">
                      <div className="flex items-center gap-4">
                        <div className="bg-[#D9D9D9] w-[54px] h-[54px] rounded-full flex justify-center items-center">
                          <Image
                            src="/images/ChiHai.svg"
                            alt="Profile"
                            width={48}
                            height={48}
                            className="rounded-full"
                          />
                        </div>
                        <span className="font-inter font-semibold text-[18px] leading-[28px] text-[#4B5563]">
                          {article.author}
                        </span>
                      </div>
                      <div className="h-[20px] w-[1px] bg-[#D1D5DB]" />
                      <div className="flex items-center gap-2">
                        <Image
                          src="/images/icon_calendar.svg"
                          alt="calendar"
                          width={20}
                          height={20}
                        />
                        <span className="font-inter font-semibold text-lg leading-[28px] text-[#4B5563]">
                          {article.date}
                        </span>
                      </div>
                    </div>
                    <div className="text-[#002D6D] font-inter font-bold text-[24px] leading-[32px] line-clamp-2">
                      <p>{article.title}</p>
                    </div>
                  </div>
                  {/* Footer */}
                  <div className="flex items-center justify-between border-t border-[#D1D5DB] p-4">
                    <div className="flex items-center gap-2 border px-2 py-1 rounded-[20px] border-[#D1D5DB]">
                      <Image
                        src="/images/icon_comment.svg"
                        alt="comments"
                        width={20}
                        height={20}
                      />
                      <span className="font-inter font-medium text-base text-[#4B5563]">
                        {article.comments}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Image
                        src="/images/icon_clock.svg"
                        alt="clock"
                        width={20}
                        height={20}
                      />
                      <span className="font-inter font-medium text-base text-[#4B5563]">
                        {article.readTime}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation */}
          <button className="custom-prev absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-[#002D6D] hover:text-white border border-transparent hover:border-white rounded-full p-3 shadow-lg cursor-pointer">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="custom-next absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-[#002D6D] hover:text-white border border-transparent hover:border-white rounded-full p-3 shadow-lg cursor-pointer">
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center"
        >
          <button className="cursor-pointer font-inter font-medium text-[18px] leading-[28px] text-white px-7 py-4 bg-[#002D6D] rounded-[100px] hover:bg-[#00265E]">
            View All News
          </button>
        </motion.div>
      </div>
    </div>
  );
}
