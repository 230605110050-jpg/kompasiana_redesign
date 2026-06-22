import { useState, useEffect } from "react";
import { 
  Undo, Redo, Bold, Italic, Underline, Strikethrough, 
  Quote, AlignLeft, AlignCenter, AlignRight, AlignJustify,
  List, ListOrdered, Link, ImageIcon, Video, Hash, 
  CheckCircle2, Clock, Eye, Save, Send, HelpCircle, X,
  Heading, Table, Code, TrendingUp, AlertCircle, Check, PlayCircle, BarChart2
} from "lucide-react";
import { useNavigate } from "react-router";

export default function WriteArticle() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [teaser, setTeaser] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [category, setCategory] = useState("");
  
  // Layout states
  const [activeTab, setActiveTab] = useState<"tulis" | "preview">("tulis");
  
  // Autosave simulation
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">("idle");
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [published, setPublished] = useState(false);
  const navigate = useNavigate();

  const TRENDING_TAGS = ["AI", "Karir", "Ekonomi", "Pendidikan", "UMKM", "TechLife", "KesehatanMental"];

  useEffect(() => {
    if (title || content || teaser || tags.length > 0) {
      setSaveStatus("saving");
      const timeout = setTimeout(() => {
        setSaveStatus("saved");
        setLastSaved(new Date());
      }, 1500);
      return () => clearTimeout(timeout);
    }
  }, [title, content, teaser, tags, category]);

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim() !== "") {
      e.preventDefault();
      addTag(tagInput.trim());
      setTagInput("");
    }
  };

  const addTag = (newTag: string) => {
    const cleanTag = newTag.replace('#', '');
    if (tags.length < 6 && !tags.includes(cleanTag)) {
      setTags([...tags, cleanTag]);
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  // Optimization Logic
  const getOptimizationScore = () => {
    let score = 0;
    if (title.length > 20) score += 25; // Judul panjang
    if (content.length > 300) score += 30; // Konten berbobot
    if (tags.length >= 3) score += 20; // Tag relevan
    if (category !== "") score += 10; // Kategori terisi
    // Anggap cover image belum ada, sisa 15 point
    return score;
  };
  const optimizationScore = getOptimizationScore();

  // Title suggestions
  const hasNumbers = /\d/.test(title);
  const isOptimalLength = title.length > 30 && title.length < 70;
  const hasEmotionalWords = /(cara|rahasia|mengapa|alasan|panduan|terbaik|terbaru|sukses)/i.test(title);

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-16" style={{ fontFamily: "Inter, sans-serif" }}>
      <main className="max-w-[1200px] mx-auto px-4 py-8">
        {published && (
          <div className="mb-6 p-4 bg-green-50 text-green-800 border border-green-200 rounded-xl shadow-sm flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={24} className="text-green-600" />
              <div>
                <h4 className="font-bold">Artikel Berhasil Ditayangkan!</h4>
                <p className="text-sm">Artikel Anda kini sudah live dan bisa dibaca oleh publik.</p>
              </div>
            </div>
            <button onClick={() => navigate('/dashboard')} className="px-4 py-2 bg-green-600 text-white rounded font-bold hover:bg-green-700 transition-colors">
              Lihat di Profil
            </button>
          </div>
        )}
        
        {/* SIMPLIFIED PROFILE & STATUS BAR */}
        <div className="flex items-center justify-between mb-8 bg-white p-3 px-5 rounded-full shadow-sm border border-gray-100 max-w-[900px]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#2158A7] flex items-center justify-center text-white font-bold text-xs">
              R
            </div>
            <div className="text-sm">
              <span className="font-semibold text-gray-800">Rizky Content Writer</span>
              <span className="text-gray-400 mx-2">•</span>
              <span className="text-gray-500">Drafting</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
             {/* Autosave Indicator */}
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500">
              {saveStatus === "saving" && (
                <><div className="w-3 h-3 rounded-full border-2 border-gray-300 border-t-[#2158A7] animate-spin" /> Menyimpan...</>
              )}
              {saveStatus === "saved" && lastSaved && (
                <><CheckCircle2 size={14} className="text-green-500" /> Tersimpan {lastSaved.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</>
              )}
            </div>
          </div>
        </div>

        {/* TWO COLUMN LAYOUT */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* LEFT COLUMN: EDITOR */}
          <div className="flex-1 min-w-0">
            
            {/* Editor Container */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-6 flex flex-col min-h-[600px]">
              
              {/* TABS & CATEGORY */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 bg-gray-50/50 px-6 py-3">
                <div className="flex items-center gap-4 mb-4 sm:mb-0">
                  <button 
                    onClick={() => setActiveTab("tulis")}
                    className={`text-[13px] font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'tulis' ? 'bg-white text-[#2158A7] shadow-sm border border-gray-200' : 'text-gray-500 hover:text-gray-800'}`}
                  >
                    <Heading size={14} /> Mode Tulis
                  </button>
                  <button 
                    onClick={() => setActiveTab("preview")}
                    className={`text-[13px] font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'preview' ? 'bg-white text-[#2158A7] shadow-sm border border-gray-200' : 'text-gray-500 hover:text-gray-800'}`}
                  >
                    <Eye size={14} /> Live Preview
                  </button>
                </div>
                
                <div className="w-full sm:w-[220px]">
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-white border border-gray-200 text-gray-700 text-[12px] font-medium rounded-lg focus:ring-[#2158A7] focus:border-[#2158A7] block p-2 transition-colors"
                  >
                    <option value="">Pilih Kategori...</option>
                    <option value="teknologi">Teknologi</option>
                    <option value="bisnis">Bisnis</option>
                    <option value="lifestyle">Gaya Hidup</option>
                    <option value="hiburan">Hiburan</option>
                  </select>
                </div>
              </div>

              {activeTab === "tulis" ? (
                /* WRITING MODE */
                <div className="flex flex-col flex-1">
                  
                  {/* HEADER EDITOR: Title */}
                  <div className="p-6 md:px-10 md:pt-10 pb-4">
                    <textarea
                      value={title}
                      onChange={(e) => {
                        setTitle(e.target.value);
                        e.target.style.height = 'auto';
                        e.target.style.height = e.target.scrollHeight + 'px';
                      }}
                      placeholder="Judul Artikel..."
                      rows={1}
                      className="w-full text-3xl md:text-5xl font-black text-gray-900 placeholder-gray-300 border-none focus:ring-0 resize-none overflow-hidden p-0 bg-transparent leading-tight"
                      style={{ minHeight: '60px' }}
                    />
                  </div>

                  {/* MODERN TOOLBAR */}
                  <div className="px-6 md:px-10 pb-4 sticky top-0 z-10 bg-white">
                    <div className="flex flex-wrap items-center gap-2 p-1.5 bg-gray-50 border border-gray-200 rounded-xl">
                      <div className="flex items-center gap-0.5">
                        <button title="Heading" className="p-2 text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg transition-colors"><Heading size={16} /></button>
                        <button title="Bold" className="p-2 text-gray-800 font-bold hover:bg-white rounded-lg transition-colors"><Bold size={16} /></button>
                        <button title="Italic" className="p-2 text-gray-600 hover:bg-white rounded-lg transition-colors"><Italic size={16} /></button>
                      </div>
                      
                      <div className="w-[1px] h-6 bg-gray-300 mx-1"></div>

                      <div className="flex items-center gap-0.5">
                        <button title="Quote" className="p-2 text-gray-600 hover:bg-white rounded-lg transition-colors"><Quote size={16} /></button>
                        <button title="Bulleted List" className="p-2 text-gray-600 hover:bg-white rounded-lg transition-colors"><List size={16} /></button>
                        <button title="Numbered List" className="p-2 text-gray-600 hover:bg-white rounded-lg transition-colors"><ListOrdered size={16} /></button>
                      </div>

                      <div className="w-[1px] h-6 bg-gray-300 mx-1"></div>

                      <div className="flex items-center gap-0.5">
                        <button title="Table" className="p-2 text-gray-600 hover:bg-white rounded-lg transition-colors"><Table size={16} /></button>
                        <button title="Link" className="p-2 text-gray-600 hover:bg-white rounded-lg transition-colors"><Link size={16} /></button>
                        <button title="Embed Code" className="p-2 text-gray-600 hover:bg-white rounded-lg transition-colors"><Code size={16} /></button>
                      </div>

                      <div className="ml-auto flex items-center gap-2 pr-1">
                        <button className="p-1.5 text-[#2158A7] bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded-lg transition-colors flex items-center gap-1.5 px-3">
                          <ImageIcon size={14} /> <span className="text-[11px] font-bold">Image</span>
                        </button>
                        <button className="p-1.5 text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-1.5 px-3">
                          <PlayCircle size={14} /> <span className="text-[11px] font-bold">Video</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Editor Text Area */}
                  <div className="p-6 md:px-10 flex-1 flex flex-col">
                    <textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Mulai menulis di sini... Ceritakan kisah Anda, bagikan opini, atau sampaikan gagasan brilian Anda."
                      className="w-full flex-1 min-h-[300px] text-[16px] md:text-[18px] text-gray-800 leading-[1.8] placeholder-gray-300 border-none focus:ring-0 resize-y p-0"
                    />
                  </div>
                </div>
              ) : (
                /* PREVIEW MODE */
                <div className="p-8 md:p-12 flex-1 bg-white">
                  <div className="max-w-[700px] mx-auto">
                    <div className="mb-6 flex items-center gap-2">
                       <span className="text-[11px] font-bold text-[#2158A7] uppercase tracking-wider">{category || 'KATEGORI'}</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-6">
                      {title || 'Judul Artikel Akan Tampil Di Sini'}
                    </h1>
                    <div className="flex items-center gap-3 mb-8 pb-8 border-b border-gray-100">
                      <div className="w-10 h-10 rounded-full bg-[#2158A7] flex items-center justify-center text-white font-bold text-sm">R</div>
                      <div>
                        <div className="font-bold text-[14px] text-gray-900">Rizky Content Writer</div>
                        <div className="text-[12px] text-gray-500">Pratinjau • Waktu baca: 3 menit</div>
                      </div>
                    </div>
                    <div className="prose prose-lg text-gray-800 max-w-none leading-relaxed">
                      {content ? (
                        content.split('\n').map((paragraph, idx) => (
                          <p key={idx} className="mb-4">{paragraph}</p>
                        ))
                      ) : (
                        <p className="text-gray-400 italic">Konten artikel belum ditambahkan. Kembali ke mode Tulis untuk mulai menyusun artikel Anda.</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* METADATA FORM: Teaser & Tags */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              
              {/* Tags Container */}
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                 <label className="text-[13px] font-bold text-gray-800 flex items-center gap-2 mb-2">
                    Tag Artikel
                 </label>
                 <p className="text-[11px] text-gray-500 mb-3">Tekan Enter untuk menambah. Maksimal 6 tag.</p>
                 <div className="bg-gray-50 border border-gray-200 rounded-lg p-2 focus-within:border-[#2158A7] focus-within:ring-1 focus-within:ring-[#2158A7] transition-all min-h-[80px]">
                    <div className="flex flex-wrap gap-1.5 mb-1.5">
                      {tags.map((tag, idx) => (
                        <span key={idx} className="bg-blue-100 text-[#2158A7] text-[11px] font-bold px-2 py-1 rounded flex items-center gap-1">
                          #{tag}
                          <button onClick={() => removeTag(tag)} className="hover:text-red-500 ml-1 focus:outline-none">
                            <X size={10} />
                          </button>
                        </span>
                      ))}
                    </div>
                    {tags.length < 6 && (
                      <input
                        type="text"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={handleAddTag}
                        placeholder={tags.length === 0 ? "Ketik tag..." : "Tambah tag..."}
                        className="w-full bg-transparent border-none text-[13px] p-1 focus:ring-0 text-gray-700 placeholder-gray-400"
                      />
                    )}
                 </div>
              </div>

              {/* Teaser */}
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-end mb-2">
                  <label className="text-[13px] font-bold text-gray-800 flex items-center gap-2">
                    Teaser Penarik
                  </label>
                  <span className={`text-[10px] font-bold ${teaser.length > 150 ? 'text-red-500' : 'text-gray-400'}`}>
                    {teaser.length}/150
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 mb-3">Teks singkat yang muncul di halaman depan website.</p>
                <textarea
                  value={teaser}
                  onChange={(e) => setTeaser(e.target.value.slice(0, 150))}
                  placeholder="Buat pembaca penasaran..."
                  rows={2}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-[13px] focus:border-[#2158A7] focus:ring-1 focus:ring-[#2158A7] transition-all resize-none"
                />
              </div>

            </div>

            {/* ACTION BUTTONS (Sticky Bottom) */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-200 sticky bottom-4 z-20">
              
              <button className="w-full sm:w-auto px-5 py-2.5 text-[13px] font-bold text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex items-center justify-center gap-2">
                <Clock size={16} /> Jadwalkan
              </button>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button className="flex-1 sm:flex-none px-6 py-2.5 text-[13px] font-bold text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors flex items-center justify-center gap-2">
                  <Save size={16} /> Simpan Draft
                </button>
                <button onClick={() => setPublished(true)} className="flex-1 sm:flex-none px-8 py-2.5 text-[14px] font-black text-white bg-orange-500 hover:bg-orange-600 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5">
                  <Send size={16} /> Tayangkan
                </button>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: AUTHOR ASSISTANT */}
          <aside className="w-full lg:w-[320px] flex-shrink-0 space-y-6">
            
            {/* Skor Optimasi Artikel */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gray-100">
                <div 
                  className={`h-full transition-all duration-700 ${optimizationScore >= 80 ? 'bg-green-500' : optimizationScore >= 50 ? 'bg-yellow-400' : 'bg-red-500'}`} 
                  style={{ width: `${optimizationScore}%` }} 
                />
              </div>
              <h3 className="text-[15px] font-black text-gray-800 mb-1 flex items-center gap-2">
                <BarChart2 size={18} className="text-[#2158A7]" />
                Skor Optimasi Artikel
              </h3>
              <p className="text-[11px] text-gray-500 mb-5">Penuhi kriteria ini agar artikel Anda mudah ditemukan pembaca.</p>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 flex items-center justify-center flex-shrink-0">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path className="text-gray-100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="100, 100" />
                    <path className={`${optimizationScore >= 80 ? 'text-green-500' : optimizationScore >= 50 ? 'text-yellow-400' : 'text-red-500'} transition-all duration-1000 ease-out`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray={`${optimizationScore}, 100`} />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-lg font-black text-gray-800">
                    {optimizationScore}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="text-[12px] font-bold text-gray-800 mb-0.5">
                    {optimizationScore >= 80 ? 'Sangat Baik!' : optimizationScore >= 50 ? 'Cukup Baik' : 'Masih Kurang'}
                  </div>
                  <div className="text-[10px] text-gray-500 leading-tight">
                    {optimizationScore >= 80 ? 'Artikel berpeluang tinggi direkomendasikan.' : 'Lengkapi elemen artikel untuk menjangkau lebih banyak audiens.'}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  {title.length > 20 ? <CheckCircle2 size={14} className="text-green-500 mt-0.5 flex-shrink-0" /> : <div className="w-3.5 h-3.5 rounded-full border border-gray-300 mt-0.5 flex-shrink-0" />}
                  <div>
                    <div className="text-[12px] font-semibold text-gray-800">Judul Menarik</div>
                    <div className="text-[10px] text-gray-500">Minimal 20 karakter agar jelas.</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  {tags.length >= 3 ? <CheckCircle2 size={14} className="text-green-500 mt-0.5 flex-shrink-0" /> : <div className="w-3.5 h-3.5 rounded-full border border-gray-300 mt-0.5 flex-shrink-0" />}
                  <div>
                    <div className="text-[12px] font-semibold text-gray-800">Tag Relevan</div>
                    <div className="text-[10px] text-gray-500">Gunakan minimal 3 tag pencarian.</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  {content.length > 300 ? <CheckCircle2 size={14} className="text-green-500 mt-0.5 flex-shrink-0" /> : <div className="w-3.5 h-3.5 rounded-full border border-gray-300 mt-0.5 flex-shrink-0" />}
                  <div>
                    <div className="text-[12px] font-semibold text-gray-800">Panjang Artikel</div>
                    <div className="text-[10px] text-gray-500">Konten edukatif minimal 300 karakter.</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-3.5 h-3.5 rounded-full border border-gray-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-[12px] font-semibold text-gray-800">Gambar Cover</div>
                    <div className="text-[10px] text-gray-500">Wajib untuk menarik klik di Beranda.</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Rekomendasi Judul (Realtime Analyzer) */}
            <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-5 shadow-sm">
              <h3 className="text-[13px] font-bold text-[#2158A7] mb-3 flex items-center gap-1.5">
                <AlertCircle size={14} /> Analisis Judul Anda
              </h3>
              {title.length === 0 ? (
                <p className="text-[11px] text-gray-500 italic">Mulai ketik judul untuk mendapatkan saran optimasi...</p>
              ) : (
                <div className="space-y-2">
                  <div className={`flex items-center gap-2 text-[11px] font-medium ${isOptimalLength ? 'text-green-700' : 'text-gray-600'}`}>
                    {isOptimalLength ? <Check size={12} className="text-green-500"/> : <span className="w-1 h-1 bg-gray-400 rounded-full" />}
                    Panjang optimal (30-70 karakter)
                  </div>
                  <div className={`flex items-center gap-2 text-[11px] font-medium ${hasNumbers ? 'text-green-700' : 'text-gray-600'}`}>
                    {hasNumbers ? <Check size={12} className="text-green-500"/> : <span className="w-1 h-1 bg-gray-400 rounded-full" />}
                    Gunakan angka (misal: "5 Cara...", "Tahun 2026")
                  </div>
                  <div className={`flex items-center gap-2 text-[11px] font-medium ${hasEmotionalWords ? 'text-green-700' : 'text-gray-600'}`}>
                    {hasEmotionalWords ? <Check size={12} className="text-green-500"/> : <span className="w-1 h-1 bg-gray-400 rounded-full" />}
                    Gunakan kata pemicu emosi (Rahasia, Cara, Terbaik)
                  </div>
                </div>
              )}
            </div>

            {/* Trending Topic (Clickable) */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
              <h3 className="text-[14px] font-bold text-gray-800 mb-1 flex items-center gap-2">
                <TrendingUp size={16} className="text-green-500" />
                Trending Minggu Ini
              </h3>
              <p className="text-[10px] text-gray-500 mb-4">Klik tagar untuk menambahkannya ke artikel Anda.</p>
              <div className="flex flex-wrap gap-2">
                {TRENDING_TAGS.map((tag, i) => (
                  <button 
                    key={i} 
                    onClick={() => addTag(tag)}
                    disabled={tags.includes(tag) || tags.length >= 6}
                    className={`text-[11px] px-3 py-1.5 rounded-full font-bold transition-all border ${
                      tags.includes(tag) 
                        ? 'bg-gray-100 text-gray-400 border-transparent cursor-not-allowed' 
                        : 'bg-white border-gray-200 text-gray-700 hover:border-[#2158A7] hover:text-[#2158A7] cursor-pointer'
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Prediksi Performa */}
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-5 shadow-lg text-white">
              <h3 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-4">Prediksi Jangkauan</h3>
              <div className="flex items-end justify-between mb-2">
                <span className="text-[24px] font-black leading-none text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">
                  {optimizationScore >= 80 ? 'TINGGI' : optimizationScore >= 50 ? 'MENENGAH' : 'RENDAH'}
                </span>
                <TrendingUp size={24} className={optimizationScore >= 80 ? 'text-green-400' : optimizationScore >= 50 ? 'text-yellow-400' : 'text-gray-500'} />
              </div>
              <p className="text-[10px] text-gray-400 leading-relaxed">
                Berdasarkan kombinasi panjang artikel, tren kategori, dan kepadatan kata kunci. Artikel ini berpotensi direkomendasikan di <strong>Home</strong> jika ditambahkan gambar pendukung.
              </p>
            </div>

          </aside>
        </div>

      </main>
    </div>
  );
}
