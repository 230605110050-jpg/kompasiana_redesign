import { useState, useMemo } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { Search, Flame, SlidersHorizontal, MessageCircle, ThumbsUp } from "lucide-react";
import { SUB_ARTICLES, FEED, POPULAR_SIDEBAR, HERO, Article, CAT_COLORS } from "../data/mockData";

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Initialize query from URL parameter 'q'
  const initialQuery = searchParams.get("q") || "";
  
  const [query, setQuery] = useState(initialQuery);
  const [type, setType] = useState("Semua");
  const [category, setCategory] = useState("Semua");
  const [time, setTime] = useState("Kapan Saja");
  const [sort, setSort] = useState("Relevansi");

  // Sync URL when query changes upon pressing Enter
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ q: query });
    } else {
      setSearchParams({});
    }
  };

  // The actual search query we filter by is what's in the URL
  const activeQuery = searchParams.get("q") || "";

  // Mock articles pool for searching
  const allArticles = useMemo(() => {
    const combined = [...SUB_ARTICLES, ...FEED, ...POPULAR_SIDEBAR, HERO] as Article[];
    const uniqueMap = new Map();
    combined.forEach(a => {
      if (a && a.id && !uniqueMap.has(a.id)) uniqueMap.set(a.id, a);
    });
    return Array.from(uniqueMap.values());
  }, []);

  const results = useMemo(() => {
    let res = allArticles;
    
    if (activeQuery.trim()) {
      const q = activeQuery.toLowerCase();
      res = res.filter(a => a.title.toLowerCase().includes(q) || a.author.toLowerCase().includes(q) || a.category.toLowerCase().includes(q));
    }
    
    if (type !== "Semua") {
      res = res.filter(a => {
        const minutes = parseInt((a.readTime || "5").replace(/\D/g, '')) || 5;
        if (type === "Opini Pendek") return minutes < 4;
        return minutes >= 4;
      });
    }

    if (category !== "Semua") {
      res = res.filter(a => a.category === category);
    }

    if (sort === "Rating Tertinggi") {
      res = [...res].sort((a, b) => b.votes - a.votes);
    }

    return res;
  }, [allArticles, activeQuery, type, category, time, sort]);

  const categories = ["Semua", "Politik Hukum", "Ekonomi", "Teknologi", "Hiburan", "Gaya Hidup", "Olahraga", "Edukasi"];
  const types = ["Semua", "Analisis Mendalam", "Opini Pendek"];
  const times = ["Kapan Saja", "24 Jam Terakhir", "Seminggu Terakhir", "Bulan Ini"];
  const sorts = ["Relevansi", "Terbaru", "Rating Tertinggi"];

  return (
    <div className="bg-gray-50 min-h-screen">
      <main className="max-w-[1200px] mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Left Sidebar Filter */}
        <aside className="w-full lg:w-[300px] bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col gap-6 shrink-0 lg:sticky lg:top-24">
          <div className="flex items-center gap-2 text-gray-800 font-bold mb-2 uppercase tracking-wide text-sm border-b-2 border-black pb-2">
            <SlidersHorizontal size={18} />
            Filter Pencarian
          </div>

          {/* Type Filter */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Tipe Konten</label>
            <div className="flex flex-col gap-2">
              {types.map(t => (
                <label key={t} className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${type === t ? 'border-blue-600' : 'border-gray-300 group-hover:border-blue-400'}`}>
                    {type === t && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                  </div>
                  <span className={`text-sm ${type === t ? 'text-blue-700 font-bold' : 'text-gray-600 group-hover:text-gray-900'}`}>{t}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Kategori</label>
            <select 
              className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Time Range Filter */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Waktu Upload</label>
            <div className="flex flex-wrap gap-2">
              {times.map(t => (
                <button 
                  key={t}
                  onClick={() => setTime(t)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${time === t ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Sorting Filter */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Urutkan Berdasarkan</label>
            <select 
              className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              {sorts.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          
          <button 
            className="mt-4 w-full py-3 bg-gray-900 hover:bg-black text-white font-bold rounded-lg transition-colors"
            onClick={() => {
              setType("Semua"); setCategory("Semua"); setTime("Kapan Saja"); setSort("Relevansi");
            }}
          >
            Reset Filter
          </button>
        </aside>

        {/* Right Main Results */}
        <div className="flex-1 w-full flex flex-col gap-6">
          
          {/* Main Search Bar */}
          <form onSubmit={handleSearchSubmit} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <Search size={24} className="text-blue-600 shrink-0 ml-2" />
            <input 
              type="text" 
              placeholder="Cari artikel, penulis, topik (misal: 'Politik')..."
              className="flex-1 text-lg text-gray-800 outline-none placeholder-gray-400 font-medium bg-transparent" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full transition-colors shadow-sm hidden sm:block">
              Cari
            </button>
          </form>

          {/* Results Header */}
          <div className="flex items-center justify-between pb-4 border-b-2 border-gray-200">
            <h2 className="text-2xl font-black uppercase text-gray-900 tracking-wider">
              Hasil: <span className="text-blue-600">"{activeQuery}"</span>
            </h2>
            <div className="bg-gray-100 text-gray-600 font-bold px-3 py-1 rounded-full text-sm">
              {results.length} Artikel
            </div>
          </div>

          {/* Results Grid */}
          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map(art => (
                <Link to={`/article/${art.id}`} key={art.id} className="group cursor-pointer flex flex-col bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:border-blue-300 hover:shadow-md transition-all">
                  <div className="w-full h-[180px] rounded-lg overflow-hidden mb-4 relative">
                    <img src={art.image} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 text-[10px] font-bold uppercase rounded shadow-sm" style={{ color: CAT_COLORS[art.category] || "#2158A7" }}>
                      {art.category}
                    </div>
                  </div>
                  <h2 className="text-lg font-bold font-serif text-gray-900 group-hover:text-blue-600 leading-[1.3] mb-2 line-clamp-2">
                    {art.title}
                  </h2>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-4 flex-1">
                    {art.summary || "Berikut adalah ulasan mendalam mengenai topik ini yang mengupas tuntas sudut pandang berbeda."}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500 mt-auto pt-4 border-t border-gray-50">
                    <div className="flex items-center gap-2">
                      <img src={art.avatar} alt={art.author} className="w-6 h-6 rounded-full object-cover" />
                      <span className="font-semibold">{art.author}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 font-medium bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">⏱ {art.readTime || "5 Menit"}</span>
                      <div className="flex items-center gap-1 text-red-500 bg-red-50 px-1.5 py-0.5 rounded font-bold"><Flame size={12} /> {art.votes}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="w-full bg-white border border-gray-200 rounded-xl flex flex-col items-center justify-center text-center py-24 px-4 shadow-sm">
              <Search size={56} className="text-gray-300 mb-6" />
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Tidak ada artikel yang cocok</h3>
              <p className="text-gray-500 text-base max-w-md">
                Coba gunakan kata kunci yang berbeda atau sesuaikan filter pencarian di panel samping.
              </p>
              <button 
                onClick={() => {
                  setQuery("");
                  setSearchParams({});
                  setType("Semua"); setCategory("Semua"); setTime("Kapan Saja"); setSort("Relevansi");
                }}
                className="mt-8 px-8 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-colors shadow-md"
              >
                Bersihkan Pencarian & Filter
              </button>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
