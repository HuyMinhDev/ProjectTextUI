"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface CardData {
  id: number;
  title: string;
  bgColor: string;
  textColor: string;
  arrowColor: string;
  imageBlug: string;
  imageItem: string;
}

const cardData: CardData[] = [
  {
    id: 1,
    title: "YONEX \nSHOES",
    bgColor: "bg-[#F1E6F6]",
    textColor: "text-white",
    arrowColor: "text-[#56558E]",
    imageBlug: "/images/shoes_blur.svg",
    imageItem: "/images/shoes.svg",
  },
  {
    id: 2,
    title: "HEAD BAND",
    bgColor: "bg-[#29679E]",
    textColor: "text-white",
    arrowColor: "text-white",
    imageBlug: "/images/head_band_blur.svg",
    imageItem: "/images/head_band.svg",
  },
  {
    id: 3,
    title: "YONEX \nBAG",
    bgColor: "bg-[#898BBC]",
    textColor: "text-white",
    arrowColor: "text-[#373354]",
    imageBlug: "/images/sports_bag_blur.svg",
    imageItem: "/images/bag_new.svg",
  },
];

const positions = [
  { left: 38, top: 150, rotate: -10, zIndex: 2 },
  { left: 453, top: 50, rotate: 0, zIndex: 3 },
  { left: 868, top: 150, rotate: 10, zIndex: 2 },
];

export function StaticCards() {
  const [order, setOrder] = useState([0, 1, 2]);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const handleNext = () => {
    setOrder(([a, b, c]) => [b, c, a]);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="flex items-center justify-center px-8 py-16">
      <div className="w-full max-w-[1440px] mx-auto overflow-hidden">
        <div className="text-center mx-auto">
          <p className="font-inter font-bold text-5xl leading-[60px] tracking-[-0.02em] text-[#002D6D]">
            Own exclusive items for your favorite sports
          </p>
        </div>
        <div className="relative max-w-[1290px] h-[635px] flex justify-center items-cente mx-auto">
          {order.map((cardIndex, posIndex) => {
            const card = cardData[cardIndex];
            const pos = positions[posIndex];
            return (
              <motion.div
                key={card.id}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`group absolute w-[384px] h-[460px] rounded-[40px] py-9 ${card.bgColor} flex flex-col items-center justify-center overflow-visible`}
                initial={{
                  top: 600,
                  left: 415,
                  scale: 0.5,
                  opacity: 0,
                }}
                animate={{
                  left: pos.left,
                  top: pos.top,
                  rotate: pos.rotate,
                  scale: 1,
                  opacity: 1,
                }}
                style={{
                  zIndex: hoveredCard === card.id ? 999 : pos.zIndex,
                }}
                transition={{
                  duration: 2.4,
                  ease: "easeInOut",
                }}
              >
                <div className="w-full h-full relative">
                  <div className="flex justify-end px-4">
                    <ArrowUpRight
                      className={`w-12 h-12 ${card.arrowColor} opacity-70`}
                    />
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    {/* ImageBlug (default) */}
                    <img
                      src={card.imageBlug}
                      alt={card.title}
                      className="absolute inset-0 w-[384px] h-[384px] object-contain opacity-80 transition-opacity duration-500 group-hover:opacity-0"
                    />

                    {/* Text */}
                    <p
                      className={`absolute inset-0 flex items-center justify-center font-anton font-normal text-[118px] leading-[135px] tracking-[-0.02em] text-center ${card.textColor} drop-shadow-[5px_5px_4px_rgba(0,0,0,0.25)] whitespace-pre-line z-10`}
                    >
                      {card.title}
                    </p>

                    {/* ImageItem (hover then show + zoom) */}
                    <img
                      src={card.imageItem}
                      alt={card.title}
                      className="absolute inset-0 w-[384px] h-[384px] object-contain opacity-0 scale-100 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-130 z-20"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
