import { useState } from "react";
import { Calendar, MapPin, Users, Share2, CheckCircle } from "lucide-react";
import { EVENTS } from "../data/mockData";

export default function EventPage() {
  const [registered, setRegistered] = useState(false);
  const ev = EVENTS[0]; // Featured Event

  return (
    <div className="max-w-[1000px] mx-auto px-4 py-8">
      {registered && (
        <div className="mb-6 bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl flex items-center gap-3">
          <CheckCircle className="text-green-600" size={24} />
          <div>
            <h4 className="font-bold">Pendaftaran Berhasil!</h4>
            <p className="text-sm">Tiket dan detail acara telah dikirim ke email Anda.</p>
          </div>
        </div>
      )}

      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden mb-8">
        <div className="relative h-[300px] md:h-[400px]">
          <img src={ev.image} alt={ev.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 md:p-8">
            <span className="text-xs font-bold bg-[#E53935] text-white px-2 py-1 rounded uppercase tracking-wider mb-3 inline-block">Event Kompasiana</span>
            <h1 className="text-2xl md:text-4xl font-bold text-white mb-2 leading-tight">{ev.title}</h1>
            <p className="text-gray-200 text-sm md:text-base max-w-2xl">Mari bergabung dalam acara eksklusif bersama para pakar dan penulis terbaik. Tingkatkan wawasan dan perbanyak koneksi Anda.</p>
          </div>
        </div>

        <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8">
          {/* Main Info */}
          <div className="flex-1 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 border-b pb-2">Deskripsi Acara</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                Acara ini dirancang khusus untuk mempertemukan komunitas, penulis, dan pakar di berbagai bidang. 
                Dalam sesi ini, kita akan membahas tren terbaru, cara efektif menulis artikel viral, serta tips monetisasi blog. 
                Jangan lewatkan kesempatan langka ini untuk bertanya langsung kepada para pemateri.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 border-b pb-2">Jadwal & Lokasi</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-50 text-[#0057b7] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{ev.date}</p>
                    <p className="text-sm text-gray-500">Pukul 09:00 WIB - Selesai</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-50 text-[#0057b7] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{ev.location}</p>
                    <p className="text-sm text-gray-500">Gedung Kompas Gramedia, Palmerah, Jakarta</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Registration Card */}
          <div className="w-full md:w-[320px] flex-shrink-0">
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 sticky top-24 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Tiket Masuk</h3>
              <p className="text-sm text-gray-600 mb-6 flex items-center gap-2"><Users size={16}/> {ev.participants} Terdaftar</p>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center p-3 bg-white border border-[#0057b7] rounded-lg shadow-sm">
                  <div>
                    <p className="font-bold text-gray-800">Reguler</p>
                    <p className="text-xs text-green-600 font-bold">Gratis</p>
                  </div>
                  <input type="radio" checked readOnly className="text-[#0057b7]" />
                </div>
              </div>

              {!registered ? (
                <button 
                  onClick={() => setRegistered(true)}
                  className="w-full bg-[#0057b7] hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all shadow-md hover:-translate-y-0.5"
                >
                  DAFTAR SEKARANG
                </button>
              ) : (
                <button disabled className="w-full bg-gray-300 text-gray-500 font-bold py-3 rounded-lg cursor-not-allowed">
                  SUDAH TERDAFTAR
                </button>
              )}

              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-[#0057b7] font-medium cursor-pointer hover:underline">
                <Share2 size={16} /> Bagikan Event Ini
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
