import React, { useState } from 'react';
import { Book, Search, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Docs() {
  const [searchTerm, setSearchTerm] = useState('');

  const docsData = [
    {
      category: "Hub & Client Libraries",
      items: [
        { title: "Hub", desc: "Host Git-based models, datasets, and Spaces on the HF Hub", color: "bg-orange-500", link: "https://huggingface.co/docs/hub/index" },
        { title: "Hub Python Library", desc: "Python client to interact with the Hugging Face Hub", color: "bg-blue-500", link: "https://huggingface.co/docs/huggingface_hub/index" },
        { title: "Huggingface.js", desc: "JavaScript libraries for Hugging Face with built-in TS types", color: "bg-yellow-500", link: "https://huggingface.co/docs/huggingface.js/index" },
        { title: "Tasks", desc: "Explore demos, models, and datasets for any ML tasks", color: "bg-green-500", link: "https://huggingface.co/tasks" },
        { title: "Dataset viewer", desc: "API for metadata, stats, and content of HF Hub datasets", color: "bg-purple-500", link: "https://huggingface.co/docs/hub/datasets-viewer" }
      ]
    },
    {
      category: "Deployment & Inference",
      items: [
        { title: "Inference Providers", desc: "Call 200k+ models hosted by our 10+ Inference partners", color: "bg-indigo-500", link: "https://huggingface.co/docs/inference-providers" },
        { title: "Inference Endpoints", desc: "Deploy models on dedicated & fully managed infrastructure", color: "bg-pink-500", link: "https://huggingface.co/docs/inference-endpoints/index" },
        { title: "Deploying on AWS", desc: "Train/deploy models from Hugging Face to AWS with DLCs", color: "bg-cyan-500", link: "https://huggingface.co/docs/sagemaker/index" }
      ]
    }
  ];

  const filteredDocs = docsData.map(section => ({
    ...section,
    items: section.items.filter(item => 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.desc.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(section => section.items.length > 0);

  return (
    <div className="min-h-[92vh] bg-[#0b0f19] text-gray-300 p-6 font-sans">
      <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight flex items-center gap-4 mb-10">
          <Book className="text-gray-300" size={32} />
          Documentation
        </h1>

        <div className="relative mb-12 group">
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
            <Search className="text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
          </div>
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#111827] border border-gray-800 text-white pl-14 pr-6 py-5 rounded-2xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-medium text-lg transition-all shadow-lg"
            placeholder="Ask HuggingChat or search docs..." 
          />
        </div>

        {filteredDocs.length > 0 ? (
          filteredDocs.map((section, idx) => (
            <div key={idx} className="mb-12 animate-in fade-in duration-300">
              <h2 className="text-2xl font-extrabold text-white mb-6">
                {section.category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.items.map((item, i) => (
                  <Link 
                    key={i} 
                    to="/doc/view" 
                    state={{ url: item.link, title: item.title }}
                    className="bg-[#111827] border border-gray-800 rounded-2xl p-6 hover:border-gray-500 hover:-translate-y-1 transition-all cursor-pointer group block shadow-md"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-extrabold text-white flex items-center gap-3">
                        <span className={`w-3 h-3 rounded-full ${item.color}`}></span>
                        {item.title}
                      </h3>
                      <ArrowUpRight size={18} className="text-gray-600 group-hover:text-white transition-colors" />
                    </div>
                    <p className="text-sm font-medium text-gray-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 bg-[#111827] border border-gray-800 rounded-2xl">
            <Search className="mx-auto text-gray-600 mb-4" size={48} />
            <h3 className="text-xl font-bold text-white mb-2">No documentation found</h3>
            <p className="text-gray-500 font-medium">We couldn't find any docs matching "{searchTerm}"</p>
            <button 
              onClick={() => setSearchTerm('')}
              className="mt-6 text-blue-400 hover:text-blue-300 font-bold transition-colors"
            >
              Clear search
            </button>
          </div>
        )}

      </div>
    </div>
  );
}