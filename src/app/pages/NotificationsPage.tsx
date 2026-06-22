import { Bell, CheckCircle, MessageCircle, Heart, UserPlus } from "lucide-react";

const NOTIFICATIONS = [
  { id: 1, type: "like", content: "Budi Santoso menyukai artikel Anda 'Membangun Solidaritas di Era Digital'.", time: "2 jam yang lalu", icon: Heart, color: "text-red-500", bg: "bg-red-50" },
  { id: 2, type: "comment", content: "Siti Rahmawati mengomentari tulisan Anda.", time: "5 jam yang lalu", icon: MessageCircle, color: "text-blue-500", bg: "bg-blue-50" },
  { id: 3, type: "follow", content: "Andi Saputra mulai mengikuti Anda.", time: "1 hari yang lalu", icon: UserPlus, color: "text-green-500", bg: "bg-green-50" },
  { id: 4, type: "system", content: "Selamat! Artikel Anda menjadi Headline hari ini.", time: "2 hari yang lalu", icon: CheckCircle, color: "text-yellow-600", bg: "bg-yellow-50" },
];

export default function NotificationsPage() {
  return (
    <div className="max-w-[800px] mx-auto px-4 py-8 min-h-[70vh]">
      <div className="flex items-center gap-3 mb-6">
        <Bell size={24} className="text-[#0057b7]" />
        <h1 className="text-2xl font-bold text-gray-900">Notifikasi</h1>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
        {NOTIFICATIONS.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {NOTIFICATIONS.map((notif) => {
              const Icon = notif.icon;
              return (
                <div key={notif.id} className="p-4 hover:bg-gray-50 transition-colors flex gap-4 cursor-pointer">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${notif.bg} ${notif.color}`}>
                    <Icon size={18} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-800 leading-snug">{notif.content}</p>
                    <span className="text-xs text-gray-400 mt-1 block">{notif.time}</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-12 text-center text-gray-500">
            <Bell size={48} className="mx-auto mb-4 text-gray-300" />
            <p>Belum ada notifikasi baru.</p>
          </div>
        )}
      </div>
    </div>
  );
}
