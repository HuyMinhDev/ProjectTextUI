"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";

const sportsData = {
  row1: {
    left: {
      image: "/images/service_1.svg",
      text: "Unleash your \n potential on the \n tennis court.",
      position: "absolute bottom-12 left-[88px] text-left",
    },
    right: [
      {
        image: "/images/service_2.svg",
        text: "Soar with \n every smash.",
        position: "absolute bottom-[7.1rem] left-8 text-left",
        height: "h-[25rem]",
      },
      {
        image: "/images/service_3.svg",
        text: "Live every moment \n with your football \n passion.",
        position: "absolute bottom-8 left-8 text-left",
        height: "h-[15.5rem]",
      },
    ],
  },
  row2: [
    {
      image: "/images/service_4.svg",
      text: "Live every moment \n with your football \n passion.",
      position: "absolute bottom-10 left-9 text-left",
    },
    {
      image: "/images/service_5.svg",
      text: "Volleyball Service \n Introduction.",
      position: "absolute top-16 right-7 text-right",
    },
  ],
  row3: {
    image: "/images/service_6.svg",
    text: "Pickleball Service Introduction.",
    position:
      "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center",
  },
};

// Animation variant
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 100, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function SportsInterface() {
  return (
    <div className="min-h-screen bg-[url('/images/bg_service.svg')] bg-cover bg-center px-6 py-8">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mx-auto"
        >
          <p className="font-bold text-[60px] leading-[72px] tracking-[-0.02em] text-center text-white">
            <span className="text-[#FF5050]">Featured</span> Services
          </p>
        </motion.div>
        <div className="flex flex-col gap-8 px-6 md:px-0 w-full md:w-[76rem] mx-auto">
          {/* Row 1 */}
          <div className="flex flex-col md:flex-row items-center gap-8 w-full">
            {/* Left big card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="relative w-full md:w-2/3 lg:w-[43.5625rem] h-[42rem] rounded-[2.5rem] overflow-hidden group"
            >
              <Image
                src={sportsData.row1.left.image}
                alt="Sports"
                fill
                className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
              />
              <p
                className={`${sportsData.row1.left.position} font-inter font-bold text-[48px] leading-[60px] tracking-[-0.02em] text-white drop-shadow-lg`}
              >
                {sportsData.row1.left.text.split("\n").map((line, i) => (
                  <span key={i}>
                    {line}
                    <br />
                  </span>
                ))}
              </p>
            </motion.div>

            {/* Right cards */}
            <div className="flex flex-col gap-6 items-center w-full md:w-[30.5rem]">
              {sportsData.row1.right.map((card, idx) => (
                <motion.div
                  key={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  className={`relative w-full ${card.height} rounded-[2.5rem] overflow-hidden group`}
                >
                  <Image
                    src={card.image}
                    alt="Sports"
                    fill
                    className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
                  />
                  <p
                    className={`${card.position} font-inter font-bold text-[32px] md:text-[48px] leading-[40px] md:leading-[60px] tracking-[-0.02em] text-white drop-shadow-lg`}
                  >
                    {card.text.split("\n").map((line, i) => (
                      <span key={i}>
                        {line}
                        <br />
                      </span>
                    ))}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="flex flex-col md:flex-row items-center gap-8 w-full">
            {sportsData.row2.map((card, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="relative w-full md:w-1/2 h-[24rem] rounded-[2.5rem] overflow-hidden group"
              >
                <Image
                  src={card.image}
                  alt="Sports"
                  fill
                  className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
                />
                <p
                  className={`${card.position} font-inter font-bold text-[32px] md:text-[48px] leading-[40px] md:leading-[60px] tracking-[-0.02em] text-white drop-shadow-lg`}
                >
                  {card.text.split("\n").map((line, i) => (
                    <span key={i}>
                      {line}
                      <br />
                    </span>
                  ))}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Row 3 */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="relative w-full h-[26rem] rounded-[2.5rem] overflow-hidden group"
          >
            <Image
              src={sportsData.row3.image}
              alt="Sports"
              fill
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
            />
            <p
              className={`${sportsData.row3.position} font-inter font-bold text-[32px] md:text-[48px] leading-[40px] md:leading-[60px] tracking-[-0.02em] text-white drop-shadow-lg whitespace-nowrap`}
            >
              {sportsData.row3.text}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
