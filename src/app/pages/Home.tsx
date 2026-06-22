import { useState, useEffect, useRef, useMemo } from "react";
import {
  Search, ChevronDown, ThumbsUp, MessageCircle, Share2, Bookmark,
  X, Calendar, Facebook, Twitter, Instagram, Youtube, Mail, Menu,
  Flag, Loader, ChevronRight, ChevronLeft, PenLine, Bell, User, Eye,
  BookOpen, Clock, TrendingUp, Award, CheckCircle, Flame, Star, MapPin, Users, Filter, SlidersHorizontal
} from "lucide-react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router";


import { TOP_NAV_MENU, BOTTOM_NAV_MENU, TICKER, HERO, SUB_ARTICLES, FEED, POPULAR_SIDEBAR, EVENTS, REPORT_OPTIONS, CAT_COLORS, Article, EventData } from '../data/mockData';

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

function Ava({ src, name, size = 32 }: { src: string; name: string; size?: number }) {
  return (
    <img src={src} alt={name} className="rounded-full object-cover flex-shrink-0 bg-gray-200"
      style={{ width: size, height: size }} />
  );
}

function Engagement({ votes, comments, shares = 0 }: { votes: number; comments: number; shares?: number }) {
  return (
    <div className="flex items-center gap-3 text-gray-400 text-xs mt-2">
      <button className="flex items-center gap-1 hover:text-[#2158A7] transition-colors">
        <ThumbsUp size={11} /><span>{votes}</span>
      </button>
      <button className="flex items-center gap-1 hover:text-[#2158A7] transition-colors">
        <MessageCircle size={11} /><span>{comments}</span>
      </button>
      <button className="flex items-center gap-1 hover:text-[#2158A7] transition-colors">
        <Share2 size={11} /><span>{shares}</span>
      </button>
    </div>
  );
}

// ─── HEADER ──────────────────────────────────────────────────────────────────



export function Header() {
  const navigate = useNavigate();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  
  const dropdownTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const profileTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = (label: string) => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
    setOpenDropdown(label);
  };
  const handleLeave = () => {
    dropdownTimer.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  const handleProfileEnter = () => {
    if (profileTimer.current) clearTimeout(profileTimer.current);
    setProfileOpen(true);
  };
  const handleProfileLeave = () => {
    profileTimer.current = setTimeout(() => setProfileOpen(false), 150);
  };


  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto px-4 flex items-center h-14">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0 mr-8">
          <img src="https://assets-a2.kompasiana.com/statics/kompasiana2017/logo/kompasiana-biru.png?t=o&v=200&z=1621089821" alt="Kompasiana Beyond Blogging" className="h-[30px] w-auto" />
        </Link>

        {/* Top Nav Menu */}
        <div className="hidden lg:flex items-center gap-6 ml-10 flex-1">
          {TOP_NAV_MENU.map((item) => (
            <div key={item.label} className="relative group"
              onMouseEnter={() => item.dropdown ? handleEnter(item.label) : undefined}
              onMouseLeave={() => item.dropdown ? handleLeave() : undefined}>
              <Link to={`/kategori/${item.label.toLowerCase().replace(/ /g, '-')}`} className="flex items-center gap-1.5 text-[14px] text-gray-400 font-medium hover:text-gray-800 transition-colors whitespace-nowrap">
                {item.label}
                {item.dropdown && <ChevronDown size={14} className="text-gray-400" />}
              </Link>

              {/* Dropdown for Top Nav (e.g., Program) */}
              {item.dropdown && openDropdown === item.label && (
                <div className="absolute top-full left-0 mt-4 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.1)] rounded-lg z-50 min-w-[180px] py-2">
                  <ul className="flex flex-col">
                    {item.dropdown.map((sub) => (
                      <li key={sub}>
                        <Link to={`/kategori/${sub.toLowerCase().replace(/ /g, '-')}`} className="text-[13px] text-gray-600 hover:text-[#0057b7] hover:bg-gray-50 transition-colors px-4 py-2 block">{sub}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-5 ml-auto pl-6">
          <div className="h-6 w-[1px] bg-gray-200 mr-2"></div>

          <button
            onClick={() => navigate('/search')}
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            <Search size={22} strokeWidth={1.5} />
          </button>

          <button 
            onClick={() => navigate('/tulis-artikel')}
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
          </button>

          <button 
            onClick={() => navigate('/notifications')}
            className="text-gray-600 hover:text-gray-900 transition-colors relative"
          >
            <Bell size={22} strokeWidth={1.5} />
          </button>

          <div
            className="relative"
            onMouseEnter={handleProfileEnter}
            onMouseLeave={handleProfileLeave}
          >
            <button className="w-8 h-8 rounded-full bg-[#0057b7] flex items-center justify-center text-white hover:opacity-90 transition-opacity">
              <User size={16} />
            </button>
            {/* Profile Dropdown */}
            {profileOpen && (
              <div className="absolute top-full right-0 mt-2 bg-white border border-gray-100 shadow-xl z-50 w-[180px] py-2">
                <ul className="flex flex-col">
                  {["Profil Saya", "Tulis Artikel", "Chat", "Pengaturan", "Bantuan", "Markah"].map((item) => {
                    const toPath = item === "Profil Saya" ? "/dashboard" :
                                   item === "Tulis Artikel" ? "/tulis-artikel" :
                                   item === "Chat" ? "/chat" :
                                   item === "Pengaturan" ? "/settings" :
                                   item === "Bantuan" ? "/help" : 
                                   item === "Markah" ? "/bookmarks" : "#";
                    return (
                    <li key={item}>
                        <Link to={toPath} className="text-[13px] text-gray-400 hover:text-[#0057b7] transition-colors px-4 py-2 block">{item}</Link>
                    </li>
                  )})}
                  <li className="border-t border-gray-100 mt-2 pt-2">
                    <button onClick={() => navigate('/')} className="w-full text-[13px] text-white bg-gray-800 hover:bg-black transition-colors px-4 py-2 mx-2 rounded block text-center">Logout</button>
                  </li>
                </ul>
              </div>
            )}
          </div>

          <button className="lg:hidden p-2 text-gray-500" onClick={() => setMobileMenu(v => !v)}>
            {mobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu (simplified) */}
      {mobileMenu && (
        <div className="lg:hidden bg-white border-t border-gray-100 pb-4 px-4">
          {TOP_NAV_MENU.map((item) => (
            <Link key={item.label} to={`/kategori/${item.label.toLowerCase().replace(/ /g, '-')}`} className="block py-2 text-sm text-gray-700 border-b border-gray-50 hover:text-[#0057b7]">
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

// ─── NAV BAR ─────────────────────────────────────────────────────────────────

export function NavBar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const open = (label: string) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setOpenMenu(label);
  };
  const close = () => {
    timerRef.current = setTimeout(() => setOpenMenu(null), 120);
  };

  return (
    <nav className="bg-[#0057b7] hidden lg:block sticky top-14 z-40 shadow-sm relative">
      <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-between">
        {/* Removed overflow-hidden here so dropdowns can break out */}
        <ul className="flex items-center flex-wrap">
          {BOTTOM_NAV_MENU.map((item) => (
            <li key={item.label} className="relative flex-shrink-0"
              onMouseEnter={() => item.dropdown ? open(item.label) : undefined}
              onMouseLeave={() => item.dropdown ? close() : undefined}>
              <Link to={`/kategori/${item.label.toLowerCase().replace(/ /g, '-')}`} className={`flex items-center gap-0.5 px-3 py-3 text-[13px] font-bold text-white hover:bg-white hover:text-[#0057b7] transition-colors whitespace-nowrap ${openMenu === item.label ? 'bg-white text-[#0057b7]' : ''}`}>
                {item.label}
                {item.dropdown && <ChevronDown size={14} className={openMenu === item.label ? 'text-[#0057b7]' : 'text-white'} />}
              </Link>

              {/* Mega dropdown for Bottom Nav */}
              {item.dropdown && openMenu === item.label && (
                <div className="absolute top-full left-0 bg-white border border-gray-100 shadow-lg z-50 min-w-[160px] py-2">
                  <ul className="flex flex-col">
                    {item.dropdown.map((sub) => (
                      <li key={sub}>
                        <Link to={`/kategori/${sub.toLowerCase().replace(/ /g, '-')}`} className="text-[13px] text-gray-600 hover:text-[#0057b7] hover:bg-gray-50 transition-colors px-4 py-2 block">{sub}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Right Arrow indicator */}
        <div className="flex-shrink-0 pl-2 text-white opacity-80 cursor-pointer hover:opacity-100">
          <ChevronRight size={20} />
        </div>
      </div>
    </nav>
  );
}

// ─── TICKER ──────────────────────────────────────────────────────────────────

function TickerBar() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveIdx(i => (i + 1) % TICKER.length), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-[1200px] mx-auto px-4 flex items-center gap-0 overflow-hidden h-9">
        <div className="flex-shrink-0 bg-[#E53935] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm mr-3 flex items-center gap-1.5">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          Lagi Rame!
        </div>
        <div className="flex items-center gap-2 overflow-hidden flex-1">
          {TICKER.map((t, i) => (
            <button key={i} onClick={() => setActiveIdx(i)}
              className={`flex items-center gap-1.5 text-[12px] whitespace-nowrap transition-all duration-300 ${i === activeIdx ? "text-gray-800 font-medium" : "text-gray-400 hover:text-gray-600"}`}>
              <span className={`text-[10px] font-bold ${i === activeIdx ? "text-[#2158A7]" : "text-gray-300"}`}>{i + 1}</span>
              <span className={`${i === activeIdx ? "block" : "hidden md:block"}`}>{t}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function KompasianaArena() {
  return (
    <section className="mb-6 rounded-2xl p-6 relative border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)]" style={{ background: "linear-gradient(90deg, #F5F5F5, #FFFFFF)" }}>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-[22px] md:text-[26px] font-bold uppercase tracking-wide flex gap-2">
          <span className="text-[#0057D8]">KOMPASIANA</span>
          <span className="text-[#FF2955]">ARENA</span>
        </h2>
        <Link to="/kategori/arena" className="text-[13px] text-[#2158A7] font-bold hover:underline">Lihat Semua</Link>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-center">
        {/* Left Column: Poster */}
        <div className="w-[245px] h-[170px] flex-shrink-0 rounded-xl overflow-hidden shadow-[0_10px_25px_rgba(0,0,0,0.12)] hover:scale-105 transition-transform duration-300 relative cursor-pointer bg-white group border border-gray-100">
          <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500&h=350&fit=crop" alt="Promo Literasi Keuangan" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-green-900/90 via-green-800/40 to-black/20" />
          
          <div className="absolute inset-0 flex flex-col p-3 z-10">
            <div className="flex justify-center gap-2 mb-2">
              <span className="bg-blue-600/90 text-white text-[6px] px-1 py-0.5 rounded-sm font-bold backdrop-blur-sm">Danantara</span>
              <span className="bg-white/90 text-green-700 text-[6px] px-1 py-0.5 rounded-sm font-bold backdrop-blur-sm">Pegadaian</span>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <h4 className="text-[14px] font-black text-center text-white leading-tight drop-shadow-lg">
                YUK <span className="text-yellow-400">TINGKATKAN</span><br/>LITERASI KEUANGANMU<br/>SEKARANG!
              </h4>
            </div>
            <div className="flex justify-between items-end mt-2">
              <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center shadow-md">
                <span className="text-[10px]">💰</span>
              </div>
              <button className="bg-green-500 text-white text-[7px] font-bold px-3 py-1.5 rounded-full shadow-md group-hover:bg-green-400 transition-colors">
                KLIK DI SINI
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Text and CTA */}
        <div className="flex-1">
          <h3 className="text-[22px] md:text-[24px] font-bold text-[#333333] leading-[1.4] mb-6">
            Yuk Ikutan Kuisnya dan Raih<br />Hadiah Menarik Jutaan Rupiah!
          </h3>
          <button className="bg-[#00C853] hover:bg-[#00B24A] text-white font-bold text-[14px] px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
            Ikuti Sekarang
          </button>
        </div>
      </div>
    </section>
  );
}

function TopikPilihanCarousel() { const navigate = useNavigate();
  const CAROUSEL_DATA = SUB_ARTICLES.slice(0, 6);
  const [startIndex, setStartIndex] = useState(0);

  const handleNext = () => {
    if (startIndex < CAROUSEL_DATA.length - 3) {
      setStartIndex(startIndex + 1);
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  return (
    <section className="mb-6 bg-[#f3f3f3] rounded-2xl p-5 shadow-sm relative border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-[18px] md:text-[20px] font-bold uppercase text-gray-900 tracking-wide">TOPIK PILIHAN</h2>
          <div className="flex mt-1">
            <div className="h-[3px] bg-[#4B9CE2] w-[130px]"></div>
            <div className="h-[4px] bg-[#D91E2E] w-[70px] -mt-[0.5px]"></div>
          </div>
        </div>
        <Link to="/kategori/topik-pilihan" className="text-[13px] text-[#2158A7] font-bold hover:underline">Selengkapnya</Link>
      </div>

      <div className="relative px-2">
        {/* Navigation Buttons */}
        {startIndex > 0 && (
          <button onClick={handlePrev} className="absolute left-[-15px] top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md z-10 border border-gray-100 hover:bg-gray-50 transition-colors">
            <ChevronLeft size={24} className="text-gray-800" />
          </button>
        )}
        {startIndex < CAROUSEL_DATA.length - 3 && (
          <button onClick={handleNext} className="absolute right-[-15px] top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md z-10 border border-gray-100 hover:bg-gray-50 transition-colors">
            <ChevronRight size={24} className="text-gray-800" />
          </button>
        )}

        {/* Carousel Container */}
        <div className="overflow-hidden">
          <div 
            className="flex gap-4 sm:gap-6 transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${startIndex * (100 / 3)}%)` }}
          >
            {CAROUSEL_DATA.map((art) => {
              const label = art.badges?.includes("Trending") ? "TOPIK PILIHAN BERHADIAH" : "TOPIK PILIHAN";
              const color = art.badges?.includes("Trending") ? "bg-[#D91E2E]" : "bg-[#2158A7]";
              
              // Extract month-like string from time if possible, or fallback
              const timeParts = art.time.split(" | ")[0].split(" ");
              const month = timeParts.length >= 2 ? (timeParts[1].substring(0,3) + " " + timeParts[2]).toUpperCase() : "JUN 2026";
              
              return (
              <div key={art.id} className="flex-shrink-0 w-[calc(33.333%-11px)] sm:w-[calc(33.333%-16px)] h-[250px] sm:h-[290px] border-4 border-[#4B9CE2] rounded-xl overflow-hidden relative cursor-pointer group bg-gray-900" onClick={() => navigate('/article/' + art.id)}>
                <img src={art.image} alt={art.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/40" />
                
                {/* Header Label */}
                <div className="absolute top-0 left-0 right-0 flex justify-center">
                  <div className={`text-[9px] sm:text-[10px] font-bold text-white ${color} px-3 py-1 rounded-b-md shadow-sm uppercase tracking-wider`}>
                    {label}
                  </div>
                </div>

                {/* Logo K (Placeholder) */}
                <div className="absolute top-2 left-2 w-6 h-6 bg-white/20 rounded backdrop-blur-sm flex items-center justify-center">
                  <span className="text-white font-bold text-[12px]">K.</span>
                </div>

                {/* Title */}
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <h3 className="text-[14px] sm:text-[16px] font-black text-white text-center leading-[1.3] group-hover:text-[#3EE6E8] transition-colors drop-shadow-md line-clamp-4">
                    {art.title}
                  </h3>
                </div>

                {/* Footer */}
                <div className="absolute bottom-3 right-3">
                  <span className="text-[10px] sm:text-[11px] font-bold text-[#FBC02D]">{month}</span>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const THE_SERIES_DATA = [
  {
    id: 1,
    imageTitle: "Biodiversitas di Tengah Ruang Hijau yang Menyusut",
    articleTitle: "Biodiversitas di Tengah Ruang Hijau yang Menyusut",
    author: "Annisa Ramadani",
    bgClass: "bg-green-600",
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=400&h=500&fit=crop"
  },
  {
    id: 2,
    imageTitle: "Jejak Kontribusi Awardee LPDP bagi Negeri",
    articleTitle: "Jejak Kontribusi Awardee LPDP bagi Negeri",
    author: "Shulhan Rumaru",
    bgClass: "bg-red-500",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=500&fit=crop"
  },
  {
    id: 3,
    imageTitle: "Membangun Solidaritas di Tengah Ketidakpastian Karir",
    articleTitle: "Membangun Solidaritas di Tengah Ketidakpastian Karir",
    author: "Lingga Wastu",
    bgClass: "bg-purple-600",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=500&fit=crop"
  },
  {
    id: 4,
    imageTitle: "Tetap Bergerak, Tetap Konsisten Bulan Puasa",
    articleTitle: "Tetap Bergerak, Tetap Konsisten Bulan Puasa",
    author: "Nelly Rachman",
    bgClass: "bg-teal-600",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=500&fit=crop"
  },
  {
    id: 5,
    imageTitle: "Revolusi AI Mengubah Wajah Pekerjaan Masa Depan",
    articleTitle: "Revolusi AI Mengubah Wajah Pekerjaan Masa Depan",
    author: "Budi Santoso",
    bgClass: "bg-blue-600",
    image: "https://images.unsplash.com/photo-1677442135136-760c813a743d?w=400&h=500&fit=crop"
  },
  {
    id: 6,
    imageTitle: "Menjaga Kewarasan di Era Serba Cepat dan Instan",
    articleTitle: "Menjaga Kewarasan di Era Serba Cepat dan Instan",
    author: "Dewi Kirana",
    bgClass: "bg-orange-500",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=500&fit=crop"
  }
];

function TheSeriesSection() {
  return (
    <section className="my-8 bg-[#F3F3F3] rounded-[14px] p-5 shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between mb-5 px-1">
        <div className="flex items-center gap-2">
          <BookOpen size={18} className="text-[#F16B6B]" />
          <h2 className="text-[19px] font-bold text-black tracking-[1px] leading-none uppercase">THE SERIES</h2>
        </div>
        <Link to="/kategori/the-series" className="flex items-center gap-1 text-[15px] font-bold text-black hover:text-[#2158A7] transition-colors">
          Selengkapnya <ChevronRight size={16} className="text-gray-400 stroke-[3px]" />
        </a>
      </div>

      <div className="flex gap-[15px] overflow-x-auto scrollbar-hide pb-2">
        {THE_SERIES_DATA.map((item, idx) => (
          <div key={item.id} className="w-[195px] flex-shrink-0 group cursor-pointer">
            <div className="w-full h-[245px] rounded-[7px] overflow-hidden relative mb-3">
              <img src={item.image} alt="Series" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 group-hover:bg-black/40 transition-colors" />
              
              <div className="absolute inset-0 p-3 flex flex-col justify-between z-10">
                <div className="flex justify-start">
                  <span className="bg-white/90 text-black text-[8px] font-bold px-1.5 py-0.5 rounded-sm flex items-center gap-1">
                    <span className="font-serif">K.</span> THE SERIES
                  </span>
                </div>
                
                <div className="mt-auto">
                  <h3 className="text-white font-extrabold text-[17px] leading-[1.3] mb-3 drop-shadow-md line-clamp-4">
                    {item.imageTitle}
                  </h3>
                  <span className={`${item.bgClass} text-white text-[10px] font-bold px-2 py-1`}>
                    {item.author}
                  </span>
                </div>
              </div>

              {idx === THE_SERIES_DATA.length - 1 && (
                <div className="absolute top-1/2 right-2 -translate-y-1/2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center backdrop-blur-sm z-20">
                  <ChevronRight size={18} className="text-white" />
                </div>
              )}
            </div>
            
            <h4 className="font-serif font-bold text-[15px] text-[#1B1B1B] leading-[1.3] mt-1 group-hover:text-[#2158A7] transition-colors line-clamp-3">
              {item.articleTitle}
            </h4>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── HEADLINE & TOP SECTIONS ──────────────────────────────────────────────────

function HeadlineHariIni() { const navigate = useNavigate();
  return (
    <section className="mb-6 space-y-3">
      {/* Green Banner Ad */}
      <div className="w-full rounded-lg overflow-hidden relative h-[100px] flex items-center mb-6 shadow-sm" style={{ background: "linear-gradient(135deg, #388e3c 0%, #1b5e20 100%)" }}>
        <img
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=200&fit=crop&auto=format"
          alt="Banner"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 flex items-center justify-between w-full px-5">
          <div>
            <div className="text-[10px] font-bold text-green-200 uppercase tracking-widest mb-1">Kampanye Peduli Lingkungan 2026</div>
            <h3 className="text-white font-bold text-[17px] leading-tight">Mari Bersama Wujudkan<br />Kota yang Lebih Hijau</h3>
          </div>
          <button className="bg-white hover:bg-green-50 text-[#1b5e20] text-[12px] font-bold px-5 py-2 rounded transition-colors whitespace-nowrap shadow-md flex-shrink-0">
            Ikuti Kampanye →
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <h2 className="text-[14px] font-black uppercase tracking-widest text-[#2158A7] border-b-2 border-[#2158A7] pb-1">Headline Hari Ini</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Main Hero Card */}
        <div className="relative rounded-lg overflow-hidden cursor-pointer group h-[280px]" onClick={() => navigate('/article/' + HERO.id)}>
          <img src={HERO.image} alt={HERO.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
            <span className="text-[10px] font-bold text-white bg-[#E53935] px-2 py-0.5 rounded uppercase tracking-wider mb-2 inline-block">Headline</span>
            <h3 className="text-[16px] md:text-[18px] font-bold text-white leading-tight mb-2 group-hover:text-blue-200 transition-colors">{HERO.title}</h3>
            <div className="flex items-center gap-2 text-gray-300 text-[11px]">
              <Ava src={HERO.avatar} name={HERO.author} size={18} />
              <span className="font-medium text-white">{HERO.author}</span>
              <span>•</span>
              <span>{HERO.time}</span>
            </div>
          </div>
        </div>

        {/* 2 Sub Hero Cards */}
        <div className="grid grid-rows-2 gap-3">
          {SUB_ARTICLES.slice(0, 2).map((art) => (
            <div key={art.id} className="relative rounded-lg overflow-hidden cursor-pointer group h-[134px]" onClick={() => navigate('/article/' + art.id)}>
              <img src={art.image} alt={art.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
                <span className="text-[9px] font-bold text-blue-300 uppercase tracking-wider block mb-1">{art.category}</span>
                <h4 className="text-[13px] font-bold text-white leading-snug line-clamp-2 group-hover:text-blue-200 transition-colors">{art.title}</h4>
                <div className="mt-1 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-gray-300 text-[10px]">
                    <span className="truncate max-w-[100px]">{art.author}</span>
                  </div>
                  <span className="text-gray-400 text-[9px]">{art.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrendingSection() { const navigate = useNavigate();
  return (
    <section className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        <Flame size={18} className="text-[#E53935]" />
        <h2 className="text-[14px] font-black uppercase tracking-widest text-[#E53935] border-b-2 border-[#E53935] pb-1">Trending</h2>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {FEED.filter(a => a.badges?.includes("Trending")).slice(0, 4).map((art) => (
          <div key={art.id} className="flex-shrink-0 w-[240px] bg-white border border-gray-100 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer group" onClick={() => navigate('/article/' + art.id)}>
            <h4 className="text-[13px] font-bold text-gray-800 leading-snug line-clamp-2 mb-2 group-hover:text-[#2158A7] transition-colors">{art.title}</h4>
            <div className="flex items-center justify-between text-[10px] text-gray-500">
              <span className="truncate max-w-[120px] font-medium">{art.author}</span>
              <div className="flex items-center gap-1">
                <Eye size={10} />
                <span>{art.views}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function RekomendasiSection() { const navigate = useNavigate();
  return (
    <section className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        <Star size={18} className="text-[#FBC02D]" />
        <h2 className="text-[14px] font-black uppercase tracking-widest text-gray-800 border-b-2 border-[#FBC02D] pb-1">Rekomendasi Untuk Anda</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {SUB_ARTICLES.slice(1, 5).map((art) => (
          <div key={art.id} className="bg-white border border-gray-100 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer group flex flex-col h-full" onClick={() => navigate('/article/' + art.id)}>
            <div className="h-[100px] overflow-hidden relative">
              <img src={art.image} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-3 flex flex-col flex-1">
              <span className="text-[9px] font-bold text-[#2158A7] uppercase tracking-wider mb-1">{art.category}</span>
              <h4 className="text-[12px] font-bold text-gray-800 leading-snug line-clamp-3 group-hover:text-[#2158A7] transition-colors mb-2 flex-1">{art.title}</h4>
              <div className="text-[10px] text-gray-500 flex items-center justify-between">
                <span className="truncate max-w-[80px]">{art.author}</span>
                <span className="flex items-center gap-0.5"><Clock size={9}/>{art.readTime?.split(' ')[0]} min</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── FEED CARD ───────────────────────────────────────────────────────────────

function FeedCard({ art, onReport }: { art: Article; onReport: (id: number) => void }) { const navigate = useNavigate();
  const [bookmarked, setBookmarked] = useState(false);
  const [votes, setVotes] = useState(art.votes);
  const [voted, setVoted] = useState(false);

  return (
    <div className="flex gap-4 md:gap-6 p-4 md:p-5 bg-white border border-gray-100 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] group cursor-pointer hover:shadow-md hover:border-blue-200 transition-all hover:-translate-y-0.5" onClick={() => navigate('/article/' + art.id)}>
      {/* Left: Teks */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          {/* Metadata Bar */}
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <Ava src={art.avatar} name={art.author} size={20} />
            <span className="text-[12px] font-medium text-gray-800 hover:text-[#2158A7] truncate max-w-[120px]">{art.author}</span>
            <span className="text-gray-300 text-[10px]">•</span>
            <CatTag cat={art.category} size="xs" />
            <span className="text-gray-300 text-[10px]">•</span>
            <span className="text-[11px] text-gray-500">{art.time}</span>
            
            {art.badges && art.badges.map((badge, idx) => (
              <span key={idx} className={`ml-1 text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 ${
                badge === "Editor's Choice" ? "bg-blue-50 text-[#2158A7]" :
                badge === "Trending" ? "bg-red-50 text-[#E53935]" :
                "bg-green-50 text-green-700"
              }`}>
                {badge === "Editor's Choice" && <Award size={10} />}
                {badge === "Trending" && <Flame size={10} />}
                {badge === "Terverifikasi" && <CheckCircle size={10} />}
                {badge}
              </span>
            ))}
          </div>

          {/* Title & Summary */}
          <h3 className="text-gray-900 font-bold text-[17px] md:text-[19px] leading-snug line-clamp-2 mb-2 group-hover:text-[#2158A7] transition-colors">
            {art.title}
          </h3>
          {art.summary && (
            <p className="text-[14px] text-gray-600 line-clamp-2 leading-relaxed mb-3 hidden md:block">
              {art.summary}
            </p>
          )}
        </div>

        {/* Footer: Read Time & Engagement */}
        <div className="flex items-center justify-between mt-1">
          <div className="flex items-center gap-3 text-[11px] text-gray-500">
            {art.readTime && (
              <span className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded-full">
                <Clock size={11} /> {art.readTime}
              </span>
            )}
            {art.views && (
              <span className="flex items-center gap-1">
                <Eye size={12} /> {art.views} dibaca
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-3 text-gray-400 text-[12px]">
            <button onClick={(e) => { e.stopPropagation(); setVoted(v => !v); setVotes(v => voted ? v - 1 : v + 1); }}
              className={`flex items-center gap-1.5 transition-colors ${voted ? "text-[#2158A7]" : "hover:text-[#2158A7]"}`}>
              <ThumbsUp size={13} fill={voted ? "currentColor" : "none"} /> <span>{votes}</span>
            </button>
            <button className="flex items-center gap-1.5 hover:text-[#2158A7] transition-colors">
              <MessageCircle size={13} /> <span>{art.comments}</span>
            </button>
            <button onClick={(e) => { e.stopPropagation(); setBookmarked(v => !v); }}
              className={`transition-colors ${bookmarked ? "text-[#2158A7]" : "hover:text-[#2158A7]"}`}>
              <Bookmark size={13} fill={bookmarked ? "currentColor" : "none"} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); onReport(art.id); }} className="hover:text-red-500 transition-colors ml-1">
              <Flag size={12} />
            </button>
          </div>
        </div>
      </div>
      
      {/* Right: Thumbnail */}
      <div className="flex-shrink-0 w-[130px] h-[100px] md:w-[220px] md:h-[150px] rounded-xl overflow-hidden bg-gray-100 shadow-sm group-hover:shadow transition-shadow">
        <img src={art.image} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>
    </div>
  );
}

// ─── SIDEBAR & EVENT ─────────────────────────────────────────────────────────

function EventSection() { const navigate = useNavigate();
  const ev = EVENTS[0]; // Featured Event
  return (
    <div className="bg-gradient-to-br from-[#0057b7] to-[#1a237e] rounded-xl overflow-hidden shadow-sm text-white mb-6">
      <div className="px-4 py-3 border-b border-white/20 flex items-center justify-between">
        <h3 className="text-[13px] font-bold uppercase tracking-widest flex items-center gap-2">
          <Calendar size={14} /> Event Terbaru
        </h3>
        <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full">Tersedia</span>
      </div>
      <div className="relative h-[120px]">
        <img src={ev.image} alt={ev.title} className="w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a237e] to-transparent" />
        <div className="absolute bottom-2 left-4 right-4">
          <span className="text-[9px] font-bold bg-[#E53935] px-1.5 py-0.5 rounded uppercase tracking-wider">{ev.source}</span>
        </div>
      </div>
      <div className="p-4 space-y-3">
        <h4 className="font-bold text-[14px] leading-snug">{ev.title}</h4>
        <div className="space-y-1.5 text-[11px] text-white/80">
          <div className="flex items-center gap-2"><Calendar size={12} /> <span>{ev.date}</span></div>
          <div className="flex items-center gap-2"><MapPin size={12} /> <span>{ev.location}</span></div>
          <div className="flex items-center gap-2"><Users size={12} /> <span>{ev.participants} Peserta Terdaftar</span></div>
        </div>
        <button onClick={() => navigate('/event')} className="w-full bg-white text-[#1a237e] font-bold text-[12px] py-2 rounded mt-2 hover:bg-gray-100 transition-colors">
          DAFTAR SEKARANG
        </button>
      </div>
    </div>
  );
}

function Sidebar() { const navigate = useNavigate();
  return (
    <aside className="w-[320px] flex-shrink-0 hidden lg:block space-y-6">

      {/* 1. Iklan Banner 1 */}
      <div className="w-full h-[250px] rounded-xl overflow-hidden shadow-sm relative cursor-pointer group mb-6">
        <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=300&h=250&fit=crop" alt="Advertisement" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-5">
          <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm text-[10px] text-white/80 px-2 py-0.5 rounded">Iklan</div>
          <h3 className="text-white font-black text-xl mb-1 shadow-sm">MEGA SALE 50%</h3>
          <p className="text-gray-200 text-xs mb-4 drop-shadow-md">Koleksi fashion terbaru minggu ini.</p>
          <span className="inline-block text-center w-full bg-red-600 text-white font-bold text-xs px-4 py-2.5 rounded hover:bg-red-700 transition-colors">Belanja Sekarang</span>
        </div>
      </div>

      {/* 1. Trending Topic Widget */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={18} className="text-[#2158A7]" />
          <h3 className="text-[14px] font-bold text-gray-800 uppercase tracking-wide">Trending Topic</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {["#Pilkada2026", "#AI", "#WisataLokal", "#Korupsi", "#TechLife", "#GenZ", "#KesehatanMental"].map((tag) => (
            <Link key={tag} to={`/search?q=${tag.substring(1)}`} className="bg-gray-100 hover:bg-blue-50 text-gray-700 hover:text-[#2158A7] text-[12px] font-medium px-3 py-1.5 rounded-full transition-colors border border-transparent hover:border-blue-200">
              {tag}
            </a>
          ))}
        </div>
      </div>

      {/* 2. Event Section */}
      <EventSection />

      {/* 3. Penulis Populer */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Users size={18} className="text-[#2158A7]" />
            <h3 className="text-[14px] font-bold text-gray-800 uppercase tracking-wide">Penulis Populer</h3>
          </div>
          <Link to="/search" className="text-[11px] text-[#2158A7] font-medium hover:underline">Lihat Semua</Link>
        </div>
        <div className="space-y-4">
          {[
            {name: "Hendra Wijaya", desc: "Pengamat Politik & Hukum", f: "12K"},
            {name: "Sari Wulandari", desc: "Travel & Lifestyle Enthusiast", f: "8K"},
            {name: "Doni Setiawan", desc: "Tech Reviewer", f: "5K"},
          ].map((p, i) => (
            <div key={i} className="flex items-center gap-3 group cursor-pointer">
              <Ava src={`https://images.unsplash.com/photo-15${i}9085360753-af0119f7cbe7?w=40&h=40&fit=crop`} name={p.name} size={40} />
              <div className="flex-1 min-w-0">
                <h4 className="text-[13px] font-bold text-gray-800 group-hover:text-[#2158A7] transition-colors truncate">{p.name}</h4>
                <p className="text-[11px] text-gray-500 truncate">{p.desc}</p>
              </div>
              <button className="flex-shrink-0 text-[11px] font-bold text-[#2158A7] bg-blue-50 hover:bg-[#2158A7] hover:text-white px-3 py-1.5 rounded-full transition-colors">
                Ikuti
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Artikel Terpopuler */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex items-center gap-2">
          <Flame size={18} className="text-[#E53935]" />
          <h3 className="text-[14px] font-bold text-gray-800 uppercase tracking-wide">Terpopuler</h3>
        </div>
        <div className="divide-y divide-gray-50">
          {POPULAR_SIDEBAR.map((art, i) => (
            <div key={art.id} className="flex items-center gap-3 p-4 hover:bg-gray-50 cursor-pointer group transition-colors" onClick={() => navigate('/article/' + art.id)}>
              <span className="text-[24px] font-black text-gray-200 leading-none w-6 flex-shrink-0">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <h4 className="text-[13px] font-semibold text-gray-800 leading-snug line-clamp-2 group-hover:text-[#2158A7] transition-colors mb-1.5">{art.title}</h4>
                <div className="flex items-center gap-2 text-gray-400 text-[10px]">
                  <span className="truncate max-w-[100px]">{art.author}</span>
                  <span>•</span>
                  <span>{art.views ? `${art.views / 1000}k views` : ''}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </aside>
  );
}

// ─── REPORT MODAL ────────────────────────────────────────────────────────────

function ReportModal({ onClose }: { onClose: () => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const submit = () => {
    if (!selected) return;
    setSent(true);
    setTimeout(onClose, 1200);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl w-[380px] p-6 mx-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[16px] font-bold text-gray-900">Laporkan Konten</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700"><X size={18} /></button>
        </div>
        {sent ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
              <span className="text-green-600 text-2xl">✓</span>
            </div>
            <p className="text-gray-700 font-medium">Laporan terkirim. Terima kasih!</p>
          </div>
        ) : (
          <>
            <p className="text-[13px] text-gray-500 mb-4">Pilih alasan pelaporan konten ini:</p>
            <div className="space-y-2 mb-6">
              {REPORT_OPTIONS.map((opt) => (
                <label key={opt} className="flex items-center gap-3 cursor-pointer group">
                  <input type="radio" name="report" value={opt} checked={selected === opt}
                    onChange={() => setSelected(opt)} className="accent-[#2158A7] w-4 h-4" />
                  <span className="text-[13px] text-gray-700 group-hover:text-[#2158A7] transition-colors">{opt}</span>
                </label>
              ))}
            </div>
            <div className="flex gap-3 justify-end">
              <button onClick={onClose} className="px-4 py-2 text-[13px] text-gray-600 border border-gray-200 rounded-full hover:bg-gray-50 transition-colors">Batal</button>
              <button onClick={submit} disabled={!selected}
                className={`px-4 py-2 text-[13px] text-white rounded-full font-semibold transition-colors ${selected ? "bg-[#2158A7] hover:bg-[#1a4690]" : "bg-gray-200 cursor-not-allowed"}`}>
                Laporkan
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── SEARCH OVERLAY ──────────────────────────────────────────────────────────

export function SearchOverlay({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  useEffect(() => { ref.current?.focus(); }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onClose();
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4" onClick={onClose}>
      <form onSubmit={handleSearch} className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-5" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3">
          <Search size={22} className="text-blue-600 flex-shrink-0" />
          <input 
            ref={ref} 
            type="text" 
            placeholder="Cari artikel, topik, penulis..."
            className="flex-1 text-[17px] text-gray-800 outline-none placeholder-gray-400 font-medium" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" onClick={onClose} className="p-1.5 hover:bg-gray-100 text-gray-400 hover:text-gray-700 rounded-full transition-colors"><X size={18} /></button>
        </div>
        <div className="mt-5 border-t pt-4">
          <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider mb-3">Pencarian Populer</p>
          <div className="flex flex-wrap gap-2">
            {["Pemilu 2024", "Teknologi AI", "Wisata Bali", "Ekonomi Digital", "Pendidikan Indonesia"].map((s) => (
              <button 
                type="button"
                key={s} 
                onClick={() => {
                  onClose();
                  navigate(`/search?q=${encodeURIComponent(s)}`);
                }}
                className="text-[13px] text-gray-600 bg-gray-50 border border-gray-100 hover:border-blue-200 hover:bg-blue-50 hover:text-[#2158A7] px-4 py-1.5 rounded-full transition-all"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </form>
    </div>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────

export function Footer() {
  return (
    <footer className="bg-[#0057b7] text-white mt-10">
      <div className="max-w-[1200px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_1.5fr_1fr] gap-8">

          {/* Column 1: Brand & Awards */}
          <div>
            <div className="mb-8">
              <img src="https://assets-a1.kompasiana.com/statics/v20106_kompasiana/images/logo-kompasiana-white.svg?t=o&v=200" alt="Kompasiana Beyond Blogging" className="h-[40px] w-auto" />
            </div>
            <p className="text-[12px] text-white mb-3">Penghargaan dan Sertifikat:</p>
            <div className="grid grid-cols-2 gap-2 mb-6 max-w-[200px]">
              <div className="bg-white p-2 rounded flex items-center justify-center">
                <img src="https://images.unsplash.com/photo-1614680376739-414d95ff43df?w=80&h=40&fit=crop" alt="Pesta Blogger" className="h-6 object-contain" />
              </div>
              <div className="bg-white p-2 rounded flex items-center justify-center">
                <img src="https://images.unsplash.com/photo-1614680376408-16afefa3332b?w=80&h=40&fit=crop" alt="Marketeers" className="h-6 object-contain" />
              </div>
              <div className="bg-white p-2 rounded flex items-center justify-center col-span-2 w-[48%]">
                <img src="https://images.unsplash.com/photo-1555448248-2571daf6344b?w=80&h=40&fit=crop" alt="WAN-IFRA" className="h-6 object-contain" />
              </div>
            </div>
            <p className="text-[11px] text-white/90 mb-1">Untuk pengajuan iklan dan kerja sama bisa</p>
            <p className="text-[11px] text-white/90 mb-1">menghubungi: <span className="font-bold">kerjasama@kompasiana.com</span></p>
            <p className="text-[11px] text-white/90 mb-1">Kunjungi Mediakit Kompasiana <a href="#" className="font-bold underline">di sini</a></p>
            <p className="text-[11px] text-white/90 mb-1">Programmatic partnership</p>
            <p className="text-[11px] text-white/90 font-bold">programmatic.team@kgmedia.id</p>
          </div>

          {/* Column 2: Legal/Info */}
          <div className="pt-2">
            <ul className="space-y-4">
              {["TENTANG KOMPASIANA", "SYARAT DAN KETENTUAN", "FAQ KOMPASIANA", "TUTORIAL", "PRIVACY & POLICY", "BANTUAN"].map((l) => (
                <li key={l}><a href="#" className="text-[12px] font-bold text-white hover:text-white/80 transition-colors uppercase">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Column 3: Program */}
          <div className="pt-2">
            <h4 className="text-[12px] font-bold text-white mb-4 uppercase">PROGRAM</h4>
            <ul className="space-y-3">
              {["K-Rewards", "Infinite", "Kilas Balik", "Narativ", "The Series", "Ramadan"].map((l) => (
                <li key={l}><a href="#" className="text-[12px] text-white hover:text-white/80 transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Column 4: Kategori (2 columns) */}
          <div className="pt-2">
            <h4 className="text-[12px] font-bold text-white mb-4 uppercase">KATEGORI</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              <div className="space-y-3">
                {["Terpopuler", "Terbaru", "Headline", "Topik Pilihan", "Sustainability", "Lyfe", "Money", "Vox Pop", "Travel Story", "Halo Lokal"].map((l) => (
                  <div key={l}><a href="#" className="text-[12px] text-white hover:text-white/80 transition-colors block">{l}</a></div>
                ))}
              </div>
              <div className="space-y-3">
                {["Sports", "Fiksiana", "Kampusiana", "Hands On", "Video"].map((l) => (
                  <div key={l}><a href="#" className="text-[12px] text-white hover:text-white/80 transition-colors block">{l}</a></div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 5: Ikuti Kami */}
          <div className="pt-2">
            <h4 className="text-[12px] font-bold text-white mb-4 uppercase">IKUTI KAMI</h4>
            <div className="flex flex-wrap gap-3 max-w-[120px]">
              <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full border border-white text-white hover:bg-white hover:text-[#0057b7] transition-colors"><Mail size={14} /></a>
              <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full border border-white text-white hover:bg-white hover:text-[#0057b7] transition-colors"><Facebook size={14} /></a>
              <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full border border-white text-white hover:bg-white hover:text-[#0057b7] transition-colors">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /></svg>
              </a>
              <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full border border-white text-white hover:bg-white hover:text-[#0057b7] transition-colors"><Instagram size={14} /></a>
              <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full border border-white text-white hover:bg-white hover:text-[#0057b7] transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" /></svg>
              </a>
              <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full border border-white text-white hover:bg-white hover:text-[#0057b7] transition-colors"><Youtube size={14} /></a>
            </div>
          </div>

        </div>

        <div className="mt-16 pt-8 text-center">
          <p className="text-[12px] font-bold text-white uppercase">© 2026 KOMPASIANA.COM. A SUBSIDIARY OF KG MEDIA. ALL RIGHTS RESERVED</p>
        </div>
      </div>
    </footer>
  );
}

// ─── MAIN HOME PAGE ──────────────────────────────────────────────────────────

const FILTERS = ["Terbaru", "Terpopuler", "Trending", "Editor's Pick", "Untuk Anda"];

export default function Home({ searchQuery = "", searchFilter = "Semua" }: { searchQuery?: string; searchFilter?: string }) {
  const [reportId, setReportId] = useState<number | null>(null);
  const [visibleFeed, setVisibleFeed] = useState(8);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("Terbaru");

  const displayedFeed = FEED.filter((art) => {
    const query = searchQuery.toLowerCase();
    
    // Tab Filter Logic
    if (activeTab === "Trending" && !art.badges?.includes("Trending")) return false;
    if (activeTab === "Editor's Pick" && !art.badges?.includes("Editor's Choice")) return false;

    // Search Query Logic
    if (!query) return true;
    if (searchFilter === "Topik" || searchFilter === "Artikel" || searchFilter === "Berita") {
      return art.category.toLowerCase().includes(query) || art.title.toLowerCase().includes(query);
    } else if (searchFilter === "Penulis") {
      return art.author.toLowerCase().includes(query);
    } else {
      return (
        art.title.toLowerCase().includes(query) ||
        art.author.toLowerCase().includes(query) ||
        art.category.toLowerCase().includes(query)
      );
    }
  });

  const loadMore = () => {
    setLoading(true);
    setTimeout(() => {
      setVisibleFeed((v) => Math.min(v + 4, displayedFeed.length));
      setLoading(false);
    }, 900);
  };

  return (
    <>
      <TickerBar />
      <main className="max-w-[1200px] mx-auto px-4 py-6">
        <div className="flex gap-8 items-start">

          {/* ── Left column (Main Content) ──────────────────────── */}
          <div className="flex-1 min-w-0">
            
            {/* Hierarki 1: Headline */}
            <HeadlineHariIni />

            {/* Kompasiana Arena */}
            <KompasianaArena />

            {/* Topik Pilihan Carousel */}
            <TopikPilihanCarousel />

            {/* Hierarki 2: Trending */}
            <TrendingSection />

            {/* Hierarki 3: Rekomendasi */}
            <RekomendasiSection />

            {/* Hierarki 4: Feed with Filters */}
            <div className="mt-8">
              {/* Tab Filters */}
              <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide border-b border-gray-100">
                {FILTERS.map(f => (
                  <button 
                    key={f}
                    onClick={() => setActiveTab(f)}
                    className={`px-4 py-2 text-[13px] font-bold whitespace-nowrap transition-colors relative ${
                      activeTab === f ? "text-[#2158A7]" : "text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    {f}
                    {activeTab === f && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#2158A7] rounded-t-full" />
                    )}
                  </button>
                ))}
              </div>

              {/* Feed List */}
              <div className="flex flex-col gap-4">
                {displayedFeed.slice(0, 3).map((art) => (
                  <FeedCard key={art.id} art={art} onReport={setReportId} />
                ))}
                
                {/* Banner Ad in Feed */}
                {displayedFeed.length > 3 && (
                  <div className="rounded-xl border border-gray-100 shadow-sm overflow-hidden cursor-pointer relative group my-2" style={{ height: 120 }}>
                    <img
                      src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=728&h=120&fit=crop"
                      alt="Banner Iklan"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-transparent flex flex-col justify-center p-6">
                      <div className="absolute top-2 right-2">
                        <span className="text-[9px] text-white/80 bg-black/50 backdrop-blur-sm px-1.5 py-0.5 rounded">Iklan</span>
                      </div>
                      <h3 className="text-white font-black text-lg mb-1 drop-shadow-md">TINGKATKAN BISNIS ANDA</h3>
                      <p className="text-blue-100 text-xs max-w-[200px] drop-shadow-md">Solusi cloud computing terbaik untuk perusahaan.</p>
                    </div>
                  </div>
                )}

                {displayedFeed.slice(3, 5).map((art) => (
                  <FeedCard key={art.id} art={art} onReport={setReportId} />
                ))}
              </div>

              {/* Injected The Series Section */}
              <TheSeriesSection />

              {/* Feed List Part 2 */}
              {displayedFeed.length > 5 && (
                <div className="flex flex-col gap-4">
                  {displayedFeed.slice(5, visibleFeed).map((art) => (
                    <FeedCard key={art.id} art={art} onReport={setReportId} />
                  ))}
                </div>
              )}

              {/* Load more */}
              {visibleFeed < displayedFeed.length && (
                <div className="flex justify-center mt-6">
                  <button
                    onClick={loadMore}
                    disabled={loading}
                    className="flex items-center gap-2 border-2 border-[#2158A7] text-[#2158A7] hover:bg-[#2158A7] hover:text-white text-[13px] font-bold px-8 py-2.5 rounded-full transition-colors disabled:opacity-60"
                  >
                    {loading ? <><Loader size={14} className="animate-spin" /> Memuat...</> : "Muat Lebih Banyak Artikel"}
                  </button>
                </div>
              )}

              {visibleFeed >= displayedFeed.length && displayedFeed.length > 0 && (
                <p className="text-center text-gray-400 text-[13px] mt-6 font-medium">Semua artikel telah ditampilkan.</p>
              )}
              {displayedFeed.length === 0 && (
                <p className="text-center text-gray-500 text-[14px] mt-8 bg-gray-50 py-10 rounded-xl border border-gray-100">
                  Tidak ada artikel yang sesuai dengan filter/pencarian Anda.
                </p>
              )}
            </div>
          </div>

          {/* ── Right column (Sidebar) ─────────────────────────── */}
          <Sidebar />
        </div>
      </main>
      {reportId !== null && <ReportModal onClose={() => setReportId(null)} />}
    </>
  );
}
