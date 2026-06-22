import { useState } from "react";
import { Send, Search, MoreVertical, Phone, Video } from "lucide-react";

const CONTACTS = [
  { id: 1, name: "Budi Santoso", avatar: "https://i.pravatar.cc/150?u=budi", lastMessage: "Terima kasih atas masukannya!", time: "10:30", unread: 2 },
  { id: 2, name: "Siti Rahmawati", avatar: "https://i.pravatar.cc/150?u=siti", lastMessage: "Artikelnya sangat bagus.", time: "Kemarin", unread: 0 },
  { id: 3, name: "Komunitas Penulis", avatar: "https://i.pravatar.cc/150?u=komunitas", lastMessage: "Andi: Jangan lupa deadline besok.", time: "Selasa", unread: 5 },
];

export default function ChatPage() {
  const [activeChat, setActiveChat] = useState(CONTACTS[0]);
  const [message, setMessage] = useState("");

  return (
    <div className="max-w-[1000px] mx-auto px-4 py-6 h-[calc(100vh-60px)]">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm h-full flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-[300px] border-r border-gray-200 flex flex-col bg-gray-50">
          <div className="p-4 border-b border-gray-200 bg-white">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Pesan</h2>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Cari obrolan..." 
                className="w-full bg-gray-100 text-sm rounded-full py-2 pl-9 pr-4 focus:outline-none focus:ring-2 focus:ring-[#0057b7]"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {CONTACTS.map((contact) => (
              <div 
                key={contact.id} 
                onClick={() => setActiveChat(contact)}
                className={`p-4 flex gap-3 cursor-pointer border-b border-gray-100 transition-colors ${activeChat.id === contact.id ? 'bg-blue-50/50' : 'hover:bg-white'}`}
              >
                <img src={contact.avatar} alt={contact.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-sm font-bold text-gray-900 truncate">{contact.name}</h3>
                    <span className="text-[11px] text-gray-400">{contact.time}</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">{contact.lastMessage}</p>
                </div>
                {contact.unread > 0 && (
                  <div className="w-5 h-5 bg-[#E53935] rounded-full flex items-center justify-center text-[10px] font-bold text-white mt-1">
                    {contact.unread}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-white">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-white shadow-sm z-10">
            <div className="flex items-center gap-3">
              <img src={activeChat.avatar} alt={activeChat.name} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <h3 className="font-bold text-gray-800">{activeChat.name}</h3>
                <span className="text-xs text-green-500">Online</span>
              </div>
            </div>
            <div className="flex items-center gap-4 text-gray-500">
              <Phone size={20} className="cursor-pointer hover:text-[#0057b7]" />
              <Video size={20} className="cursor-pointer hover:text-[#0057b7]" />
              <MoreVertical size={20} className="cursor-pointer hover:text-gray-800" />
            </div>
          </div>

          <div className="flex-1 p-4 bg-[#F5F7FA] overflow-y-auto flex flex-col gap-4">
            <div className="text-center text-xs text-gray-400 my-2">Hari ini</div>
            <div className="flex gap-3">
              <img src={activeChat.avatar} className="w-8 h-8 rounded-full" />
              <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[70%]">
                <p className="text-sm text-gray-800">Halo! Saya baru saja membaca artikel terbaru Anda.</p>
                <span className="text-[10px] text-gray-400 block mt-1 text-right">10:28</span>
              </div>
            </div>
            <div className="flex gap-3">
              <img src={activeChat.avatar} className="w-8 h-8 rounded-full" />
              <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[70%]">
                <p className="text-sm text-gray-800">{activeChat.lastMessage}</p>
                <span className="text-[10px] text-gray-400 block mt-1 text-right">10:30</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white border-t border-gray-200 flex gap-2">
            <input 
              type="text" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tulis pesan..." 
              className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0057b7]"
            />
            <button className="w-10 h-10 bg-[#0057b7] text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
              <Send size={18} className="-ml-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
