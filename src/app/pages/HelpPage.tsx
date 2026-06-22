import { useState } from "react";
import { Search, ChevronDown, ChevronUp, HelpCircle, Mail, MessageSquare } from "lucide-react";

const FAQS = [
  { q: "Bagaimana cara menulis artikel di Kompasiana?", a: "Anda dapat mengklik tombol 'Tulis' yang memiliki ikon pensil di pojok kanan atas layar setelah Anda login. Anda akan diarahkan ke halaman editor untuk mulai menulis." },
  { q: "Apakah tulisan saya langsung tayang?", a: "Ya, sebagian besar tulisan langsung tayang di profil Anda dan feed 'Terbaru'. Namun, untuk tampil di 'Headline' atau 'Topik Pilihan', artikel akan melalui kurasi tim editor kami." },
  { q: "Bagaimana cara mendapatkan centang biru (Terverifikasi)?", a: "Centang biru diberikan kepada penulis yang telah melengkapi data diri, aktif menulis, dan artikelnya sering masuk ke Headline atau memiliki kualitas yang konsisten." },
  { q: "Saya lupa kata sandi, apa yang harus saya lakukan?", a: "Anda bisa mengklik tautan 'Lupa Kata Sandi' pada halaman login. Tautan untuk mereset kata sandi akan dikirim ke email terdaftar Anda." },
];

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="max-w-[800px] mx-auto px-4 py-8 min-h-[70vh]">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Pusat Bantuan</h1>
        <p className="text-gray-600 mb-6">Punya pertanyaan atau kendala? Kami siap membantu.</p>
        <div className="relative max-w-[500px] mx-auto shadow-sm">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Cari topik bantuan (contoh: cara verifikasi akun)" 
            className="w-full bg-white border border-gray-300 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-[#0057b7]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white border border-gray-100 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <div className="w-12 h-12 bg-blue-50 text-[#0057b7] rounded-full flex items-center justify-center mx-auto mb-4">
            <HelpCircle size={24} />
          </div>
          <h3 className="font-bold text-gray-800 mb-2">Panduan Penulis</h3>
          <p className="text-sm text-gray-500">Pelajari cara menulis, formatting, dan aturan di Kompasiana.</p>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare size={24} />
          </div>
          <h3 className="font-bold text-gray-800 mb-2">Komunitas</h3>
          <p className="text-sm text-gray-500">Gabung grup diskusi, event kopdar, dan webinar eksklusif.</p>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <div className="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail size={24} />
          </div>
          <h3 className="font-bold text-gray-800 mb-2">Hubungi Kami</h3>
          <p className="text-sm text-gray-500">Tidak menemukan jawaban? Kirim pesan ke tim Support.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">Pertanyaan yang Sering Diajukan (FAQ)</h2>
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        {FAQS.map((faq, idx) => (
          <div key={idx} className={`border-b border-gray-100 last:border-0`}>
            <button 
              onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
            >
              <span className="font-bold text-gray-800">{faq.q}</span>
              {openFaq === idx ? <ChevronUp size={18} className="text-gray-500" /> : <ChevronDown size={18} className="text-gray-500" />}
            </button>
            {openFaq === idx && (
              <div className="p-4 pt-0 text-gray-600 text-sm leading-relaxed bg-gray-50">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
