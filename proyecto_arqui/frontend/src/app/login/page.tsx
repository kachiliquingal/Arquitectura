'use client';
import { useState, FormEvent } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Lock, User, Eye, EyeOff, AlertCircle } from 'lucide-react'; 
import { useEffect } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [instanceId, setInstanceId] = useState<string | null>(null);
  
  useEffect(() => {
    fetch("/api/instance")
      .then(res => res.json())
      .then(data => setInstanceId(data.instanceId))
      .catch(() => setInstanceId("unknown"));
  }, []);

  const { login } = useAuth();

  const validateForm = () => {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailRegex.test(email)) {
      setError('Ingresa un correo institucional válido.');
      return false;
    }
    if (password.length < 3) {
      setError('La contraseña debe tener al menos 4 caracteres.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validateForm()) return;
    setLoading(true);
    try {
      await login(email, password);
    } catch (err) {
      setError('Error de conexión con el servidor UCE.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#002855]">
      <div className="fixed bottom-4 right-4 bg-red-600 text-white px-4 py-2 rounded-full text-xs font-bold z-50">
        Instance: {instanceId}
      </div>
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: "url('/background.jpg')" }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#002855]/90 via-[#002855]/80 to-[#bf0911]/20"></div>

      <div className="relative z-10 w-full max-w-[420px] mx-4">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
          
          <div className="flex flex-col items-center mb-10">
            <div className="h-20 w-20 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg border-4 border-[#bf0911]">
              <span className="text-[#002855] font-black text-2xl">UCE</span>
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Bienvenido</h2>
            <p className="text-blue-100/60 text-sm mt-1">Laboratorio de I+D</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-[#bf0911]/20 border border-[#bf0911]/50 rounded-2xl flex items-center gap-3 text-white text-sm">
              <AlertCircle size={18} className="text-[#bf0911] shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Correo Institucional"
                className="w-full bg-white/10 border border-white/20 rounded-full py-3 px-6 text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-[#bf0911] transition-all"
                onChange={(e) => setEmail(e.target.value)}
              />
              <User className="absolute right-5 top-3 text-white/40" size={20} />
            </div>

            <div className="relative group">
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Contraseña"
                className="w-full bg-white/10 border border-white/20 rounded-full py-3 px-6 text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-[#bf0911] transition-all"
                onChange={(e) => setPassword(e.target.value)}
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-3 text-white/40"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <button 
              disabled={loading}
              className="w-full bg-[#bf0911] hover:bg-[#a0080e] text-white py-3 rounded-full font-bold text-lg shadow-lg transform active:scale-95 transition-all flex items-center justify-center"
            >
              {loading ? <div className="h-6 w-6 border-2 border-white border-t-transparent animate-spin rounded-full"></div> : 'Ingresar'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}