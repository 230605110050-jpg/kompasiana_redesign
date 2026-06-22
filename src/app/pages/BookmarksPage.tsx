import { useState } from "react";
import { Bookmark, Search, Filter } from "lucide-react";
import { SUB_ARTICLES } from "../data/mockData";

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState(SUB_ARTICLES);

  const removeBookmark = (id: number) => {
    setBookmarks(bookmarks.filter(b => b.id !== id));
  };

  return (
    <div className="max-w-[1000px] mx-auto px-4 py-8 min-h-[70vh]">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-[#0057b7] rounded-full flex items-center justify-center text-white">
          <Bookmark size={20} fill="currentColor" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Markah Saya</h1>
          <p className="text-sm text-gray-500">{bookmarks.length} artikel disimpan</p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="relative w-full max-w-[300px]">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Cari markah..." 
            className="w-full bg-gray-50 border border-gray-200 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-[#0057b7]"
          />
        </div>
        <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#0057b7] ml-4 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
          <Filter size={16} /> Filter
        </button>
      </div>

      {bookmarks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarks.map((art) => (
            <div key={art.id} className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col group">
              <div className="h-[160px] relative overflow-hidden">
                <img src={art.image} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <button 
                  onClick={() => removeBookmark(art.id)}
                  className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-white text-[#2158A7] transition-colors"
                >
                  <Bookmark size={16} fill="currentColor" />
                </button>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <span className="text-[10px] font-bold text-[#2158A7] uppercase tracking-wider mb-2">{art.category}</span>
                <h3 className="text-sm font-bold text-gray-900 leading-snug line-clamp-2 mb-3 flex-1 group-hover:text-[#0057b7] transition-colors">
                  {art.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-50 mt-auto">
                  <span>Oleh <span className="font-medium text-gray-700">{art.author}</span></span>
                  <span>{art.readTime || '3 min'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-gray-100 rounded-xl p-12 text-center text-gray-500 shadow-sm">
          <Bookmark size={48} className="mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-bold text-gray-800 mb-2">Belum ada markah</h3>
          <p className="text-sm">Artikel yang Anda simpan akan muncul di sini.</p>
        </div>
      )}
    </div>
  );
}
