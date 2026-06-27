import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, BarChart3, BrainCircuit, Quote, BookOpen, Star } from 'lucide-react'
import { BOOKS_DATA } from '../mockData'

const Home = () => {
  const [currentQuote, setCurrentQuote] = useState('')
  const [mood, setMood] = useState('')
  const [aiRecommendation, setAiRecommendation] = useState(null)

  const quotes = [
    "“Kitobsiz uy — derazasiz xonaga o'xshaydi.” — Sitseron",
    "“Yaxshi kitob — eng yaxshi do'stdir.” — Bernard Shou",
    "“O'qish miya uchun xuddi jismoniy tarbiya tana uchun bo'lganidek muhimdir.” — Jozef Addison",
    "“Ilm qayd qilish bilan ovlanadigan yirtqich kabidir.” — Imom Shofiiy"
  ]

  useEffect(() => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)]
    setCurrentQuote(randomQuote)
  }, [])

  const handleAiRecommend = (e) => {
    e.preventDefault()

    if (!mood || !BOOKS_DATA || !BOOKS_DATA.length) return

    let filtered = []
    if (mood === 'kodlash') {
      filtered = BOOKS_DATA.filter(b => b.category === 'Dasturlash' || b.category === 'Frontend')
    } else if (mood === 'biznes') {
      filtered = BOOKS_DATA.filter(b => b.category === 'Biznes')
    } else if (mood === 'charchoq') {
      filtered = BOOKS_DATA.filter(b => b.category === 'Badiiy' && (b.pages || 0) < 200)
    } else {
      filtered = BOOKS_DATA.filter(b => b.category === 'Psixologiya' || b.category === 'Shaxsiy Rivojlanish')
    }

    if (filtered.length > 0) {
      const randomBook = filtered[Math.floor(Math.random() * filtered.length)]
      setAiRecommendation(randomBook)
    }
  }

  const totalBooks = BOOKS_DATA ? BOOKS_DATA.length : 0
  const totalPages = BOOKS_DATA ? BOOKS_DATA.reduce((acc, b) => acc + (b.pages || 0), 0) : 0
  const avgRating = totalBooks > 0 
    ? (BOOKS_DATA.reduce((acc, b) => acc + (b.rating || 5), 0) / totalBooks).toFixed(1) 
    : "5.0"

  return (
    <div className="bg-slate-950 text-white min-h-[calc(100vh-4rem)] py-12 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-[150px] opacity-10 pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[150px] opacity-10 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8 items-start">
        
        <div className="lg:col-span-2 space-y-8">
          
          <div className="bg-gradient-to-r from-indigo-950/40 to-slate-900 p-6 rounded-3xl border border-indigo-500/15 backdrop-blur-sm relative group">
            <Quote className="absolute right-4 bottom-4 w-12 h-12 text-indigo-500/10 group-hover:text-indigo-500/20 transition-colors" />
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest block mb-2">Kun Hikmati</span>
            <p className="text-slate-300 italic text-sm md:text-base">{currentQuote}</p>
          </div>

          <div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-indigo-400 mb-6">
              ZukkoLib <br /><span className="text-indigo-500">Kelajak Kutubxonasi</span>
            </h1>
            <p className="text-slate-400 text-sm md:text-base max-w-xl leading-relaxed mb-6">
              Siz xohlagan formatdagi mutolaa muhiti, intellektual qidiruv tizimi va ovozli robot yordamchisiga ega yagona platforma.
            </p>
            <Link to="/books" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3.5 rounded-2xl font-semibold shadow-lg shadow-indigo-600/30 transition-all transform hover:-translate-y-0.5">
              <BookOpen className="w-5 h-5" /> Katalogni ko'rish
            </Link>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-3xl backdrop-blur-md">
            <div className="flex items-center gap-2 mb-4">
              <BrainCircuit className="text-indigo-400 w-5 h-5 animate-pulse" />
              <h3 className="text-lg font-bold">AI Smart Match — Kitob Tavsiya Tizimi</h3>
            </div>
            <p className="text-slate-400 text-xs mb-4">Hozirgi holatingizni tanlang, sun'iy algoritm sizga mos keladigan eng zo'r kitobni aniqlab beradi.</p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {/* 🛠 2-Xatolik tuzatildi: bizness g'oyalardagi matn to'g'rilandi */}
              {[
                { id: 'kodlash', label: '💻 Kod yozgim kelyapti' },
                { id: 'biznes', label: '🚀 Biznes g\'oyalar kerak' },
                { id: 'shaxsiy', label: '🔥 Motivatsiya yetishmayapti' },
                { id: 'charchoq', label: '☕️ Charchadim, yengil mutolaa' }
              ].map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMood(item.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${mood === item.id ? 'bg-indigo-600 border-indigo-500 text-white shadow-md' : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}`}
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={handleAiRecommend} 
                className="w-full mt-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 text-white text-xs font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-1"
              >
                <Sparkles className="w-4 h-4" /> Mos kitobni aniqlash
              </button>
            </div>

            {/* AI Natijasi */}
            {aiRecommendation && (
              <div className="bg-indigo-950/40 border border-indigo-500/20 p-4 rounded-2xl flex gap-4">
                <img src={aiRecommendation.image} alt="" className="w-16 h-20 object-cover rounded-xl border border-indigo-500/30 shadow-md" />
                <div className="flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-indigo-400 font-bold uppercase">{aiRecommendation.category}</span>
                    <h4 className="text-sm font-bold text-white line-clamp-1">{aiRecommendation.title}</h4>
                    <p className="text-slate-400 text-[11px] line-clamp-1">Muallif: {aiRecommendation.author}</p>
                  </div>
                  <Link to={`/books/${aiRecommendation.id}`} className="text-xs font-bold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1 mt-1">
                    Hoziroq o'qish →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* O'NG TOMON: JONLI STATISTIKA PANEL */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-6 lg:sticky lg:top-24">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <BarChart3 className="text-indigo-400 w-5 h-5" />
            <h3 className="text-lg font-bold">Kutubxona Tahlili</h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl text-center">
              <span className="text-slate-500 text-xs font-semibold block mb-1">Jami Kitoblar</span>
              <span className="text-2xl font-black text-white">{totalBooks} ta</span>
            </div>
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl text-center">
              <span className="text-slate-500 text-xs font-semibold block mb-1">O'rtacha Reyting</span>
              <span className="text-2xl font-black text-amber-400 flex items-center justify-center gap-1">
                {avgRating} <Star className="w-5 h-5 fill-amber-400" />
              </span>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl">
            <span className="text-slate-500 text-xs font-semibold block mb-1">Umumiy Sahifalar Hajmi</span>
            <span className="text-xl font-black text-indigo-400">{totalPages.toLocaleString()} bet ilm</span>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Eng ko'p yo'nalishlar</h4>
            {[
              { label: 'Badiiy Adabiyot', count: BOOKS_DATA ? BOOKS_DATA.filter(b=>b.category==='Badiiy').length : 0, color: 'bg-emerald-500' },
              { label: 'Dasturlash / IT', count: BOOKS_DATA ? BOOKS_DATA.filter(b=>b.category==='Dasturlash'||b.category==='Frontend').length : 0, color: 'bg-indigo-500' },
              { label: 'Biznes / Moliya', count: BOOKS_DATA ? BOOKS_DATA.filter(b=>b.category==='Biznes').length : 0, color: 'bg-amber-500' },
              { label: 'Psixologiya', count: BOOKS_DATA ? BOOKS_DATA.filter(b=>b.category==='Psixologiya'||b.category==='Shaxsiy Rivojlanish').length : 0, color: 'bg-purple-500' }
            ].map((item, idx) => {
              const percent = totalBooks > 0 ? ((item.count / totalBooks) * 100).toFixed(0) : 0
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-300">{item.label}</span>
                    <span className="text-slate-400">{percent}% ({item.count} ta)</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                    <div className={`${item.color} h-full transition-all duration-500`} style={{ width: `${percent}%` }}></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </div>
  )
}

export default Home