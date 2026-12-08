import { Printer, Search } from 'lucide-react';

export default function PrintTicket() {
  return (
    <div className="p-6 text-center">
      <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-amber-600 border border-amber-200">
        <Printer className="w-8 h-8" />
      </div>
      <h2 className="text-2xl font-black text-gray-900 mb-2">Print Boarding Pass</h2>
      <p className="text-gray-500 mb-8 text-sm">Enter your Coastbus booking reference or phone number to retrieve your ticket.</p>
      
      <div className="relative border border-gray-300 rounded-2xl p-3 focus-within:border-amber-500 focus-within:ring-1 focus-within:ring-amber-500 transition-all mb-4 text-left bg-white">
        <label className="block text-xs font-semibold text-gray-500 mb-1">Ticket / Reference Number</label>
        <div className="flex items-center gap-3 relative">
          <Search className="w-5 h-5 text-gray-400 shrink-0" />
          <input 
            type="text" 
            placeholder="e.g. THM-892401"
            className="w-full font-bold text-gray-900 outline-none bg-transparent text-base"
          />
        </div>
      </div>
      
      <button className="w-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold py-4 rounded-2xl transition-all text-base shadow-md active:scale-95">
        Retrieve &amp; Print Ticket
      </button>
    </div>
  );
}
