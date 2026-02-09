'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/layout/Sidebar';
import AdminView from '../components/AdminView';
import StudentView from '../components/StudentView';
import HistoryTable from '../components/HistoryTable';
import { History, Search } from 'lucide-react';

export default function DashboardPage() {
  const { user, isInitialized } = useAuth();
  const [view, setView] = useState('inicio');
  const [allLoans, setAllLoans] = useState([]);
  const [searchTerm, setSearchTerm] = useState(''); // Estado para la búsqueda
  const router = useRouter();

  const fetchAllLoans = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/loans/all');
      const data = await res.json();
      if (res.ok) setAllLoans(data);
    } catch (error) { console.error(error); }
  };

  useEffect(() => {
    if (isInitialized && !user) router.push('/login');
    if (user?.role === 'ADMIN') fetchAllLoans();
  }, [user, isInitialized, router]);

  const handleReturn = async (loanId: number, email: string) => {
    try {
      const res = await fetch(`http://localhost:3001/api/loans/return/${loanId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      if (res.ok) {
        alert("Equipo devuelto y stock actualizado");
        fetchAllLoans(); 
      }
    } catch (error) { alert("Error al procesar devolución"); }
  };

  // Lógica de filtrado por correo
  const filteredLoans = allLoans.filter((loan: any) => 
    loan.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isInitialized || !user) return null;

  const instanceId = process.env.NEXT_PUBLIC_INSTANCE_ID;

  return (
    
    <div className="relative flex min-h-screen w-full bg-[#001d3d] overflow-hidden text-white font-sans">
      <div className="fixed bottom-4 right-4 bg-red-600 text-white px-4 py-2 rounded-full text-xs font-bold z-50">
        Instance: {instanceId}
      </div>
      <Sidebar currentView={view} setView={setView} />
      
      <main className="flex-1 relative z-10 p-10 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          
          <div className="flex justify-between items-end mb-10 border-b border-white/10 pb-6">
            <div>
              <h1 className="text-4xl font-black italic tracking-tighter uppercase">
                {view === 'inicio' ? 'Panel Principal' : 'Historial Global'}
              </h1>
              <p className="text-blue-200/50 font-medium">Laboratorio I+D - Facultad de Ingeniería</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-black bg-white/10 px-4 py-2 rounded-full tracking-[0.3em] uppercase">
                Usuario: {user.name.split(' ')[0]}
              </span>
            </div>
          </div>

          {view === 'inicio' ? (
            user.role === 'ADMIN' ? <AdminView /> : <StudentView />
          ) : (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-6">
              {/* Buscador y Título */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-l-4 border-[#bf0911] pl-4">
                <div className="flex items-center gap-3">
                  <History className="text-white" size={24} />
                  <h3 className="text-xl font-bold text-white uppercase tracking-tight">Bitácora de Movimientos</h3>
                </div>
                
                {/* Input de Búsqueda */}
                <div className="relative w-full md:w-96">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <input 
                    type="text"
                    placeholder="Buscar por correo del estudiante..."
                    className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-12 pr-6 text-sm text-white outline-none focus:ring-2 focus:ring-[#bf0911] transition-all placeholder:text-white/20"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <HistoryTable 
                loans={filteredLoans} // Pasamos los datos filtrados
                isAdmin={user.role === 'ADMIN'} 
                onReturn={handleReturn} 
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}