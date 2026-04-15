import {
  RxRocket,
  RxPencil2,
  RxDesktop,
  RxReader,
  RxTarget,
  RxArrowTopRight,
} from "react-icons/rx";
import { FreeMode, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

const serviceData = [
  {
    Icon: RxTarget,
    title: "Strategic Planning",
    description: "Goal-oriented project execution and workflow optimization.",
  },
  {
    Icon: RxRocket,
    title: "Operational Excellence",
    description: "Expert in Inventory Management, Material Planning, and Global Sourcing.",
  },
  {
    Icon: RxReader,
    title: "KSA Compliance",
    description: "Professional handling of Qiwa contracts, GOSI registrations, and labor law.",
  },
  {
    Icon: RxDesktop,
    title: "Digital Leadership",
    description: "Advanced Digital Marketing strategies to boost brand presence.",
  },
  {
    Icon: RxPencil2,
    title: "Stakeholder Management",
    description: "Skilled in vendor negotiations, cost-saving strategies, and client relations.",
  },
];

const ServiceSlider = () => {
  return (
    <Swiper
      breakpoints={{
        320: {
          slidesPerView: 1,
          spaceBetween: 15,
        },
        640: {
          slidesPerView: 3,
          spaceBetween: 15,
        },
      }}
      pagination={{
        clickable: true,
      }}
      modules={[FreeMode, Pagination]}
      freeMode
      className="h-[240px] sm:h-[340px]"
    >
      {serviceData.map((item, i) => (
        <SwiperSlide key={i}>
          <div className="bg-[rgba(65,47,123,0.15)] h-max rounded-lg px-6 py-8 flex sm:flex-col gap-x-6 sm:gap-x-0 group cursor-pointer hover:bg-[rgba(89,65,169,0.15)] transition-all duration-300">
            {/* icon */}
            <div className="text-4xl text-accent mb-4">
              <item.Icon aria-hidden />
            </div>

            {/* title & description */}
            <div className="mb-8">
              <div className="mb-2 text-lg">{item.title}</div>
              <p className="max-w-[350px] leading-normal">{item.description}</p>
            </div>

            {/* arrow */}
            <div className="text-3xl">
              <RxArrowTopRight
                className="group-hover:rotate-45 group-hover:text-accent transition-all duration-300"
                aria-hidden
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ServiceSlider;
