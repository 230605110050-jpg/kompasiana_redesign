const fs = require('fs');
const path = 'd:\\KULIAH\\KULIAH SMESTER 6\\kompasiana\\src\\app\\pages\\Home.tsx';
let c = fs.readFileSync(path, 'utf8');

c = c.replace(
  'import { BrowserRouter, Routes, Route, Link } from "react-router";',
  'import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router";'
);

c = c.replace('function HeadlineHariIni() {', 'function HeadlineHariIni() { const navigate = useNavigate();');
c = c.replace('<div className="relative rounded-lg overflow-hidden cursor-pointer group h-[280px]">', '<div className="relative rounded-lg overflow-hidden cursor-pointer group h-[280px]" onClick={() => navigate(\'/article/\' + HERO.id)}>');
c = c.replace('<div key={art.id} className="relative rounded-lg overflow-hidden cursor-pointer group h-[134px]">', '<div key={art.id} className="relative rounded-lg overflow-hidden cursor-pointer group h-[134px]" onClick={() => navigate(\'/article/\' + art.id)}>');

c = c.replace('function TrendingSection() {', 'function TrendingSection() { const navigate = useNavigate();');
c = c.replace('<div key={art.id} className="flex-shrink-0 w-[240px] bg-white border border-gray-100 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer group">', '<div key={art.id} className="flex-shrink-0 w-[240px] bg-white border border-gray-100 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer group" onClick={() => navigate(\'/article/\' + art.id)}>');

c = c.replace('function RekomendasiSection() {', 'function RekomendasiSection() { const navigate = useNavigate();');
c = c.replace('<div key={art.id} className="bg-white border border-gray-100 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer group flex flex-col h-full">', '<div key={art.id} className="bg-white border border-gray-100 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer group flex flex-col h-full" onClick={() => navigate(\'/article/\' + art.id)}>');

c = c.replace('function FeedCard({ art, onReport }: { art: Article; onReport: (id: number) => void }) {', 'function FeedCard({ art, onReport }: { art: Article; onReport: (id: number) => void }) { const navigate = useNavigate();');
c = c.replace('<div className="flex gap-4 md:gap-6 p-4 md:p-5 bg-white border border-gray-100 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] group cursor-pointer hover:shadow-md hover:border-blue-200 transition-all hover:-translate-y-0.5">', '<div className="flex gap-4 md:gap-6 p-4 md:p-5 bg-white border border-gray-100 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] group cursor-pointer hover:shadow-md hover:border-blue-200 transition-all hover:-translate-y-0.5" onClick={() => navigate(\'/article/\' + art.id)}>');

c = c.replace('function TopikPilihanCarousel() {', 'function TopikPilihanCarousel() { const navigate = useNavigate();');
c = c.replace(
  '<div key={art.id} className="flex-shrink-0 w-[calc(33.333%-11px)] sm:w-[calc(33.333%-16px)] h-[250px] sm:h-[290px] border-4 border-[#4B9CE2] rounded-xl overflow-hidden relative cursor-pointer group bg-gray-900">',
  '<div key={art.id} className="flex-shrink-0 w-[calc(33.333%-11px)] sm:w-[calc(33.333%-16px)] h-[250px] sm:h-[290px] border-4 border-[#4B9CE2] rounded-xl overflow-hidden relative cursor-pointer group bg-gray-900" onClick={() => navigate(\'/article/\' + art.id)}>'
);

c = c.replace('function Sidebar() {', 'function Sidebar() { const navigate = useNavigate();');
c = c.replace('<div key={art.id} className="flex items-center gap-3 p-4 hover:bg-gray-50 cursor-pointer group transition-colors">', '<div key={art.id} className="flex items-center gap-3 p-4 hover:bg-gray-50 cursor-pointer group transition-colors" onClick={() => navigate(\'/article/\' + art.id)}>');

fs.writeFileSync(path, c);
console.log('success');
