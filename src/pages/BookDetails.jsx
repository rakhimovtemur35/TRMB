import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { BOOKS_DATA } from '../mockData'
import { ArrowLeft, BookOpen, Layers, Globe, Volume2, VolumeX, X, Type } from 'lucide-react'

const BookDetails = () => {
  const { id } = useParams()
  const book = BOOKS_DATA.find(b => b.id === parseInt(id))
  
  // Yangi funksiyalar uchun state'lar
  const [isReading, setIsReading] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [fontSize, setFontSize] = useState('text-base') // Matn hajmi

  if (!book) {
    return <div className="text-white text-center py-20 bg-slate-950 min-h-[calc(100vh-4rem)]">Kitob topilmadi!</div>
  }

  // Ovozli o'qish (Text to Speech) funksiyasi
  const handleSpeech = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
    } else {
      const utterance = new SpeechSynthesisUtterance(book.content)
      utterance.lang = 'uz-UZ' // O'zbekcha yoki inglizcha talaffuz uchun
      utterance.onend = () => setIsSpeaking(false)
      window.speechSynthesis.speak(utterance)
      setIsSpeaking(true)
    }
  }

  return (
    <div className="bg-slate-950 text-white min-h-[calc(100vh-4rem)] py-12 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <Link to="/books" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 text-sm">
          <ArrowLeft className="w-4 h-4" /> Katalogga qaytish
        </Link>

        <div className="grid md:grid-cols-2 gap-10 bg-slate-900 p-6 md:p-10 rounded-3xl border border-slate-800 shadow-2xl">
          <img src={book.image} alt={book.title} className="w-full h-[450px] object-cover rounded-2xl shadow-2xl border border-slate-800" />
          <div className="flex flex-col justify-between py-2">
            <div>
              <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">{book.category}</span>
              <h1 className="text-3xl font-extrabold mt-5 mb-2 leading-tight">{book.title}</h1>
              <p className="text-slate-400 text-sm mb-6">Muallif: <span className="text-indigo-400 font-medium">{book.author}</span></p>
              <p className="text-slate-300 leading-relaxed text-sm mb-8">{book.description}</p>
            </div>

            <div>
              <div className="border-t border-slate-800/80 pt-6 grid grid-cols-2 gap-4 text-sm text-slate-400 mb-6">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-400" />
                  <div>Sahifalar: <span className="text-white font-bold block text-base">{book.pages} ta</span></div>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-indigo-400" />
                  <div>Til: <span className="text-white font-bold block text-base">{book.language}</span></div>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setIsReading(true)}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition-all"
                >
                  <BookOpen className="w-5 h-5" /> Mutolaa qilish
                </button>

                <button 
                  onClick={handleSpeech}
                  className={`px-4 rounded-2xl border transition-all flex items-center justify-center ${isSpeaking ? 'bg-amber-600 border-amber-500 text-white' : 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300'}`}
                  title="Ovozli o'qish"
                >
                  {isSpeaking ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🚀 MUTOLAA REJIMIDAGI EKRAN (READER MODAL) */}
      {isReading && (
        <div className="fixed inset-0 bg-slate-950 z-50 overflow-y-auto p-6 md:p-12 flex justify-center animate-fade-in">
          <div className="max-w-2xl w-full bg-slate-900 text-slate-100 rounded-3xl p-6 md:p-10 border border-slate-800 h-fit shadow-2xl relative">
            
            {/* Top Bar Kontrollar */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6 sticky top-0 bg-slate-900 z-10">
              <div className="flex items-center gap-4">
                <h2 className="text-lg font-bold truncate max-w-[200px] md:max-w-sm">{book.title}</h2>
                <button 
                  onClick={() => setFontSize(fontSize === 'text-base' ? 'text-lg' : fontSize === 'text-lg' ? 'text-xl' : 'text-base')}
                  className="p-2 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
                  title="Shrift hajmini o'zgartirish"
                >
                  <Type className="w-4 h-4 text-slate-400" />
                </button>
              </div>
              <button 
                onClick={() => {
                  setIsReading(false)
                  window.speechSynthesis.cancel()
                  setIsSpeaking(false)
                }}
                className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Kitob Matni */}
            <p className={`${fontSize} leading-relaxed text-slate-300 font-serif whitespace-pre-line select-none`}>
              {book.content}
            </p>

            <div className="mt-12 pt-4 border-t border-slate-800 text-center text-xs text-slate-500">
              Mutolaa rejimi • ZukkoLib
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BookDetails