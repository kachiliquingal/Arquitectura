'use client';
import { useState, useEffect } from 'react';
import { Send, UserPlus, LayoutGrid, FileText, PlusCircle, Trash2 } from 'lucide-react'; 
import EquipmentCard from './EquipmentCard';

export default function AdminView() {
  const [formData, setFormData] = useState({ email: '', equipment: '', quantity: 1 });
  const [newEquipment, setNewEquipment] = useState({ name: '', type: '', quantity: 1 });
  const [inventory, setInventory] = useState([]); 
  const [loading, setLoading] = useState(false);
  const [reportEmail, setReportEmail] = useState('');
  const [userReport, setUserReport] = useState<any>(null);

  const API_URL = 'http://localhost:3001/api';

  const fetchInventory = async () => {
    try {
      const res = await fetch(`${API_URL}/loans/available`);
      const data = await res.json();
      if (res.ok) setInventory(data);
    } catch (error) {
      console.error("Error al cargar inventario:", error);
    }
  };

  const fetchUserReport = async () => {
    if (!reportEmail) return alert("Ingresa un correo");
    try {
      const response = await fetch(`${API_URL}/reports/user/${reportEmail}`);
      if (!response.ok) throw new Error('Usuario no encontrado');
      const data = await response.json();
      setUserReport(data);
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleAddEquipment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/loans/equipment`, { // URL correcta sin ":"
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEquipment), // Asegúrate que newEquipment tenga {name, type, quantity}
      });
      
      if (res.ok) {
        alert("Equipo agregado al inventario");
        setNewEquipment({ name: '', type: '', quantity: 1 });
        fetchInventory();
      } else {
        const err = await res.json();
        alert("Error: " + err.error);
      }
    } catch (error) {
      alert("Error de conexión al agregar equipo");
    }
  };

  // FUNCION PARA ELIMINAR (DELETE)
  const handleDeleteEquipment = async (id: number) => {
    if (!confirm("¿Seguro? Solo se borrará si no tiene préstamos activos.")) return;
    try {
      // CAMBIO CLAVE: ${API_URL}/loans/equipment/${id} (con barra, NO con puntos)
      const res = await fetch(`${API_URL}/loans/equipment/${id}`, { method: 'DELETE' }); //
      
      const data = await res.json();
      if (res.ok) {
        alert("Equipo eliminado");
        fetchInventory();
      } else {
        alert(data.error); // Aquí Postgres te dirá si hay préstamos activos
      }
    } catch (error) {
      alert("Error al intentar eliminar el equipo");
    }
  };

  const handleLoan = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/loans`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        alert("Préstamo registrado");
        setFormData({ email: '', equipment: '', quantity: 1 });
        fetchInventory(); 
      } else {
        const err = await res.json();
        alert(err.error);
      }
    } catch (error) {
      alert("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchInventory(); }, []);

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      
      {/* SECCIÓN: REPORTE DE USUARIO */}
      <div className="bg-white/5 border border-white/10 p-8 rounded-[35px] backdrop-blur-md">
        <div className="flex items-center gap-3 mb-6 border-l-4 border-blue-500 pl-4">
          <FileText className="text-white" size={24} />
          <h3 className="text-xl font-bold text-white uppercase tracking-wider">Reporte Consolidado (Mongo + Postgres)</h3>
        </div>
        <div className="flex gap-4 mb-6">
          <input 
            type="email" placeholder="correo@uce.edu.ec"
            className="flex-1 bg-black/20 border border-white/10 rounded-full py-3 px-6 text-white outline-none focus:ring-2 focus:ring-blue-500"
            value={reportEmail}
            onChange={(e) => setReportEmail(e.target.value)}
          />
          <button onClick={fetchUserReport} className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-full font-bold transition-all">
            Consultar
          </button>
        </div>

        {userReport && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-black/30 rounded-2xl border border-white/5">
            <div>
              <h4 className="text-blue-400 font-black text-xs uppercase mb-3">Perfil Estudiante (MongoDB)</h4>
              <p className="text-white"><strong>Nombre:</strong> {userReport.user.name}</p>
              <p className="text-white"><strong>Estado:</strong> {userReport.user.active ? '✅ Activo' : '❌ Inactivo'}</p>
            </div>
            <div>
              <h4 className="text-[#bf0911] font-black text-xs uppercase mb-3">Historial Préstamos (Postgres)</h4>
              <div className="max-h-32 overflow-y-auto space-y-2">
                {userReport.loans.map((l: any) => (
                  <div key={l.loanId} className="text-xs text-white/70 bg-white/5 p-2 rounded">
                    {l.equipment} - <span className={l.status === 'ACTIVE' ? 'text-green-400' : 'text-gray-500'}>{l.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SECCIÓN: AGREGAR EQUIPO */}
      <div className="bg-white/5 border border-white/10 p-8 rounded-[35px]">
        <div className="flex items-center gap-3 mb-8 border-l-4 border-green-500 pl-4">
          <PlusCircle className="text-white" size={24} />
          <h3 className="text-xl font-bold text-white tracking-tight">Nuevo Ingreso a Inventario</h3>
        </div>
        <form onSubmit={handleAddEquipment} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input type="text" placeholder="Nombre" required className="bg-white/5 border border-white/10 rounded-full py-3 px-6 text-white" 
            value={newEquipment.name} onChange={(e) => setNewEquipment({...newEquipment, name: e.target.value})} />
          <input type="text" placeholder="Tipo" required className="bg-white/5 border border-white/10 rounded-full py-3 px-6 text-white"
            value={newEquipment.type} onChange={(e) => setNewEquipment({...newEquipment, type: e.target.value})} />
          <input type="number" placeholder="Cant." required className="bg-white/5 border border-white/10 rounded-full py-3 px-6 text-white"
            value={newEquipment.quantity} onChange={(e) => setNewEquipment({...newEquipment, quantity: parseInt(e.target.value)})} />
          <button type="submit" className="bg-green-600 hover:bg-green-700 text-white rounded-full font-bold">Añadir Stock</button>
        </form>
      </div>

      {/* SECCIÓN: PRESTAMO */}
      <div className="bg-[#002855]/40 border border-white/10 p-8 rounded-[35px]">
        <div className="flex items-center gap-3 mb-8 border-l-4 border-[#bf0911] pl-4">
          <UserPlus className="text-white" size={24} />
          <h3 className="text-2xl font-bold text-white tracking-tight">Registro de Préstamo</h3>
        </div>
        <form onSubmit={handleLoan} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <input type="email" required placeholder="estudiante@uce.edu.ec" className="bg-white/5 border border-white/10 rounded-full py-4 px-6 text-white"
            value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}/>
          <input type="number" required placeholder="ID del Equipo" className="bg-white/5 border border-white/10 rounded-full py-4 px-6 text-white"
            value={formData.equipment} onChange={(e) => setFormData({...formData, equipment: e.target.value})}/>
          <div className="flex gap-4">
            <input type="number" min="1" required className="flex-1 bg-white/5 border border-white/10 rounded-full py-4 px-6 text-white"
              value={formData.quantity} onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value)})}/>
            <button type="submit" disabled={loading} className="bg-[#bf0911] p-4 rounded-full text-white"><Send size={24} /></button>
          </div>
        </form>
      </div>

      {/* INVENTARIO CON BOTÓN ELIMINAR */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 border-l-4 border-blue-500 pl-4">
          <LayoutGrid className="text-white" size={24} />
          <h3 className="text-xl font-bold text-white uppercase tracking-widest">Inventario Real</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {inventory.map((item: any) => (
            <div key={item.id} className="relative group">
              <EquipmentCard name={item.name} type={item.type} available={item.availableQuantity} total={item.totalQuantity} />
              <button 
                onClick={() => handleDeleteEquipment(item.id)}
                className="absolute top-4 right-4 p-2 bg-red-600/20 hover:bg-red-600 text-red-500 hover:text-white rounded-full transition-all opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}