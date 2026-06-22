import { useParams, Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { ThumbsUp, MessageCircle, Share2, Facebook, Twitter, Bookmark, PlayCircle, ArrowLeft, BadgeCheck, Mail } from "lucide-react";
import { HERO, SUB_ARTICLES, FEED, POPULAR_SIDEBAR, Article, CAT_COLORS } from "../data/mockData";

function CatTag({ cat, size = "sm" }: { cat: string; size?: "xs" | "sm" }) {
  const color = CAT_COLORS[cat] ?? "#2158A7";
  return (
    <span
      className={`font-semibold uppercase tracking-wide ${size === "xs" ? "text-[9px]" : "text-[11px]"}`}
      style={{ color }}
    >
      {cat}
    </span>
  );
}

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);
  const [votesCount, setVotesCount] = useState(0);
  const [newComment, setNewComment] = useState("");
  const [commentsList, setCommentsList] = useState<string[]>([]);
  
  // Scroll to top on mount and attach scroll listener
  useEffect(() => {
    window.scrollTo(0, 0);

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [id]);

  const allArticles = [HERO, ...SUB_ARTICLES, ...FEED, ...POPULAR_SIDEBAR];
  const article = allArticles.find(a => a.id === Number(id)) || HERO;

  useEffect(() => {
    if (article) {
      setVotesCount(article.votes || 0);
    }
  }, [article]);

  // Split content by double newline to create simple paragraphs
  const contentParagraphs = article.content ? article.content.split('\n\n') : [];

  return (
    <>
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1.5 bg-gray-200 z-[100]">
        <div className="h-full bg-blue-600 transition-all duration-150" style={{ width: `${scrollProgress * 100}%` }}></div>
      </div>
      
      <main className="max-w-[1200px] mx-auto px-4 py-8 flex flex-col lg:flex-row gap-6 lg:gap-10">
      {/* LEFT SIDEBAR */}
      <aside className="hidden xl:block w-[160px] shrink-0">
        {/* Toned Down Native Ad */}
        <div className="sticky top-[100px] w-full h-[600px] rounded-lg overflow-hidden border border-gray-100 bg-gray-50 flex flex-col items-center p-4 text-center cursor-pointer relative group">
          <div className="absolute top-1 right-1 bg-gray-200 text-[9px] text-gray-500 px-1.5 py-0.5 rounded">AD</div>
          <div className="text-gray-800 font-bold text-2xl mt-8 mb-2 font-serif italic">PROMO<br/>KILAT</div>
          <div className="text-blue-600 font-extrabold text-4xl mb-4 tracking-tighter">50%</div>
          <p className="text-gray-600 text-sm font-medium mb-auto leading-tight">Berlaku untuk semua produk fashion & beauty.</p>
          
          <div className="w-full bg-blue-600 text-white font-bold py-3 rounded-full shadow-sm group-hover:bg-blue-700 transition-colors">
            BELI SEKARANG
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT (55%) */}
      <article className="flex-1 bg-white p-0 lg:p-6 rounded-lg">
        {/* Back Button */}
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium mb-6 group transition-colors">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span>Kembali</span>
        </button>

        {/* Category Badge */}
        <div className="mb-4">
           <span className="bg-blue-50 text-blue-700 font-bold text-xs px-3 py-1.5 rounded-full uppercase tracking-wider">
             {article.category}
           </span>
        </div>

        {/* Judul Artikel */}
        <h1 className="text-[28px] md:text-[32px] font-bold text-gray-900 leading-[1.3] font-serif mb-4">
          {article.title}
        </h1>

        {/* Header Artikel (Metadata) */}
        <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <img src={article.avatar} alt={article.author} className="w-12 h-12 rounded-full object-cover border border-gray-100" />
            <div>
              <div className="font-bold text-gray-800 text-[15px]">{article.author}</div>
              <div className="text-gray-500 text-xs mt-0.5 flex flex-wrap items-center gap-2">
                <span>{article.time}</span>
                <span>•</span>
                <span className="font-medium text-gray-700">{article.readTime || "5 Menit Baca"}</span>
                <span>•</span>
                <span>{article.views || 0} tayangan</span>
              </div>
            </div>
          </div>
        </div>

        {/* Share Icons & Bookmark */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <button className="w-8 h-8 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:opacity-90 transition-opacity">
              <Facebook size={16} />
            </button>
            <button className="w-8 h-8 rounded-full bg-[#1DA1F2] text-white flex items-center justify-center hover:opacity-90 transition-opacity">
              <Twitter size={16} />
            </button>
            <button className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:opacity-90 transition-opacity">
              <MessageCircle size={16} />
            </button>
            <button className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center hover:bg-gray-300 transition-colors">
              <Share2 size={16} />
            </button>
          </div>
          <button 
            onClick={() => setIsSaved(!isSaved)}
            className={`flex items-center gap-2 font-medium text-sm transition-colors px-4 py-2 border rounded-full ${isSaved ? 'bg-blue-600 text-white border-blue-600' : 'text-gray-600 hover:text-blue-600 border-gray-200 hover:bg-blue-50'}`}
          >
            <Bookmark size={16} fill={isSaved ? "currentColor" : "none"} /> {isSaved ? "Tersimpan" : "Simpan Artikel"}
          </button>
        </div>

        {/* Hero Image */}
        <img src={article.image} alt={article.title} className="w-full h-[auto] aspect-video object-cover rounded-xl mb-8 shadow-sm" />

        {/* TL;DR (Ringkasan Artikel) */}
        <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-xl mb-8">
          <h3 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
            <span className="text-lg">✨</span> Ringkasan Artikel (TL;DR)
          </h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 font-medium">
            {article.tldr ? article.tldr.map((item, idx) => (
              <li key={idx}>{item}</li>
            )) : (
              <>
                <li>Topik ini sedang menjadi perbincangan hangat di kalangan masyarakat.</li>
                <li>Dampak utamanya terlihat pada perubahan pola hidup harian.</li>
                <li>Pentingnya adaptasi dan strategi untuk menghadapi perubahan ini.</li>
              </>
            )}
          </ul>
        </div>

        {/* Daftar Isi (Table of Contents) */}
        <div className="bg-gray-50 border border-gray-200 p-5 rounded-xl mb-8 w-max min-w-[250px] max-w-full">
          <h3 className="font-bold text-gray-800 mb-3">Daftar Isi</h3>
          <ul className="space-y-2 text-blue-600 font-medium text-sm">
            {article.tableOfContents ? article.tableOfContents.map((item, idx) => (
              <li key={idx} className="hover:underline cursor-pointer">{(idx + 1) + ". " + item}</li>
            )) : (
              <>
                <li className="hover:underline cursor-pointer">1. Latar Belakang Masalah</li>
                <li className="hover:underline cursor-pointer">2. Akar Permasalahan</li>
                <li className="hover:underline cursor-pointer">3. Mengambil Pelajaran Berharga</li>
                <li className="hover:underline cursor-pointer">4. Kesimpulan</li>
              </>
            )}
          </ul>
        </div>

        {/* Isi Artikel */}
        <div className="prose prose-lg max-w-none font-serif text-gray-800 leading-relaxed mb-10">
          {contentParagraphs.map((para, idx) => {
            if (para.startsWith('# ')) {
              return <h2 key={idx} className="text-2xl font-bold mt-8 mb-4 font-sans text-gray-900">{para.replace('# ', '')}</h2>;
            }
            if (para.startsWith('### ')) {
              return <h3 key={idx} className="text-xl font-bold mt-6 mb-3 font-sans text-gray-900">{para.replace('### ', '')}</h3>;
            }
            if (para.startsWith('* ')) {
              return <li key={idx} className="ml-4 mb-1">{para.replace('* ', '')}</li>;
            }
            if (para.startsWith('\`\`\`')) return null; // skip code blocks
            return <p key={idx} className="mb-5">{para}</p>;
          })}
        </div>
        {/* Referensi & Sumber */}
        <div className="mb-10 p-5 bg-gray-50 rounded-xl border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-3 text-sm uppercase tracking-wide">Sumber Referensi</h3>
          <ul className="list-decimal pl-4 space-y-1 text-sm text-gray-600">
            {article.references ? article.references.map((ref, idx) => (
              <li key={idx}>{ref}</li>
            )) : (
              <>
                <li>Badan Pusat Statistik (BPS), "Survei Demografi Tahunan", 2025.</li>
                <li>Jurnal Ekonomi dan Sosial, Vol 12. Cetakan Universitas Kompasiana, 2026.</li>
              </>
            )}
          </ul>
        </div>

        {/* Profil Penulis Lengkap (Stand-alone Author Card) */}
        <div className="mb-12 bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          {/* Banner Image */}
          <div className="h-24 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative">
            <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
          </div>
          
          <div className="px-6 pb-6 pt-0 relative">
            {/* Avatar overlapping banner */}
            <div className="flex justify-between items-end mb-4">
              <div className="relative -mt-10">
                <img src={article.avatar} alt={article.author} className="w-24 h-24 rounded-full object-cover border-4 border-white bg-white shadow-sm" />
                <div className="absolute bottom-1 right-1 bg-white rounded-full p-[2px] shadow-sm">
                  <BadgeCheck size={24} className="text-blue-500" fill="currentColor" stroke="white" strokeWidth={1.5} />
                </div>
              </div>
              
              <div className="flex gap-3">
                <button className="p-2.5 text-gray-600 bg-gray-100 hover:bg-gray-200 hover:text-blue-600 rounded-full transition-colors" title="Kirim Pesan">
                  <Mail size={18} />
                </button>
                <button 
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={`font-bold px-8 py-2 rounded-full transition-colors shadow-sm ${isFollowing ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                >
                  {isFollowing ? 'Mengikuti' : 'Ikuti'}
                </button>
              </div>
            </div>

            {/* Author Info */}
            <div className="mb-4">
              <h3 className="text-[22px] font-black text-gray-900 flex items-center gap-2">
                {article.author}
              </h3>
              <p className="text-sm text-gray-500 mt-1 flex items-center gap-3">
                <span className="font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md text-xs uppercase tracking-wide">
                  🌟 Taruna
                </span>
                <span>Bergabung sejak {article.authorStats?.joinedYear || 2020}</span>
              </p>
            </div>
            
            {/* Bio */}
            <p className="text-gray-700 text-[15px] mb-6 leading-relaxed">
              Seorang pemerhati sosial dan pengamat gaya hidup urban. Selalu antusias membagikan pandangan melalui tulisan-tulisan opini ringan dan reportase yang mudah dicerna. Percaya bahwa setiap cerita berhak mendapat ruang untuk didengar.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-5 border-t border-gray-100">
              <div className="flex flex-col">
                <span className="font-black text-xl text-gray-900">{article.authorStats?.articlesCount || 120}</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Artikel</span>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-xl text-gray-900">5</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Tahun Aktif</span>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-xl text-gray-900">12.5k</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Followers</span>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-xl text-gray-900">1.2M</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Views</span>
              </div>
            </div>
          </div>
        </div>
        {/* Area Komentar */}
        <div className="flex items-center gap-4 mb-8 pt-6 border-t border-gray-100">
          <button 
            onClick={() => {
              setHasVoted(!hasVoted);
              setVotesCount(prev => hasVoted ? prev - 1 : prev + 1);
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors font-medium ${hasVoted ? 'bg-red-50 text-red-600' : 'text-gray-500 hover:bg-red-50 hover:text-red-500'}`}
          >
            <ThumbsUp size={24} className={hasVoted ? "fill-current" : ""} />
            <span className="text-lg">{votesCount}</span>
          </button>
          <button className="flex items-center gap-2 text-gray-500 hover:bg-gray-50 px-4 py-2 rounded-lg transition-colors font-medium">
            <MessageCircle size={24} />
            <span className="text-lg">{(article.comments || 0) + commentsList.length} Komentar</span>
          </button>
        </div>

        <div className="bg-gray-50 p-5 rounded-xl border border-gray-100 mb-8">
          <textarea 
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="w-full h-[100px] p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-3 bg-white"
            placeholder="Tulis komentar Anda di sini..."
          />
          <div className="flex justify-end">
            <button 
              onClick={() => {
                if (newComment.trim()) {
                  setCommentsList([newComment, ...commentsList]);
                  setNewComment("");
                }
              }}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Kirim Komentar
            </button>
          </div>
        </div>

        {/* Banner Horizontal (Hijau) */}
        <div className="w-full h-[90px] rounded-xl mb-12 overflow-hidden shadow-sm bg-gradient-to-r from-teal-500 to-emerald-600 flex items-center justify-between px-6 cursor-pointer group relative">
          <div className="absolute top-1 right-1 bg-black/20 text-[9px] text-white px-1.5 py-0.5 rounded">Ad</div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">✈️</div>
            <div>
              <div className="text-white font-bold text-lg leading-tight">Liburan Hemat ke Bali!</div>
              <div className="text-teal-50 text-sm">Terbang mulai dari Rp 399.000</div>
            </div>
          </div>
          <div className="bg-white text-teal-700 px-5 py-2 rounded-lg font-bold text-sm shadow-sm group-hover:bg-teal-50 transition-colors">
            Pesan Tiket
          </div>
        </div>

        {/* Kompasiana Arena */}
        <div className="bg-white border-2 border-gray-100 rounded-xl p-6 mb-10 flex flex-col sm:flex-row items-center gap-6 shadow-sm">
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-2">
              <span className="text-blue-600">KOMPASIANA</span> <span className="text-red-500">ARENA</span>
            </h3>
            <p className="text-gray-600 font-medium mb-4">Yuk Ikutan Kuisnya dan Raih Hadiahnya!</p>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition-colors text-sm">
              Ikuti Kuis
            </button>
          </div>
          <div className="w-[120px] h-[120px] bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center shrink-0">
            <span className="text-4xl">🎁</span>
          </div>
        </div>

        {/* Tag Kapsul */}
        <div className="flex flex-wrap gap-2 mb-12">
          {['Keluarga', 'Finansial', 'Ekonomi', 'Inspirasi', 'Edukasi'].map(tag => (
            <span key={tag} className="px-4 py-1.5 bg-gray-100 text-gray-600 rounded-full text-sm font-medium cursor-pointer hover:bg-gray-200 transition-colors">
              #{tag}
            </span>
          ))}
        </div>

        {/* Artikel Terkait */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-gray-800 mb-6 border-b border-gray-100 pb-2">Artikel Serupa (Satu Topik)</h3>
          <div className="flex flex-col gap-4">
            {SUB_ARTICLES.slice(0, 3).map(art => (
              <Link to={`/article/${art.id}`} key={art.id} className="group cursor-pointer flex gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                <div className="w-[120px] h-[80px] shrink-0 rounded-md overflow-hidden relative">
                  <img src={art.image} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="font-bold text-gray-800 text-[15px] leading-snug group-hover:text-blue-600 line-clamp-2 mb-1">
                    {art.title}
                  </h4>
                  <div className="text-xs text-gray-500">{art.author} • {art.readTime || "5 Menit Baca"}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Video Pilihan */}
        <div className="mb-8 p-6 bg-gray-50 rounded-xl border border-gray-100">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div>
            <h3 className="text-xl font-bold text-gray-800">MYTHS MISSION</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=300&h=170&fit=crop",
              "https://images.unsplash.com/photo-1493723843671-1d655e66ac1c?w=300&h=170&fit=crop",
              "https://images.unsplash.com/photo-1518770660439-4636190af475?w=300&h=170&fit=crop",
              "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=300&h=170&fit=crop",
              "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&h=170&fit=crop",
              "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=300&h=170&fit=crop"
            ].map((imgUrl, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="w-full aspect-video rounded-lg overflow-hidden relative mb-2 shadow-sm">
                  <img src={imgUrl} alt="Video thumbnail" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <PlayCircle size={36} className="text-white opacity-80 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
                <h4 className="font-bold text-sm text-gray-800 line-clamp-2 group-hover:text-blue-600">
                  Misteri di Balik Keindahan Alam Nusantara Episode {i}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </article>

      {/* RIGHT SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-[280px] shrink-0 gap-8">
        {/* Widget Rekomendasi */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <h3 className="font-bold text-lg text-gray-800">Rekomendasi Untuk Anda</h3>
          </div>
          <div className="flex flex-col gap-4">
            {POPULAR_SIDEBAR.slice(0, 5).map((art, idx) => (
              <Link to={`/article/${art.id}`} key={art.id} className="flex gap-4 group cursor-pointer">
                <div className="text-3xl font-bold text-gray-200 mt-[-5px] w-6">{idx + 1}</div>
                <div>
                  <h4 className="font-bold text-gray-800 text-[14px] leading-snug group-hover:text-blue-600 line-clamp-2 mb-1.5">
                    {art.title}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <CatTag cat={art.category} size="xs" />
                    <span>•</span>
                    <span>{art.author}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Aktivitas Pengguna / Komentar Terbaru */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
          <h3 className="font-bold text-lg text-gray-800 mb-5">Komentar Terbaru</h3>
          <div className="flex flex-col gap-4">
            {commentsList.map((c, i) => (
              <div key={`new-${i}`} className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold shrink-0">A</div>
                <div>
                  <div className="text-xs font-bold text-gray-800">Anda</div>
                  <div className="text-sm text-gray-600 mt-1 line-clamp-2">"{c}"</div>
                </div>
              </div>
            ))}
            {[1, 2, 3].map(i => (
              <div key={i} className="flex gap-3">
                <img src={`https://images.unsplash.com/photo-${1500000000000 + i * 10000000}?w=40&h=40&fit=crop`} alt="User" className="w-8 h-8 rounded-full object-cover shrink-0 bg-gray-200" />
                <div>
                  <div className="text-xs font-bold text-gray-800">Budi Setiawan</div>
                  <div className="text-sm text-gray-600 mt-1 line-clamp-2">"Wah artikelnya sangat menginspirasi. Saya setuju dengan poin nomor 3."</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Small Ad Banner */}
        <div className="w-full h-[250px] rounded-xl overflow-hidden shadow-sm relative cursor-pointer group">
          <img src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=300&h=250&fit=crop" alt="Advertisement" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
            <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm text-[10px] text-white/80 px-2 py-0.5 rounded">Iklan</div>
            <h3 className="text-white font-black text-xl mb-1">GALAXY X-PRO</h3>
            <p className="text-gray-300 text-xs mb-3">Kamera 200MP. Performa Tanpa Batas.</p>
            <span className="inline-block w-max bg-blue-600 text-white font-bold text-xs px-4 py-1.5 rounded-full hover:bg-blue-700 transition-colors">Pre-Order Sekarang</span>
          </div>
        </div>
      </aside>
    </main>
  </>
  );
}
