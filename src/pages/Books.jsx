import React, { useState } from 'react'
import { BOOKS_DATA } from '../mockData'
import BookCard from '../components/BookCard'

const Books = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Hammasi')

  const categories = ['Hammasi', ...new Set(BOOKS_DATA.map(book => book.category))]

  const filteredBooks = BOOKS_DATA.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedCategory === 'Hammasi' || book.category === selectedCategory)
  )

  return (
    <div className="bg-slate-950 min-h-[calc(100vh-4rem)] text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-bold">Barcha Kitoblar</h2>
            <p className="text-slate-400 text-sm mt-1">O'zingizga ma'qul kelgan yo'nalishni tanlang.</p>
          </div>
          <input
            type="text"
            placeholder="Kitob nomini qidiring..."
            className="w-full md:w-80 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 transition-all text-sm"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-slate-900">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredBooks.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-900 rounded-2xl border border-slate-800">
            <p className="text-slate-400">Bunday kitob topilmadi</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Books