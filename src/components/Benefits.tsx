import type { ReactNode } from 'react';

export default function Benefits() {
  return (
    <section className="px-2 md:px-3.5 pt-3 pb-2 md:py-3">
      <div className="px-1 mb-2">
        <h2 className="text-[15px] font-extrabold text-[#2147c9] tracking-tight">Benefits</h2>
        <p className="text-[9px] text-gray-500 mt-0.5">Experience the best transport service in the region</p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <BenefitCard icon={<span aria-hidden="true">🧳</span>} title="Safety First" description="Professional drivers and GPS tracked buses." />
        <BenefitCard icon={<span aria-hidden="true">👍</span>} title="Punctuality" description="We value your time and stick to schedules." />
        <BenefitCard icon={<span aria-hidden="true">🎟️</span>} title="Easy Booking" description="Book and manage tickets from anywhere." />
        <BenefitCard icon={<span aria-hidden="true">👛</span>} title="Affordable Rates" description="Competitive pricing without compromising quality." />
      </div>
    </section>
  );
}

function BenefitCard({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="min-h-[86px] rounded-xl border border-[#edf0fa] bg-white px-2 py-2.5 flex flex-col items-center text-center shadow-[0_2px_8px_rgba(39,65,150,0.04)]">
      <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#eef7fb] text-base">{icon}</div>
      <h3 className="text-[9px] font-extrabold text-gray-800 leading-none">{title}</h3>
      <p className="mt-1 text-[7.5px] leading-[1.25] text-gray-500 max-w-[115px]">{description}</p>
    </div>
  );
}
