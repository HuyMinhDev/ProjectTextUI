"use client";
import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import Header from "./Header";
import Image from "next/image";
import { motion } from "framer-motion";

export default function BannerPage() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="min-h-screen relative">
      <div className="relative overflow-hidden">
        {/* Header xuất hiện từ trên xuống */}
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute w-full z-10 -top-[6px]"
        >
          <Header />
        </motion.div>

        {/* Video background + Rectangle */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative w-full h-screen mx-auto overflow-hidden"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/videos/video_banner.mp4" type="video/mp4" />
          </video>

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Banner rectangle */}
          <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 flex flex-col gap-[83px]">
            <div className="relative w-full h-[120px] flex items-center">
              <Image
                src="/images/Rectangle_banner.svg"
                alt="Rectangle"
                fill
                className="object-contain md:-mt-1"
              />
            </div>

            {/* Sound icon */}
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
              onClick={toggleAudio}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 lg:top-37 lg:right-28 z-20 cursor-pointer"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                {isPlaying ? (
                  <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
                ) : (
                  <VolumeX className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
                )}
              </div>
            </motion.div>

            {/* Text + Button xuất hiện từ dưới lên */}
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
              className="flex flex-col gap-8"
            >
              <p className="ps-[5rem] font-[Anton] text-white font-normal text-[140px] leading-[140px] tracking-[-0.02em] [text-shadow:0px_20px_4px_rgba(255,255,255,0.6)]">
                BOOK SPORTS
              </p>
              <div className="w-full flex items-start justify-between">
                <p className="ps-[7.8rem] font-[Anton] text-white font-normal text-[140px] leading-[140px] tracking-[-0.02em] [text-shadow:0px_20px_4px_rgba(255,255,255,0.6)]">
                  COURTS
                </p>
                <div className="pe-[5rem] flex justify-center items-center gap-4 text-white font-bold text-base leading-6 tracking-normal">
                  <button className="flex items-center gap-2 p-5 border-[0.5px] border-[#FFFFFF] rounded-full cursor-pointer group hover:bg-white hover:text-[#002D6D] transition">
                    {/* icon mặc định */}
                    <Image
                      src="/images/icon_app_store_white.svg"
                      alt="appStore"
                      width={28}
                      height={28}
                      className="object-contain absolute opacity-100 transition-opacity duration-300 group-hover:opacity-0"
                    />
                    {/* icon khi hover */}
                    <Image
                      src="/images/icon_app_store.svg"
                      alt="appStore"
                      width={28}
                      height={28}
                      className="object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span className="relative">Get App Store</span>
                  </button>

                  <button className="flex items-center gap-2 p-5 border-[0.5px] border-[#FFFFFF] rounded-full cursor-pointer group hover:bg-white hover:text-[#002D6D] transition">
                    {/* icon mặc định */}
                    <Image
                      src="/images/icon_google_store_white.svg"
                      alt="appStore"
                      width={28}
                      height={28}
                      className="object-contain absolute opacity-100 transition-opacity duration-300 group-hover:opacity-0"
                    />
                    {/* icon khi hover */}
                    <Image
                      src="/images/icon_google_store.svg"
                      alt="appStore"
                      width={28}
                      height={28}
                      className="object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span className="relative">Get App Store</span>
                  </button>
                </div>
              </div>
              <p className="ps-[10.8rem] font-[Anton] text-[#FF5050] font-normal text-[140px] leading-[140px] tracking-[-0.02em] [text-shadow:0px_20px_4px_rgba(108,71,71,100)]">
                IN SECONDS
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Audio music */}
        <audio ref={audioRef} loop>
          <source src="/videos/tennis-action.mp3" type="audio/mp3" />
        </audio>
      </div>
    </div>
  );
}
