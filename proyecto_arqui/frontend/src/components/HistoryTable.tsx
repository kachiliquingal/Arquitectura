'use client';
import { Loan } from '../types';
import { Clock, Calendar, User, Package, CheckCircle } from 'lucide-react';

interface HistoryTableProps {
  loans: Loan[];
  isAdmin: boolean;
  onReturn: (loanId: number, email: string) => void;
}

export default function HistoryTable({ loans, isAdmin, onReturn }: HistoryTableProps) {
  return (
    <div className="bg-[#002855]/30 backdrop-blur-md border border-white/10 rounded-[30px] overflow-hidden shadow-2xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/5 text-blue-200 text-[10px] uppercase tracking-[0.2em]">
              {isAdmin && <th className="p-5 font-black">Estudiante</th>}
              <th className="p-5 font-black">Equipo</th>
              <th className="p-5 font-black">Estado</th>
              <th className="p-5 font-black">Préstamo</th>
              <th className="p-5 font-black">Devolución</th>
              {isAdmin && <th className="p-5 font-black text-right">Acción</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {loans.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-10 text-center text-white/20 italic">No hay registros en la bitácora</td>
              </tr>
            ) : (
              loans.map((loan) => (
                <tr key={loan.loanId} className="hover:bg-white/5 transition-colors group">
                  {isAdmin && (
                    <td className="p-5">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-[10px] text-blue-300">
                           <User size={14} />
                        </div>
                        <span className="text-xs font-medium text-white/90">{loan.email}</span>
                      </div>
                    </td>
                  )}
                  <td className="p-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white">{loan.equipment}</span>
                      <span className="text-[10px] text-blue-300/50 uppercase">Cantidad: {loan.quantity}</span>
                    </div>
                  </td>
                  <td className="p-5">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                      loan.status === 'ACTIVE' 
                      ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' 
                      : 'bg-green-500/20 text-green-400 border border-green-500/30'
                    }`}>
                      {loan.status === 'ACTIVE' ? 'Pendiente' : 'Entregado'}
                    </span>
                  </td>
                  <td className="p-5 text-xs text-white/60 font-mono">
                    {new Date(loan.loanDate).toLocaleDateString()}
                  </td>
                  <td className="p-5 text-xs text-white/60 font-mono">
                    {loan.returnDate ? new Date(loan.returnDate).toLocaleDateString() : '---'}
                  </td>
                  {isAdmin && (
                    <td className="p-5 text-right">
                      {loan.status === 'ACTIVE' ? (
                        <button 
                          onClick={() => {
                            if (loan.email) {
                              onReturn(loan.loanId, loan.email);
                            } else {
                              alert("Error: El préstamo no tiene un email asociado.");
                            }
                          }}
                          className="bg-[#bf0911] hover:bg-red-700 text-white px-4 py-2 rounded-full text-[10px] font-black uppercase transition-all active:scale-95 shadow-lg shadow-red-900/20"
                        >
                          Devolver
                        </button>
                      ) : (
                        <span className="text-green-500/50 flex items-center justify-end gap-1 text-[10px] font-bold uppercase tracking-widest">
                          <CheckCircle size={14} /> Completado
                        </span>
                      )}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}