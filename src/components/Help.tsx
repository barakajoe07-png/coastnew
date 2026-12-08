import { HelpCircle, Mail, MessageSquare } from 'lucide-react';

export default function Help() {
  return (
    <div className="p-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-amber-600 border border-amber-200">
          <HelpCircle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-gray-900 mb-2">How can we help?</h2>
        <p className="text-gray-500 text-sm">Reach out to our Tahmeed East Africa customer support team 24/7.</p>
      </div>

      <div className="space-y-4">
        <div className="flex items-start gap-4 p-4 border border-amber-100 rounded-2xl shadow-sm bg-amber-50/30">
          <MessageSquare className="w-6 h-6 text-[#00a859] mt-1 shrink-0" />
          <div>
            <h3 className="font-bold text-gray-900">WhatsApp Live Desk</h3>
            <p className="text-sm text-gray-500 mb-2">Fastest way to reach our executive booking agents.</p>
            <a href="https://wa.me/254182150889" target="_blank" rel="noreferrer" className="text-[#00a859] font-bold">+254 182 150 889</a>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 border border-gray-100 rounded-2xl shadow-sm bg-gray-50">
          <Mail className="w-6 h-6 text-amber-600 mt-1 shrink-0" />
          <div>
            <h3 className="font-bold text-gray-900">Email Inquiries</h3>
            <p className="text-sm text-gray-500 mb-2">For general parcel, corporate charter and booking queries.</p>
            <a href="mailto:info@tahmeedbooking.com" className="text-amber-600 font-bold">info@tahmeedbooking.com</a>
          </div>
        </div>
      </div>
    </div>
  );
}
