import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Box, Users } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-[90vh] flex flex-col items-center justify-center px-4 relative overflow-hidden font-sans">
      
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600 rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600 rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-pulse"></div>

      <div className="max-w-5xl mx-auto text-center z-10 mt-10">
        <h1 className="text-6xl md:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 mb-8 tracking-tight drop-shadow-2xl">
          The Future of AI, <br /> Accessible to Everyone.
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
          Explore, test, and integrate the world's most powerful open-source AI models in seconds. Built for developers, creators, and students.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24">
          <Link to="/models" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:scale-105 hover:shadow-[0_0_30px_rgba(79,70,229,0.4)] transition-all duration-300">
            Explore Models
          </Link>
          <Link to="/signup" className="w-full sm:w-auto bg-[#111827] text-white border border-gray-700 px-10 py-4 rounded-2xl font-bold text-lg hover:border-gray-400 hover:bg-gray-800 transition-all duration-300">
            Join for Free
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto pb-10">
          <div className="bg-[#111827] p-8 rounded-3xl border border-gray-800 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 group hover:-translate-y-2 cursor-default">
            <div className="bg-blue-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Box className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-4xl font-extrabold text-white mb-2">50k+</h3>
            <p className="text-gray-500 font-bold uppercase tracking-wider text-sm">Open Source Models</p>
          </div>
          
          <div className="bg-[#111827] p-8 rounded-3xl border border-gray-800 hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300 group hover:-translate-y-2 cursor-default">
            <div className="bg-yellow-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Zap className="w-8 h-8 text-yellow-400" />
            </div>
            <h3 className="text-4xl font-extrabold text-white mb-2">Live</h3>
            <p className="text-gray-500 font-bold uppercase tracking-wider text-sm">Instant Inference API</p>
          </div>
          
          <div className="bg-[#111827] p-8 rounded-3xl border border-gray-800 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 group hover:-translate-y-2 cursor-default">
            <div className="bg-purple-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Users className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className="text-4xl font-extrabold text-white mb-2">100k+</h3>
            <p className="text-gray-500 font-bold uppercase tracking-wider text-sm">Active Developers</p>
          </div>
        </div>
      </div>
    </div>
  );
}