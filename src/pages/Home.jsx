import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Layout, User as UserIcon, Settings, Bell } from 'lucide-react';

const Home = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = localStorage.getItem('user');
    if (data) {
      setUser(JSON.parse(data));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
            <Layout size={22} />
          </div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">IT-Dash</span>
        </div>
        
        <div className="flex items-center gap-6">
          <Bell className="text-slate-400 cursor-pointer hover:text-indigo-600 transition-colors" size={20} />
          <div className="h-8 w-[1px] bg-slate-200"></div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-800">{user?.nama}</p>
              <p className="text-xs text-slate-500 capitalize">{user?.username}</p>
            </div>
            <button 
              onClick={handleLogout}
              className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-all"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-8">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900">Dashboard Utama</h1>
          <p className="text-slate-500 mt-1">Selamat datang kembali, sistem siap digunakan.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card Info User */}
          <div className="md:col-span-2 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-800">Profil Pengguna</h3>
                <p className="text-sm text-slate-500">Data login yang tersimpan di sesi ini.</p>
              </div>
              <UserIcon className="text-indigo-200" size={40} />
            </div>
            
            <div className="space-y-4">
              <div className="flex border-b border-slate-50 pb-4">
                <span className="w-32 text-slate-400 text-sm">Nama Lengkap</span>
                <span className="font-semibold text-slate-700">{user?.nama}</span>
              </div>
              <div className="flex border-b border-slate-50 pb-4">
                <span className="w-32 text-slate-400 text-sm">Username</span>
                <span className="font-semibold text-slate-700">@{user?.username}</span>
              </div>
              <div className="flex">
                <span className="w-32 text-slate-400 text-sm">Status Akun</span>
                <span className="px-3 py-1 bg-green-100 text-green-600 text-xs font-bold rounded-full uppercase tracking-wider">Aktif</span>
              </div>
            </div>
          </div>

          {/* Card Quick Action */}
          <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-lg shadow-indigo-100 flex flex-col justify-between">
            <div>
              <Settings size={32} className="mb-4 opacity-50" />
              <h3 className="text-xl font-bold">Pusat Kontrol</h3>
              <p className="text-indigo-100 text-sm mt-2 flex-grow">Akses cepat ke pengaturan sistem dan manajemen database.</p>
            </div>
            <button className="mt-6 w-full py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-sm font-semibold transition-all">
              Buka Pengaturan
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;