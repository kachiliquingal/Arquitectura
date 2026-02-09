'use client';
import { useAuth } from '../../context/AuthContext';
import { Home, History, LogOut, Settings } from 'lucide-react';

interface SidebarProps {
  currentView: string;
  setView: (view: string) => void;
}

export default function Sidebar({ currentView, setView }: SidebarProps) {
  const { user, logout } = useAuth();
  const menuItems = [
    { id: 'inicio', label: 'Panel Principal', icon: Home },
    ...(user?.role === 'ADMIN' ? [
      { id: 'historial', label: 'Historial Global', icon: History },
    ] : []),
  ];

  return (
    <aside className="relative z-20 w-72 bg-[#002855]/95 backdrop-blur-2xl border-r border-white/10 flex flex-col h-screen transition-all shadow-2xl">
      
      <div className="p-8 border-b border-white/10 flex flex-col items-center gap-3">
        <div className="bg-white p-2 rounded-xl shadow-inner">
          <span className="text-[#002855] font-black text-2xl tracking-tighter">UCE</span>
        </div>
        <h1 className="text-sm font-bold text-white tracking-[0.2em] text-center">
          LABORATORIO <span className="text-[#bf0911]">I+D</span>
        </h1>
      </div>

      <div className="p-6">
        <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center gap-4">
          <div className="h-10 w-10 bg-[#bf0911] rounded-full flex items-center justify-center font-bold text-white shadow-lg">
            {user?.name?.[0]}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-black text-white truncate uppercase">{user?.name}</p>
            <p className="text-[10px] text-blue-300/50 font-mono truncate">{user?.role}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-3">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all duration-300 group ${
              currentView === item.id 
                ? 'bg-[#bf0911] text-white shadow-[0_10px_20px_rgba(191,9,17,0.3)] ring-1 ring-white/30' 
                : 'text-blue-100/70 hover:bg-white/5 hover:text-white'
            }`}
          >
            <item.icon 
              size={20} 
              className={`transition-transform duration-300 group-hover:scale-110 ${
                currentView === item.id ? 'text-white' : 'text-blue-300'
              }`} 
            />
            <span className="font-bold text-sm tracking-wide">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-white/10 bg-black/10">
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 p-4 text-white bg-white/5 hover:bg-[#bf0911] rounded-xl transition-all duration-300 font-bold text-xs uppercase tracking-widest group"
        >
          <LogOut size={18} className="group-hover:rotate-12 transition-transform" />
          Cerrar Sesión
        </button>
      </div>
    </aside>
  );
}