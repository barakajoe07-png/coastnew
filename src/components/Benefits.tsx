import React from 'react';

interface AdvantageItem {
  title: string;
  desc: string;
  /** Either an image src string or a React node for custom content */
  imgSrc?: string;
  imgAlt?: string;
  iconBg?: string;
}

const ADVANTAGE_ITEMS: AdvantageItem[] = [
  {
    title: 'Lipa na Mpesa',
    desc: 'We have introduced several options to book from the comfort of your home or from whichever location you are. e.g Lipa Na Mpesa, online booking',
    imgSrc: '/lipa-na-mpesa.jpg',
    imgAlt: 'Lipa na Mpesa',
    iconBg: 'bg-[#e0f2fe]',
  },
  {
    title: 'We Care',
    desc: 'We have the most comfortable buses on the kenyan road with lot of legroom to ensure that you reach your destination fully relaxed.',
    imgSrc: '/tahmeed-bus-interior.jpg',
    imgAlt: 'Comfortable bus interior',
    iconBg: 'bg-[#e0f2fe]',
  },
  {
    title: 'No 1 Bus Country...',
    desc: 'Tahmeed bus has been leading public bus transporter for the past 16 years in Kenya.',
    imgSrc: '/tahmeed-coach.jpg',
    imgAlt: 'Tahmeed Coach',
    iconBg: 'bg-[#e0f2fe]',
  },
  {
    title: 'Sleeping Coach',
    desc: 'Our buses are fitted with Air Conditioning, high speed Internet connection via wifi and power outlets to charge your devices on the go.',
    imgSrc: '/fleet/tahmeed-cabin-seating.jpeg',
    imgAlt: 'Sleeping Coach Seating',
    iconBg: 'bg-[#e0f2fe]',
  },
];

export default function Benefits() {
  return (
    <div className="px-3.5 py-4">
      {/* Section Header matching Inspo */}
      <div className="px-1 mb-3.5">
        <h2 className="text-xl font-bold text-gray-900 tracking-tight">Our Advantages</h2>
        <p className="text-gray-500 text-xs sm:text-sm font-normal mt-0.5">
          Experience the best transport service in the region
        </p>
      </div>

      {/* 2-Column Vertical Card Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
        {ADVANTAGE_ITEMS.map((item, idx) => (
          <div
            key={idx}
            className="bg-white border border-gray-100 rounded-[22px] p-4 sm:p-5 flex flex-col items-center text-center shadow-xs hover:border-gray-200 transition-all"
          >
            {/* Circular photo avatar */}
            <div className={`w-14 h-14 rounded-full ${item.iconBg} flex items-center justify-center mb-3 shadow-sm shrink-0 overflow-hidden`}>
              <img
                src={item.imgSrc}
                alt={item.imgAlt}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Title */}
            <h3 className="font-bold text-gray-900 text-xs sm:text-[13px] tracking-tight mb-1.5">
              {item.title}
            </h3>

            {/* Description */}
            <p className="text-[11px] sm:text-xs text-gray-500 leading-relaxed font-normal">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
