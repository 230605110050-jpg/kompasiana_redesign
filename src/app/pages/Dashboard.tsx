import { useState } from "react";
import { Link } from "react-router";
import {
  FileText, Eye, MessageCircle, Users, TrendingUp,
  Image as ImageIcon, Edit3, Target, Trophy, ChevronRight,
  ThumbsUp, Calendar, ArrowUpRight, BarChart2, PieChart,
  PlusCircle, LayoutDashboard, ChevronDown
} from "lucide-react";

// ─── MOCK DATA ───────────────────────────────────────────────────────────────

const ANALYTICS = [
  { label: "Total Artikel", value: "25", icon: <FileText size={20} />, trend: "+2", trendLabel: "bulan ini", isUp: true },
  { label: "Total Pembaca", value: "12.500", icon: <Eye size={20} />, trend: "15%", trendLabel: "vs bulan lalu", isUp: true },
  { label: "Total Komentar", value: "320", icon: <MessageCircle size={20} />, trend: "5%", trendLabel: "vs bulan lalu", isUp: true },
  { label: "Followers", value: "580", icon: <Users size={20} />, trend: "8%", trendLabel: "vs bulan lalu", isUp: true },
];

const TOP_ARTICLES = [
  { id: 1, title: "AI dan Dunia Kerja: Ancaman atau Peluang Baru?", views: "1.250", comments: "56" },
  { id: 2, title: "Tips Freelance: Bertahan di Tengah Ketidakpastian Ekonomi", views: "980", comments: "43" },
  { id: 3, title: "Belajar UX Design Secara Otodidak untuk Pemula", views: "850", comments: "30" },
];

const TRENDING_TOPICS = [
  { tag: "#Teknologi", status: "Naik" },
  { tag: "#Bisnis", status: "Naik" },
  { tag: "#Pendidikan", status: "Naik" },
  { tag: "#AI", status: "Naik" },
  { tag: "#Karir", status: "Naik" },
];

const READER_INSIGHTS = [
  { label: "25-34 tahun (Millennials)", percentage: 45, color: "bg-[#2158A7]" },
  { label: "Mahasiswa", percentage: 35, color: "bg-[#4285F4]" },
  { label: "Karyawan Swasta", percentage: 28, color: "bg-[#8AB4F8]" },
];

const MY_ARTICLES = [
  { id: 1, title: "Mengapa Generasi Z Lebih Memilih Kerja Remote daripada Bekerja di Kantor?", date: "10 Juni 2026", views: "1.250", comments: "45", likes: "120", status: "Publik" },
  { id: 2, title: "Panduan Memulai Investasi Saham dengan Modal Kecil", date: "05 Juni 2026", views: "850", comments: "32", likes: "88", status: "Publik" },
  { id: 3, title: "Review Buku: Atomic Habits oleh James Clear", date: "28 Mei 2026", views: "540", comments: "18", likes: "56", status: "Publik" },
];

const TABS = ["ARTIKEL SAYA", "DRAFT", "POIN", "PENGATURAN"];

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("ARTIKEL SAYA");
  const [isEmpty, setIsEmpty] = useState(false); // Toggle to preview empty state
  const [myArticles, setMyArticles] = useState(MY_ARTICLES);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-10" style={{ fontFamily: "Inter, sans-serif" }}>
      
      {/* BANNER AREA */}
      <div className="relative w-full h-[240px] bg-gray-200">
        <img 
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&h=400&fit=crop&auto=format" 
          alt="Cover" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Toggle Empty State (Dev Tool) */}
        <div className="absolute top-4 left-4 z-20">
          <button 
            onClick={() => setIsEmpty(!isEmpty)}
            className="bg-black/50 text-white text-[10px] px-2 py-1 rounded hover:bg-black/80 transition-colors"
          >
            Toggle Empty State: {isEmpty ? "ON" : "OFF"}
          </button>
        </div>

        <button className="absolute bottom-4 right-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white text-xs font-semibold px-4 py-2 flex items-center gap-2 rounded-full transition-colors border border-white/30 shadow-sm">
          <ImageIcon size={14} />
          Ubah Cover
        </button>
      </div>

      <main className="max-w-[1200px] mx-auto px-4">
        
        {/* PROFILE HEADER & PROGRESS */}
        <div className="relative z-10 flex flex-col md:flex-row items-end md:items-center gap-6 -mt-12 md:-mt-16 mb-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          
          <div className="flex flex-col md:flex-row items-center md:items-end gap-6 w-full">
            {/* Avatar */}
            <div className="w-[120px] h-[120px] md:w-[140px] md:h-[140px] flex-shrink-0 bg-[#2158A7] rounded-full flex items-center justify-center text-white border-4 border-white shadow-md relative overflow-hidden group cursor-pointer -mt-16 md:-mt-20">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-20 h-20 text-white/50 absolute bottom-0 translate-y-3">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
              <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Edit3 size={20} className="mb-1" />
                <p className="text-[10px] font-bold">UBAH FOTO</p>
              </div>
            </div>

            {/* Name & Title */}
            <div className="text-center md:text-left flex-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">Rizky Content Writer</h1>
              <p className="text-sm text-gray-500 mb-2">Content Writer & Freelancer | Teknologi & Bisnis</p>
              <div className="flex items-center justify-center md:justify-start gap-4 text-[11px] font-medium text-gray-400">
                <span className="flex items-center gap-1"><Calendar size={12}/> Bergabung 2026</span>
                <span className="flex items-center gap-1"><Trophy size={12} className="text-yellow-500"/> 50 Poin</span>
              </div>
            </div>

            {/* Writer Progress (NEW) */}
            <div className="w-full md:w-[300px] bg-blue-50/50 border border-blue-100 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#2158A7]">
                  <Target size={14} /> Level Penulis: Pemula
                </div>
                <span className="text-[11px] font-bold text-[#2158A7]">60%</span>
              </div>
              <div className="w-full bg-blue-100 rounded-full h-2 mb-3">
                <div className="bg-[#2158A7] h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
              <div className="flex justify-between items-center text-[11px] text-gray-600">
                <span>Target Bulan Ini:</span>
                <span className="font-semibold">Artikel 3/5</span>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN TWO-COLUMN LAYOUT */}
        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* LEFT COLUMN: Main Content */}
          <div className="flex-1 min-w-0 space-y-6">
            
            {/* 1. MAIN STATISTICS GRID */}
            <div>
              <h2 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                <LayoutDashboard size={16} className="text-[#2158A7]" />
                Ringkasan Performa
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {ANALYTICS.map((stat, i) => {
                  const val = isEmpty ? "0" : stat.value;
                  const trend = isEmpty ? "0%" : stat.trend;
                  return (
                    <div key={i} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-2 text-gray-500 mb-3">
                        <div className="p-1.5 bg-blue-50 rounded-lg text-[#2158A7]">
                          {stat.icon}
                        </div>
                        <span className="text-xs font-medium">{stat.label}</span>
                      </div>
                      <div className="text-2xl font-black text-gray-900 mb-2">{val}</div>
                      <div className="flex items-center gap-1 text-[10px] font-medium text-gray-400">
                        {!isEmpty && stat.isUp && <ArrowUpRight size={12} className="text-green-500" />}
                        <span className={!isEmpty && stat.isUp ? "text-green-500" : ""}>{trend}</span>
                        <span>{stat.trendLabel}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. TOP PERFORMING ARTICLES (NEW) */}
            {!isEmpty && (
              <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                    <Trophy size={16} className="text-yellow-500" />
                    Artikel Terbaik Bulan Ini
                  </h2>
                </div>
                <div className="divide-y divide-gray-50">
                  {TOP_ARTICLES.map((art, i) => (
                    <div key={art.id} className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors">
                      <div className="w-6 text-center text-lg font-black text-gray-300">{i + 1}</div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[13px] font-semibold text-gray-800 truncate hover:text-[#2158A7] cursor-pointer transition-colors">
                          {art.title}
                        </h4>
                      </div>
                      <div className="flex items-center gap-4 text-[12px] text-gray-500 font-medium">
                        <span className="flex items-center gap-1.5 w-[60px]"><Eye size={14} className="text-gray-400"/> {art.views}</span>
                        <span className="flex items-center gap-1.5 w-[50px]"><MessageCircle size={14} className="text-gray-400"/> {art.comments}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. MY ARTICLES LIST */}
            <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
              {/* Tabs */}
              <div className="flex items-center border-b border-gray-100 px-2 overflow-x-auto scrollbar-hide">
                {TABS.map((tab) => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-3 text-[12px] font-bold uppercase tracking-wide border-b-2 transition-colors whitespace-nowrap ${
                      activeTab === tab 
                        ? "border-[#2158A7] text-[#2158A7]" 
                        : "border-transparent text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* List Content */}
              <div className="p-0">
                {activeTab === "ARTIKEL SAYA" && (
                  isEmpty ? (
                    /* EMPTY STATE (NEW) */
                    <div className="py-20 px-6 flex flex-col items-center justify-center text-center">
                      <div className="w-16 h-16 bg-blue-50 text-[#2158A7] rounded-full flex items-center justify-center mb-4">
                        <Edit3 size={32} />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">Mulai Menulis Artikel Pertama Anda</h3>
                      <p className="text-[13px] text-gray-500 mb-6 max-w-sm">
                        Dapatkan pembaca pertama Anda, bagikan gagasan, dan bangun reputasi Anda di Kompasiana.
                      </p>
                      <Link to="/tulis-artikel" className="bg-[#2158A7] hover:bg-[#1a4690] text-white font-bold text-[13px] px-6 py-2.5 rounded-full transition-colors flex items-center gap-2 shadow-sm">
                        <PlusCircle size={16} />
                        Tulis Artikel
                      </Link>
                    </div>
                  ) : (
                    /* FILLED LIST (REDESIGNED) */
                    <div className="divide-y divide-gray-50">
                      <div className="px-5 py-3 bg-gray-50/50 flex items-center justify-between">
                        <div className="flex gap-2">
                           {/* Filter Selects */}
                           <div className="relative">
                            <select className="appearance-none bg-white border border-gray-200 text-gray-600 text-[11px] font-medium px-3 py-1.5 pr-7 rounded focus:outline-none focus:border-[#2158A7]">
                              <option>Semua Kategori</option>
                            </select>
                            <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                          </div>
                          <div className="relative">
                            <select className="appearance-none bg-white border border-gray-200 text-gray-600 text-[11px] font-medium px-3 py-1.5 pr-7 rounded focus:outline-none focus:border-[#2158A7]">
                              <option>Terbaru</option>
                            </select>
                            <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                          </div>
                        </div>
                        <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-[11px] font-bold px-3 py-1.5 rounded transition-colors">
                          CARI ARTIKEL
                        </button>
                      </div>

                      {myArticles.map((art) => (
                        <div key={art.id} className="p-5 hover:bg-gray-50 transition-colors">
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1.5">
                                <span className="bg-green-100 text-green-700 text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">
                                  {art.status}
                                </span>
                                <span className="text-[11px] text-gray-400 flex items-center gap-1">
                                  <Calendar size={11} /> Dipublikasikan {art.date}
                                </span>
                              </div>
                              <h3 className="text-[14px] font-semibold text-gray-900 leading-snug mb-2 cursor-pointer hover:text-[#2158A7] transition-colors">
                                {art.title}
                              </h3>
                              
                              {/* Inline Stats (NEW) */}
                              <div className="flex items-center gap-4 text-[12px] text-gray-500 font-medium">
                                <span className="flex items-center gap-1.5 bg-gray-100/80 px-2 py-1 rounded"><Eye size={13} className="text-blue-500"/> {art.views} Views</span>
                                <span className="flex items-center gap-1.5 bg-gray-100/80 px-2 py-1 rounded"><MessageCircle size={13} className="text-green-500"/> {art.comments} Komentar</span>
                                <span className="flex items-center gap-1.5 bg-gray-100/80 px-2 py-1 rounded"><ThumbsUp size={13} className="text-red-500"/> {art.likes} Likes</span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 md:self-start">
                              <Link to="/tulis-artikel" className="text-[11px] font-semibold text-gray-500 hover:text-[#2158A7] bg-white border border-gray-200 px-3 py-1.5 rounded transition-colors">
                                Edit
                              </Link>
                              <button 
                                onClick={() => setMyArticles(prev => prev.filter(a => a.id !== art.id))}
                                className="text-[11px] font-semibold text-gray-500 hover:text-red-600 bg-white border border-gray-200 px-3 py-1.5 rounded transition-colors"
                              >
                                Hapus
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                      <div className="p-4 border-t border-gray-50 flex justify-center">
                        <button 
                          onClick={() => {
                            setIsLoadingMore(true);
                            setTimeout(() => setIsLoadingMore(false), 1000);
                          }}
                          className="text-[12px] font-bold text-[#2158A7] hover:bg-blue-50 px-4 py-2 rounded-full transition-colors"
                        >
                          {isLoadingMore ? "Memuat..." : "Muat Lebih Banyak"}
                        </button>
                      </div>
                    </div>
                  )
                )}
                
                {activeTab !== "ARTIKEL SAYA" && (
                   <div className="py-20 px-6 flex flex-col items-center justify-center text-center">
                     <p className="text-sm text-gray-400">Konten {activeTab.toLowerCase()} belum tersedia.</p>
                   </div>
                )}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Sidebar Insights */}
          <aside className="w-full lg:w-[320px] flex-shrink-0 space-y-6">
            
            {/* 4. READER INSIGHTS (NEW) */}
            <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                <PieChart size={16} className="text-[#2158A7]" />
                Insight Pembaca
              </h3>
              {isEmpty ? (
                 <div className="text-center py-6">
                   <p className="text-[12px] text-gray-400">Belum ada data pembaca. Mulai menulis untuk melihat profil audiens Anda.</p>
                 </div>
              ) : (
                <div className="space-y-4">
                  {READER_INSIGHTS.map((insight, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-[11px] font-semibold text-gray-600 mb-1.5">
                        <span>{insight.label}</span>
                        <span>{insight.percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-1.5">
                        <div className={`${insight.color} h-1.5 rounded-full`} style={{ width: `${insight.percentage}%` }}></div>
                      </div>
                    </div>
                  ))}
                  <p className="text-[10px] text-gray-400 text-center mt-4 pt-4 border-t border-gray-50">
                    Berdasarkan data 30 hari terakhir. Penulis dapat menyesuaikan gaya tulisan dengan demografi di atas.
                  </p>
                </div>
              )}
            </div>

            {/* 5. TRENDING TOPICS (NEW) */}
            <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                <TrendingUp size={16} className="text-green-500" />
                Trending Minggu Ini
              </h3>
              <p className="text-[11px] text-gray-500 mb-4">
                Topik yang sedang diminati pembaca. Gunakan tagar ini untuk meningkatkan peluang artikel Anda dibaca.
              </p>
              <div className="flex flex-wrap gap-2">
                {TRENDING_TOPICS.map((topic, i) => (
                  <button key={i} className="flex items-center gap-1.5 bg-[#f8fafc] border border-gray-200 hover:border-[#2158A7] text-gray-700 hover:text-[#2158A7] transition-colors text-[11px] px-3 py-1.5 rounded-full font-medium group">
                    {topic.tag}
                    <ArrowUpRight size={12} className="text-green-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                ))}
              </div>
            </div>

            {/* AD BANNER (Keep existing style) */}
            <div className="bg-black rounded-xl overflow-hidden shadow-sm relative min-h-[250px] cursor-pointer">
              <img src="https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=300&h=250&fit=crop" alt="Ad" className="w-full h-full object-cover opacity-60 hover:opacity-80 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-white/30 text-sm font-bold tracking-widest uppercase">Space Iklan</span>
              </div>
            </div>

          </aside>
        </div>
      </main>
    </div>
  );
}
