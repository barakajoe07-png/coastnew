import { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: 'How do I book a ticket online?',
    answer:
      'Select your origin, destination, and travel date in the search engine above. Choose your preferred departure, pick your seats on the interactive seat plan, and confirm your passenger details. You will instantly receive a pre-formatted reservation sent directly to WhatsApp (254135359244) where an agent verifies and completes your ticket booking.',
  },
  {
    question: 'What is the cancellation or refund policy?',
    answer:
      'Tickets cancelled at least 24 hours prior to departure are eligible for a partial refund or can be rescheduled to any future travel date free of charge. Same-day rescheduling is subject to a 10% re-booking fee. Contact our 24/7 support line on WhatsApp for quick processing.',
  },
  {
    question: 'How much luggage can I bring with me?',
    answer:
      'Each passenger is entitled to 1 piece of free hand luggage up to 15kg. Extra baggage or oversized cargo is accommodated in our spacious and secure undercarriage luggage hold at nominal, affordable rates.',
  },
  {
    question: 'Where are Coastbus offices and pickup points located?',
    answer:
      'Coastbus has major passenger terminals in Nairobi (River Road / Accrã Road booking offices), Mombasa (Mwembe Tayari and Bondeni terminals), Mtwapa, Kilifi, Malindi, Lamu, Kisumu, Eldoret, and Kampala. Exact terminal boarding locations are clearly listed during booking.',
  },
  {
    question: 'What is the difference between Normal, Business, and VIP classes?',
    answer:
      'Normal seats provide standard 2x2 air-conditioned seating. Business class features increased legroom, premium upholstery, and USB charging. VIP class is situated at the front or luxury section of the coach with ultra-wide 2x1 leather recliners, personal cup holders, zero-gravity recline, and dedicated entertainment.',
  },
  {
    question: 'Does Coastbus travel across the border to Uganda?',
    answer:
      'Yes, Coastbus operates daily direct executive services between Nairobi and Kampala via Eldoret and the Malaba/Busia border points. Fares start from KES 3,500.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="px-3 py-4">
      {/* Header */}
      <div className="flex items-center gap-2 mb-1.5 px-1">
        <div className="w-6 h-6 rounded-md bg-[#c41e1e] flex items-center justify-center text-white shadow-2xs">
          <HelpCircle className="w-3.5 h-3.5" />
        </div>
        <h2 className="text-base font-extrabold text-gray-950 tracking-tight">Coastbus Bus FAQ</h2>
      </div>
      <p className="text-[11px] text-gray-500 mb-3 px-1">
        Got questions? Here are quick answers to the most common booking and travel queries.
      </p>

      {/* Accordion */}
      <div className="space-y-2">
        {FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="bg-white border border-gray-200/80 rounded-xl overflow-hidden shadow-2xs transition-all"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full py-3 px-3.5 flex items-center justify-between text-left gap-2 text-xs font-bold text-gray-900 hover:text-[#c41e1e] transition-colors"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#c41e1e]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-3.5 pb-3.5 pt-0 text-[11px] text-gray-600 leading-relaxed border-t border-gray-100 bg-gray-50/50">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
