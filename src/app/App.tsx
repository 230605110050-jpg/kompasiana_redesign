import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Dashboard from "./pages/Dashboard";
import Home, { Header, NavBar, Footer } from "./pages/Home";
import ArticleDetail from "./pages/ArticleDetail";
import CategoryPage from "./pages/CategoryPage";
import SearchPage from "./pages/SearchPage";
import WriteArticle from "./pages/WriteArticle";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#f5f5f5]" style={{ fontFamily: "Inter, sans-serif" }}>
        <Header />
        <NavBar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/article/:id" element={<ArticleDetail />} />
          <Route path="/kategori/:categoryName" element={<CategoryPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/tulis-artikel" element={<WriteArticle />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
