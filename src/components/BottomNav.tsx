import { Home, Printer, HelpCircle, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const tabs = [
    { id: 'home',    label: 'Home',         Icon: Home },
    { id: 'print',   label: 'Print Ticket', Icon: Printer },
    { id: 'help',    label: 'Help',         Icon: HelpCircle },
    { id: 'account', label: 'Account',      Icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pb-safe">
      <div className="w-full md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto bg-[#2147c9] border-t border-[#173aa9] shadow-2xl flex items-center justify-around h-[58px] px-2">
        {tabs.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 h-full transition-all group cursor-pointer"
            >
              <div className={`p-1 rounded-lg transition-all ${active ? 'text-white' : 'text-blue-100 group-hover:text-white'}`}>
                <Icon className="w-5 h-5 stroke-[2]" />
              </div>
              <span className={`text-[10px] font-bold tracking-tight transition-colors ${active ? 'text-white' : 'text-blue-100 group-hover:text-white'}`}>
                {label}
              </span>
              {active && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#e11d48] -mt-0.5 shadow-xs" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
