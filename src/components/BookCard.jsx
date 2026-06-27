import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Star, ArrowRight, Heart } from 'lucide-react'

const BookCard = ({ book }) => {
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem('fav_books')) || []
    setIsFavorite(favs.includes(book.id))
  }, [book.id])

  const toggleFavorite = (e) => {
    e.preventDefault() // Link ishlab ketmasligi uchun
    let favs = JSON.parse(localStorage.getItem('fav_books')) || []
    if (favs.includes(book.id)) {
      favs = favs.filter(id => id !== book.id)
      setIsFavorite(false)
    } else {
      favs.push(book.id)
      setIsFavorite(false)
      setIsFavorite(true)
    }
    localStorage.setItem('fav_books', JSON.stringify(favs))
  }

  return (
    <div className="bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 border border-slate-700 flex flex-col justify-between relative group">
      
      {/* Sevimlilar tugmasi */}
      <button 
        onClick={toggleFavorite}
        className="absolute top-3 left-3 z-10 bg-slate-900/60 backdrop-blur-md p-2 rounded-xl border border-slate-700 hover:bg-slate-900 transition-colors"
      >
        <Heart className={`w-4 h-4 ${isFavorite ? 'text-red-500 fill-red-500' : 'text-slate-400'}`} />
      </button>

      <div className="h-60 bg-slate-900 overflow-hidden">
        <img 
          src={book.image} 
          alt={book.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500" }}
        />
        <span className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-indigo-400 text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border border-indigo-500/30">
          {book.category}
        </span>
      </div>

      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-3.5 h-3.5 ${i < book.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} />
            ))}
          </div>
          <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">{book.title}</h3>
          <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed mb-4">{book.description}</p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-700/50">
          <span className="text-slate-300 text-xs truncate max-w-[120px]">By {book.author}</span>
          <Link to={`/books/${book.id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
            O'qish <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default BookCard