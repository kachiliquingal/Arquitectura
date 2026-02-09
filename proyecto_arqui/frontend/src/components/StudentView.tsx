'use client';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Loan } from '../types';
import { Clock, Package, CheckCircle, LayoutGrid, Info } from 'lucide-react';
import  EquipmentCard  from './EquipmentCard';

function EquipmentStockCard({ item }: { item: any }) {
  const available = item.availableQuantity; 
  const total = item.totalQuantity;
  const percentage = (available / total) * 100;

  return (
    <div className="bg-white/5 border border-white/10 p-5 rounded-[25px] hover:bg-white/10 transition-all">
      <div className="flex justify-between items-start mb-3">
        <span className="text-[10px] font-black bg-[#bf0911]/20 text-[#ff4d4d] px-2 py-1 rounded-md uppercase">
          {item.type}
        </span>
        <span className={`text-xs font-bold ${available > 0 ? 'text-green-400' : 'text-red-500'}`}>
          {available} en stock
        </span>
      </div>
      <h4 className="text-white font-bold text-sm mb-3">{item.name}</h4>
      <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
        <div 
          className="bg-[#bf0911] h-full transition-all duration-1000" 
          style={{ width: `${percentage || 0}%` }}
        />
      </div>
    </div>
  );
}

export default function StudentView() {
  const { user } = useAuth();
  const [loans, setLoans] = useState<Loan[]>([]);
  const [inventory, setInventory] = useState([]); 
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      // 1. Consultar inventario disponible (Ruta corregida en el backend)
      const invRes = await fetch('http://localhost:3001/api/loans/available');
      const invData = await invRes.json();
      if (invRes.ok) setInventory(invData);

      // 2. Consultar préstamos del usuario
      const loanRes = await fetch(`http://localhost:3001/api/loans/${user?.email}`);
      const loanData = await loanRes.json();
      if (loanRes.ok) setLoans(loanData);
      
    } catch (error) {
      console.error("Error consultando la base de datos:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.email) fetchData();
  }, [user]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-64 text-white gap-4">
      <div className="w-8 h-8 border-4 border-[#bf0911] border-t-transparent rounded-full animate-spin"></div>
      <p className="animate-pulse text-sm">Cargando datos de Laboratorio UCE...</p>
    </div>
  );

  return (
    <div className="space-y-10 animate-in fade-in zoom-in duration-700 p-4">
      
      <section className="space-y-6">
        <div className="flex items-center gap-3 border-l-4 border-[#bf0911] pl-4">
          <LayoutGrid className="text-white" size={20} />
          <div>
            <h3 className="text-xl font-bold text-white">Equipos Disponibles</h3>
            <p className="text-xs text-blue-200/50">Consulta lo que puedes solicitar hoy</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
          {inventory.map((item: any) => (
            <EquipmentCard 
              key={item.id}
              name={item.name}
              type={item.type}
              available={item.availableQuantity} 
              total={item.totalQuantity}
            />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between border-l-4 border-blue-500 pl-4">
          <div className="flex items-center gap-3">
            <Package className="text-white" size={20} />
            <div>
              <h3 className="text-xl font-bold text-white">Mi Actividad</h3>
              <p className="text-xs text-blue-200/50">Historial de tus solicitudes</p>
            </div>
          </div>
          <div className="bg-white/5 px-4 py-2 rounded-full text-[10px] font-black text-blue-300 border border-white/10 uppercase tracking-widest">
            {loans.length} Registros
          </div>
        </div>

        {loans.length === 0 ? (
          <div className="bg-white/5 p-12 rounded-[35px] border border-dashed border-white/10 text-center">
            <Info className="mx-auto text-white/20 mb-4" size={40} />
            <p className="text-white/40 font-medium">No tienes préstamos registrados aún.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {loans.map((loan) => (
              <div key={loan.loanId} className="group bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-[30px] hover:bg-white/10 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-[#bf0911]/20 transition-colors">
                    <Package className="text-blue-300 group-hover:text-[#ff4d4d]" size={20} />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                    loan.status === 'ACTIVE' 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                    : 'bg-white/5 text-white/30 border border-white/10'
                  }`}>
                    {loan.status === 'ACTIVE' ? 'En Posesión' : 'Devuelto'}
                  </span>
                </div>
                
                <h4 className="text-lg font-bold text-white mb-1">{loan.equipment}</h4>
                <p className="text-xs text-blue-200/50 mb-4">Cantidad solicitada: {loan.quantity}</p>
                
                <div className="flex items-center gap-4 text-[10px] text-white/40 pt-4 border-t border-white/5 font-mono">
                  <div className="flex items-center gap-1.5">
                    <Clock size={12} className="text-[#bf0911]" /> 
                    {new Date(loan.loanDate).toLocaleDateString()}
                  </div>
                  {loan.status !== 'ACTIVE' && (
                    <div className="flex items-center gap-1.5 text-green-500/60">
                      <CheckCircle size={12} /> Entregado
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}