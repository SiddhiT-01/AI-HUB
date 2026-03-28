import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Book, ExternalLink, Terminal } from 'lucide-react';

export default function DocDetail() {
  const location = useLocation();
  const docInfo = location.state;

  if (!docInfo) {
    return <Navigate to="/docs" />;
  }

  return (
    <div className="min-h-[92vh] bg-[#0b0f19] text-gray-300 p-6 font-sans flex flex-col">
      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <Link to="/docs" className="inline-flex items-center gap-2 text-gray-500 hover:text-white mb-6 font-bold transition-colors w-fit">
          <ArrowLeft size={18} /> Back to Docs Directory
        </Link>

        <div className="bg-[#111827] border border-gray-800 rounded-[2rem] shadow-2xl p-8 md:p-12 flex flex-col">
          
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center">
              <Book className="text-blue-400" size={24} />
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              {docInfo.title}
            </h1>
          </div>

          <p className="text-xl text-gray-400 mb-10 font-medium leading-relaxed border-b border-gray-800 pb-10">
            {docInfo.desc || "Official Documentation Guide"}. This guide covers the foundational concepts, installation steps, and code examples to get you up and running quickly.
          </p>

          <div className="mb-10">
            <h2 className="text-2xl font-extrabold text-white mb-4 flex items-center gap-2">
              <Terminal size={20} className="text-gray-500"/> Getting Started
            </h2>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Before you begin integrating <strong>{docInfo.title}</strong>, ensure your environment is properly configured. You will need an active API token from your account settings.
            </p>
            
            <div className="bg-[#0b0f19] border border-gray-800 rounded-xl p-5 font-mono text-sm text-gray-300 mb-6 shadow-inner relative">
              <span className="absolute top-3 right-4 text-xs text-gray-600 font-bold uppercase">Terminal</span>
              <span className="text-green-400">npm</span> install @ai-hub/{docInfo.title.toLowerCase().replace(/\s+/g, '-')}
            </div>
          </div>

          <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-extrabold text-white mb-1">Read the Full Official Guide</h3>
              <p className="text-sm text-gray-400">Dive deeper into the complete API documentation and tutorials.</p>
            </div>
            <button 
  onClick={() => alert("The full interactive documentation viewer requires an active AI Hub Pro subscription. Please upgrade your account to unlock this feature!")}
  className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg w-full md:w-auto flex-shrink-0"
>
  Open Official Docs <ExternalLink size={16} />
</button>
          </div>

        </div>
      </div>
    </div>
  );
}