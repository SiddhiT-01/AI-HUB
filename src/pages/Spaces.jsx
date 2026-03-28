import React, { useState, useEffect } from 'react';
import { Play, Heart, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getSpaces } from '../services/api';

export default function Spaces({ searchTxt }) {
  const [spaceList, setSpaceList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const tags = ["Image Generation", "Video Generation", "Text Generation", "Language Translation", "Speech Synthesis", "3D Modeling", "Object Detection"];
  
  const colorArray = [
    "from-emerald-500 to-green-700", "from-gray-600 to-gray-800", 
    "from-blue-500 to-indigo-700", "from-indigo-500 to-purple-700", 
    "from-pink-500 to-rose-700", "from-orange-500 to-red-700"
  ];

  useEffect(() => {
    const fetchIt = async () => {
      setIsLoading(true);
      const res = await getSpaces(searchTxt);
      setSpaceList(res);
      setIsLoading(false);
    };
    fetchIt();
  }, [searchTxt]);

  const fixDate = (d) => {
    if (!d) return "Recently";
    return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-gray-300 p-6 font-sans">
      <div className="max-w-[1400px] mx-auto animate-in fade-in duration-500">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <h1 className="text-4xl font-extrabold text-white flex items-center gap-4">
            <span className="grid grid-cols-2 gap-0.5 w-8 h-8 transform rotate-12">
              <div className="bg-blue-500 rounded-sm"></div><div className="bg-pink-500 rounded-sm"></div>
              <div className="bg-green-500 rounded-sm"></div><div className="bg-yellow-500 rounded-sm"></div>
            </span>
            Spaces <span className="text-gray-500 text-2xl font-medium">The AI App Directory</span>
          </h1>
          <button className="bg-gray-800 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-gray-700 hover:scale-105 transition-all shadow-lg flex items-center gap-2">
            + New Space
          </button>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-6 mb-10 no-scrollbar items-center">
          <div className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer text-orange-400 hover:scale-110 transition-transform">
            <div className="w-14 h-14 bg-orange-500/10 rounded-full flex items-center justify-center border border-orange-500/30">
              <Sparkles size={24} />
            </div>
            <span className="text-xs font-bold">Featured</span>
          </div>
          {tags.map((t, i) => (
            <div key={i} className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer hover:text-white hover:scale-110 transition-all group">
              <div className="w-14 h-14 bg-[#111827] rounded-full flex items-center justify-center border border-gray-800 group-hover:border-gray-500">
                <Play size={20} className="text-gray-400 group-hover:text-white" />
              </div>
              <span className="text-xs font-bold">{t}</span>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-extrabold text-white mb-6 flex items-center gap-2">🔥 Spaces of the week</h2>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(n => (
              <div key={n} className="h-56 bg-[#111827] rounded-2xl animate-pulse border border-gray-800"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {spaceList.map((app, i) => {
              const pickColor = colorArray[i % colorArray.length];
              return (
                <Link 
                  key={app._id || i} 
                  to={`/space/${encodeURIComponent(app.id)}`}
                  className={`bg-gradient-to-br ${pickColor} rounded-2xl p-6 h-56 flex flex-col justify-between cursor-pointer hover:-translate-y-2 hover:shadow-2xl hover:shadow-white/10 transition-all block group`}
                >
                  <div className="flex justify-between items-start">
                    <span className="bg-black/40 text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-sm">Running</span>
                    <span className="flex items-center gap-1.5 bg-black/40 text-white text-xs font-extrabold px-3 py-1.5 rounded-full backdrop-blur-sm group-hover:text-red-300 transition-colors"><Heart size={14}/> {app.likes}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-white mb-2 leading-tight truncate">{app.id.split('/')[1] || app.id}</h3>
                    <div className="flex justify-between items-center text-white/80 text-sm font-bold">
                      <span className="truncate max-w-[150px]">{app.author || app.id.split('/')[0]}</span>
                      <span>{fixDate(app.lastModified)}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}