import { useState } from "react";
import { User, Lock, Bell, Eye, Shield, Save } from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  const TABS = [
    { id: "profile", label: "Profil Saya", icon: User },
    { id: "security", label: "Keamanan", icon: Lock },
    { id: "notifications", label: "Notifikasi", icon: Bell },
    { id: "privacy", label: "Privasi", icon: Eye },
    { id: "account", label: "Akun", icon: Shield },
  ];

  return (
    <div className="max-w-[1000px] mx-auto px-4 py-8 min-h-[70vh]">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Pengaturan</h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-[250px] flex-shrink-0">
          <div className="bg-white border border-gray-100 rounded-xl p-2 shadow-sm">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    activeTab === tab.id ? "bg-blue-50 text-[#0057b7]" : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white border border-gray-100 rounded-xl p-6 md:p-8 shadow-sm">
          {activeTab === "profile" && (
            <div className="space-y-6 animate-fadeIn">
              <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Informasi Profil</h2>
              
              <div className="flex items-center gap-6 mb-6">
                <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-20 h-20 rounded-full object-cover border border-gray-200" />
                <div>
                  <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded text-sm font-medium hover:bg-gray-200 transition-colors mr-2">Ubah Foto</button>
                  <button className="text-red-500 text-sm font-medium hover:underline">Hapus</button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Nama Lengkap</label>
                  <input type="text" defaultValue="Ahmad Kompasianer" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#0057b7]" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Username</label>
                  <input type="text" defaultValue="@ahmadk" className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-gray-50" readOnly />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-gray-700">Bio</label>
                  <textarea rows={4} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#0057b7]" defaultValue="Penulis lepas yang suka berbagi pengalaman seputar teknologi dan kehidupan sehari-hari." />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button className="bg-[#0057b7] text-white px-6 py-2 rounded font-bold flex items-center gap-2 hover:bg-blue-700 transition-colors">
                  <Save size={16} /> Simpan Perubahan
                </button>
              </div>
            </div>
          )}

          {activeTab !== "profile" && (
            <div className="flex flex-col items-center justify-center h-48 text-gray-400">
              <Shield size={48} className="mb-4 opacity-50" />
              <p>Pengaturan {TABS.find(t => t.id === activeTab)?.label} sedang dalam pengembangan.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
