import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, User, Inbox, Settings, CreditCard, Zap, BookOpen, FileText, MessageSquare, LayoutGrid, Book, Sun, Moon, Sparkles, RefreshCw } from 'lucide-react';

export default function Hub() {
  const [isDark, setIsDark] = useState(true);
  const [showBanner, setShowBanner] = useState(true);
  
  const [feedTab, setFeedTab] = useState('All');
  const [trendingTab, setTrendingTab] = useState('All');

  const [myCreators, setMyCreators] = useState([
    { id: 1, name: "prithivMLmods", desc: "Realism-driven image generation, and more", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=prithiv", following: false },
    { id: 2, name: "fffiloni", desc: "Using AI for media creation", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=fffiloni", following: false },
    { id: 3, name: "mariagrandury", desc: "Exploring LLMs and languages", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria", following: false }
  ]);

  const toggleFollow = (id) => {
    setMyCreators(myCreators.map(user => 
      user.id === id ? { ...user, following: !user.following } : user
    ));
  };

  const trendList = [
    { name: "MiniMaxAI/MiniMax-M2.5", type: "Text Generation", stats: "229B • 89.9k", likes: 779, color: "text-red-400" },
    { name: "Qwen/Qwen3.5-397B-A17B", type: "Image-Text-to-Text", stats: "403B • 79.3k", likes: 722, color: "text-purple-400" },
    { name: "zai-org/GLM-5", type: "Text Generation", stats: "754B • 172k", likes: 1380, color: "text-green-400" },
    { name: "Nanbeige/Nanbeige4.1-3B", type: "Text Generation", stats: "4B • 77.3k", likes: 592, color: "text-emerald-400" }
  ];

  const themeBg = isDark ? "bg-[#0b0f19] text-gray-300" : "bg-gray-50 text-gray-800";
  const cardBg = isDark ? "bg-[#111827] border-gray-800" : "bg-white border-gray-200";
  const textMain = isDark ? "text-white" : "text-gray-900";
  const textMuted = isDark ? "text-gray-400" : "text-gray-500";
  const hoverBg = isDark ? "hover:bg-gray-800" : "hover:bg-gray-100";

  const handleMockClick = (e, feature) => {
    e.preventDefault();
    alert(`${feature} module is currently in development for v2.0!`);
  };

  return (
    <div className={`min-h-[92vh] font-sans transition-colors duration-300 ${themeBg}`}>
      
      {showBanner && (
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-black px-4 py-2.5 flex justify-between items-center font-medium text-sm animate-in slide-in-from-top-4">
          <div className="flex-1 text-center flex items-center justify-center gap-2">
            AI Hub is way more fun with friends and colleagues! <span className="text-xl">🤩</span> 
            <button onClick={(e) => handleMockClick(e, 'Organizations')} className="underline font-bold ml-2 hover:text-white transition-colors">Join an organization</button>
          </div>
          <button onClick={() => setShowBanner(false)} className="bg-black text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-gray-800 transition-colors">
            Dismiss this message
          </button>
        </div>
      )}

      <div className="max-w-[1500px] mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 mt-2">
        
        {/* SIDEBAR */}
        <div className="lg:col-span-2 space-y-6 hidden md:block">
          <button onClick={(e) => handleMockClick(e, 'New Resource')} className="flex items-center gap-2 bg-transparent border border-gray-600 text-yellow-500 font-bold px-4 py-2 rounded-lg hover:bg-gray-800 w-fit text-sm transition-colors">
            <Plus size={16} /> New
          </button>
          
          <div className={`font-bold text-lg truncate ${textMain}`}>siddhiiiiiiiiiiiiiiiiiiiiiiiiiii</div>

          <nav className="space-y-1">
            <Link to="/profile" className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${hoverBg}`}><User size={18} /> Profile</Link>
            <button onClick={(e) => handleMockClick(e, 'Inbox')} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${hoverBg}`}><Inbox size={18} /> Inbox (0)</button>
            <button onClick={(e) => handleMockClick(e, 'Settings')} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${hoverBg}`}><Settings size={18} /> Settings</button>
            <Link to="/pricing" className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${hoverBg}`}><CreditCard size={18} /> Billing</Link>
            <Link to="/pricing" className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-green-500 ${hoverBg}`}><Zap size={18} /> Get PRO</Link>
          </nav>

          <div>
            <h3 className={`text-xs font-bold uppercase tracking-wider mb-3 px-3 ${textMuted}`}>Organizations</h3>
            <button onClick={(e) => handleMockClick(e, 'Organizations')} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${hoverBg}`}><Plus size={18} /> Create New</button>
          </div>

          <div>
            <h3 className={`text-xs font-bold uppercase tracking-wider mb-3 px-3 ${textMuted}`}>Resources</h3>
            <nav className="space-y-1">
              <Link to="/docs" className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${hoverBg}`}><BookOpen size={18} /> Getting Started</Link>
              <Link to="/docs" className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${hoverBg}`}><FileText size={18} /> Documentation</Link>
              <Link to="/community" className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${hoverBg}`}><MessageSquare size={18} /> Forum</Link>
              <button onClick={(e) => handleMockClick(e, 'Tasks')} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${hoverBg}`}><LayoutGrid size={18} /> Tasks</button>
              <button onClick={(e) => handleMockClick(e, 'Learning Hub')} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${hoverBg}`}><Book size={18} /> Learn</button>
            </nav>
          </div>

          <button 
            onClick={() => setIsDark(!isDark)}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium w-full mt-10 transition-colors ${hoverBg}`}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />} {isDark ? 'Light theme' : 'Dark theme'}
          </button>
        </div>

        {/* FEED AREA */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center">
              <User size={18} className="text-gray-400" />
            </div>
            <h2 className={`text-xl font-bold ${textMain}`}>Following <span className="text-gray-500 text-sm ml-1 font-medium">0 ▽</span></h2>
          </div>

          <div className={`flex gap-4 mb-6 border-b pb-4 text-sm font-medium ${isDark ? 'border-gray-800' : 'border-gray-200'} overflow-x-auto no-scrollbar`}>
            {['All', 'Models', 'Datasets', 'Spaces', 'Papers', 'Collections', 'Community'].map(tab => (
              <span 
                key={tab}
                onClick={() => setFeedTab(tab)}
                className={`cursor-pointer px-3 py-1 rounded-full transition-colors ${feedTab === tab ? 'bg-gray-800 text-white' : textMuted + ' ' + hoverBg}`}
              >
                {tab}
              </span>
            ))}
          </div>

          {feedTab === 'All' ? (
            <div className={`border rounded-2xl p-6 shadow-md ${cardBg} animate-in fade-in`}>
              <div className="flex justify-between items-center mb-6">
                <h3 className={`font-bold flex items-center gap-2 ${textMain}`}>
                  <span className="bg-yellow-500 text-black text-[10px] px-1.5 py-0.5 rounded font-black tracking-wider">NEW</span> 
                  Follow your favorite AI creators
                </h3>
                <button className={`text-sm flex items-center gap-2 ${textMuted} hover:${textMain} transition-colors`}>
                  <RefreshCw size={14} /> Refresh List
                </button>
              </div>

              <div className="space-y-6">
                {myCreators.map((user) => (
                  <div key={user.id} className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <img src={user.img} alt="avatar" className="w-12 h-12 rounded-full bg-gray-200 border-2 border-transparent group-hover:border-blue-500 transition-colors" />
                      <div>
                        <h4 className={`font-bold text-base group-hover:underline cursor-pointer ${textMain}`}>{user.name}</h4>
                        <p className={`text-xs mt-0.5 ${textMuted}`}>{user.desc}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => toggleFollow(user.id)}
                      className={`text-sm font-bold px-5 py-1.5 rounded-full transition-all shadow-sm ${user.following ? 'bg-gray-700 text-white border border-gray-600' : 'bg-white text-black hover:bg-gray-200'}`}
                    >
                      {user.following ? 'Following' : 'Follow'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className={`border rounded-2xl p-10 shadow-md text-center ${cardBg} animate-in fade-in`}>
               <p className={textMuted}>No recent activity found for <strong>{feedTab}</strong> in your network.</p>
               <button onClick={() => setFeedTab('All')} className="mt-4 bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-700">Go back to All</button>
            </div>
          )}
        </div>

        {/* TRENDING AREA */}
        <div className="lg:col-span-4 space-y-8 hidden lg:block">
          
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Activity size={20} className={textMuted} />
              <h2 className={`font-bold text-lg ${textMain}`}>Trending <span className={`text-sm font-medium ml-2 ${textMuted}`}>last 7 days</span></h2>
            </div>

            <div className={`flex gap-3 mb-6 text-sm font-medium`}>
              {['All', 'Models', 'Datasets', 'Spaces'].map(tab => (
                <span 
                  key={tab}
                  onClick={() => setTrendingTab(tab)}
                  className={`cursor-pointer px-3 py-1 rounded-full transition-colors ${trendingTab === tab ? 'bg-gray-800 text-white' : textMuted + ' ' + hoverBg}`}
                >
                  {tab}
                </span>
              ))}
            </div>

            {trendingTab === 'All' || trendingTab === 'Models' ? (
              <div className="space-y-4 animate-in fade-in">
                {trendList.map((model, idx) => (
                  <Link to="/models" key={idx} className={`block p-3 rounded-xl border border-transparent hover:border-gray-700 transition-all ${hoverBg}`}>
                    <h4 className={`font-bold text-sm flex items-center gap-2 ${textMain}`}>
                      <Box size={14} className={model.color} /> {model.name}
                    </h4>
                    <p className={`text-xs mt-1.5 flex items-center gap-2 ${textMuted}`}>
                      <span>{model.type}</span>
                      <span>•</span>
                      <span>{model.stats}</span>
                      <span>•</span>
                      <Zap size={12} className="text-yellow-500 ml-1" /> {model.likes}
                    </p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className={`border border-dashed border-gray-700 rounded-2xl p-6 text-center animate-in fade-in`}>
                <p className={`text-sm ${textMuted}`}>No trending {trendingTab.toLowerCase()} found today.</p>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <Link to="/spaces" className="block bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 rounded-xl p-[1px] cursor-pointer hover:scale-[1.02] transition-transform shadow-lg">
              <div className="bg-[#111827] rounded-xl p-4 h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500 filter blur-[50px] opacity-20"></div>
                <div className="flex justify-between items-start relative z-10">
                  <div>
                    <h4 className="font-bold text-white flex items-center gap-2">Demo Playground <Sparkles size={14} className="text-orange-400"/></h4>
                    <p className="text-sm text-gray-400 mt-1">Free platform to access multiple AI models</p>
                  </div>
                  <span className="flex items-center gap-1 text-gray-400 text-sm"><Heart size={14}/> 771</span>
                </div>
              </div>
            </Link>

            <Link to="/spaces" className="block bg-gradient-to-r from-orange-600 to-blue-600 rounded-xl p-[1px] cursor-pointer hover:scale-[1.02] transition-transform shadow-lg">
              <div className="bg-[#111827] rounded-xl p-4 h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 filter blur-[50px] opacity-20"></div>
                <div className="flex justify-between items-start relative z-10">
                  <div>
                    <h4 className="font-bold text-white flex items-center gap-2">Reachy Phone Home 🤖</h4>
                    <p className="text-sm text-gray-400 mt-1">Phone focus companion for Reachy Mini</p>
                  </div>
                  <span className="flex items-center gap-1 text-gray-400 text-sm"><Heart size={14}/> 305</span>
                </div>
              </div>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

function Box({ size, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
      <line x1="12" y1="22.08" x2="12" y2="12"></line>
    </svg>
  );
}

function Heart({ size, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
    </svg>
  );
}

function Activity({ size, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
    </svg>
  );
}