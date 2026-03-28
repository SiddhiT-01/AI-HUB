import React from 'react';
import { Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ onSearch }) {
  const currentUrl = useLocation().pathname;
  
  const hideSearch = ['/', '/login', '/signup', '/profile'].includes(currentUrl);
  const showSearch = !hideSearch;

  return (
    <nav className="bg-[#0b0f19] border-b border-gray-800 px-4 py-3 sticky top-0 z-50 text-gray-300">
      <div className="max-w-[1500px] mx-auto flex items-center justify-between">
        
        <Link to="/" className="flex items-center gap-2 mr-6 hover:opacity-80 transition-opacity">
          <div className="text-2xl">🤗</div>
          <span className="text-xl font-extrabold text-white tracking-tight">AI Hub</span>
        </Link>

        {showSearch && (
          <div className="hidden md:flex flex-1 max-w-xl relative mr-8 animate-in fade-in slide-in-from-top-2 duration-300">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input 
              type="text"
              placeholder="Search models, datasets, users..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-700 rounded-lg focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500 bg-[#111827] text-white text-sm transition-all"
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>
        )}

        <div className="hidden lg:flex items-center gap-6 font-bold text-sm mr-auto">
          <Link to="/models" className={`${currentUrl === '/models' ? 'text-white' : 'text-gray-400 hover:text-white'} transition-colors`}>Models</Link>
          <Link to="/datasets" className={`${currentUrl === '/datasets' ? 'text-white' : 'text-gray-400 hover:text-white'} transition-colors`}>Datasets</Link>
          <Link to="/spaces" className={`${currentUrl === '/spaces' ? 'text-white' : 'text-gray-400 hover:text-white'} transition-colors`}>Spaces</Link>
          <Link to="/community" className={`${currentUrl === '/community' ? 'text-white' : 'text-gray-400 hover:text-white'} transition-colors`}>🔥 Community</Link>
          <Link to="/docs" className={`${currentUrl === '/docs' ? 'text-white' : 'text-gray-400 hover:text-white'} transition-colors`}>Docs</Link>
          <Link to="/pricing" className={`${currentUrl === '/pricing' ? 'text-white' : 'text-gray-400 hover:text-white'} transition-colors`}>Pricing</Link>
        </div>

        <div className="flex items-center gap-4 text-sm font-bold">
          <Link to="/login" className="text-gray-400 hover:text-white hidden sm:block transition-colors">Log In</Link>
          <Link to="/signup" className="bg-white text-black px-5 py-2 rounded-lg hover:bg-gray-200 hover:scale-105 transition-all">Sign Up</Link>
          <Link to="/profile">
            <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-extrabold shadow-sm hover:scale-110 transition-transform cursor-pointer">
              S
            </div>
          </Link>
        </div>

      </div>
    </nav>
  );
}