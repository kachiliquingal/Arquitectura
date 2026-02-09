interface EquipmentCardProps {
  name: string;
  type: string;
  available: number;
  total: number;
}

export default function EquipmentCard({ name, type, available, total }: EquipmentCardProps) {
  const percentage = total > 0 ? (available / total) * 100 : 0;

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-5 hover:border-[#bf0911]/50 transition-all group flex flex-col h-full w-full backdrop-blur-sm">
      <div className="flex justify-between items-start mb-4">
        <span className="text-[10px] font-black bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full uppercase tracking-widest">
          {type}
        </span>
        <span className={`text-xs font-bold ${available === 0 ? 'text-red-500' : 'text-green-400'}`}>
          {available} disponibles
        </span>
      </div>
      
      <h4 className="text-white font-bold text-lg group-hover:text-[#bf0911] transition-colors mb-4 flex-grow">
        {name}
      </h4>

      <div className="mt-auto">
        <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-700 ${available === 0 ? 'bg-red-600' : 'bg-[#bf0911]'}`} 
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className="text-[10px] text-white/30 mt-2 italic text-right">Total en lab: {total}</p>
      </div>
    </div>
  );
}