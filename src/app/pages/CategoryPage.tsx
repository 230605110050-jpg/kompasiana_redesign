import { useParams, Link } from "react-router";
import { useMemo } from "react";
import { MessageCircle, ThumbsUp } from "lucide-react";
import { POPULAR_SIDEBAR, generateCategoryArticles, CAT_COLORS } from "../data/mockData";

export default function CategoryPage() {
  const { categoryName } = useParams();
  
  // Format Kategori Name (e.g. politik-hukum -> Politik Hukum)
  const displayCategory = categoryName 
    ? categoryName.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
    : 'Semua Kategori';

  const categoryColor = CAT_COLORS[displayCategory] || '#2158A7';

  // Generate mock articles specifically for this category
  const articles = useMemo(() => {
    return generateCategoryArticles(displayCategory, 12);
  }, [displayCategory]);

  return (
    <main className="max-w-[1200px] mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
      
      {/* MAIN CONTENT (70%) */}
      <div className="flex-1 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <div className="flex items-center gap-4 mb-8 pb-4 border-b-2" style={{ borderColor: categoryColor }}>
          <h1 className="text-3xl font-black uppercase tracking-wider text-gray-900">
            # {displayCategory}
          </h1>
          <div className="bg-gray-100 text-gray-600 font-bold px-3 py-1 rounded-full text-sm">
            {articles.length} Artikel Terbaru
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map(article => (
            <Link to={`/article/${article.id}`} key={article.id} className="group cursor-pointer flex flex-col">
              <div className="w-full h-[200px] rounded-xl overflow-hidden mb-4 relative">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold uppercase rounded shadow-sm" style={{ color: categoryColor }}>
                  {article.category}
                </div>
              </div>
              <h2 className="text-xl font-bold font-serif text-gray-900 group-hover:text-blue-600 leading-[1.3] mb-2 line-clamp-2">
                {article.title}
              </h2>
              <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                {article.summary}
              </p>
              <div className="flex items-center justify-between text-xs text-gray-500 mt-auto pt-4 border-t border-gray-50">
                <div className="flex items-center gap-2">
                  <img src={article.avatar} alt={article.author} className="w-6 h-6 rounded-full object-cover" />
                  <span className="font-semibold">{article.author}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span>{article.time}</span>
                  <div className="flex items-center gap-1"><ThumbsUp size={12} /> {article.votes}</div>
                  <div className="flex items-center gap-1"><MessageCircle size={12} /> {article.comments}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {/* Pagination Dummy */}
        <div className="mt-12 flex justify-center gap-2">
          {[1, 2, 3, 4, 5].map(page => (
            <button key={page} className={`w-10 h-10 rounded-lg font-bold ${page === 1 ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'} transition-colors`}>
              {page}
            </button>
          ))}
          <button className="px-4 h-10 rounded-lg font-bold bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">
            Selanjutnya
          </button>
        </div>
      </div>

      {/* RIGHT SIDEBAR (30%) */}
      <aside className="w-full lg:w-[320px] shrink-0">
        <h3 className="font-black text-lg mb-4 text-gray-800 uppercase tracking-wide border-b-2 border-black pb-2">
          Populer di {displayCategory}
        </h3>
        <div className="flex flex-col gap-6 mb-8">
          {POPULAR_SIDEBAR.slice(0, 4).map((art, idx) => (
            <Link to={`/article/${art.id}`} key={art.id} className="group cursor-pointer flex gap-4 items-center">
              <div className="text-4xl font-black text-gray-200 italic shrink-0 w-8">{idx + 1}</div>
              <div>
                <h4 className="font-bold text-[15px] text-gray-800 leading-snug group-hover:text-blue-600 line-clamp-2 mb-1">
                  {art.title}
                </h4>
                <div className="text-xs text-gray-500">{art.author} • {art.time}</div>
              </div>
            </Link>
          ))}
        </div>

        {/* Ad Banner Sidebar */}
        <div className="w-full h-[300px] rounded-xl overflow-hidden shadow-sm relative cursor-pointer group mb-6">
          <img src="https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?w=300&h=300&fit=crop" alt="Advertisement" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5">
            <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm text-[10px] text-white/80 px-2 py-0.5 rounded">Iklan</div>
            <h3 className="text-white font-black text-2xl mb-1 leading-tight shadow-sm">SUMMER<br/>COLLECTION</h3>
            <p className="text-gray-300 text-sm mb-4 drop-shadow-md">Diskon hingga 70% untuk item pilihan.</p>
            <span className="inline-block text-center w-full bg-white text-black font-bold text-sm px-4 py-2.5 rounded-full hover:bg-gray-100 transition-colors">Belanja Sekarang</span>
          </div>
        </div>
      </aside>

    </main>
  );
}
