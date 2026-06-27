import React from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Home, Book } from 'lucide-react'

const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 backdrop-blur-md bg-opacity-90 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-wider text-indigo-400">
          <BookOpen className="w-6 h-6 text-indigo-500" />
          <span>ZukkoLib</span>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-1 hover:text-indigo-400 transition-colors duration-200">
            <Home className="w-4 h-4" /> Bosh sahifa
          </Link>
          <Link to="/books" className="flex items-center gap-1 hover:text-indigo-400 transition-colors duration-200">
            <Book className="w-4 h-4" /> Kitoblar
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar