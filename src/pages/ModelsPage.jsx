import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { getModels } from '../services/api';
import ModelCard from '../components/ModelCard';
import FilterSidebar from '../components/FilterSidebar';

export default function ModelsPage({ searchTxt }) {
  const [models, setModels] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterTag, setFilterTag] = useState('');
  const [localSearch, setLocalSearch] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const finalSearch = localSearch || searchTxt;
        const data = await getModels(filterTag, finalSearch);
        setModels(data);
      } catch (err) {
        console.error(err);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [filterTag, localSearch, searchTxt]); 

  return (
    <div className="max-w-[1400px] mx-auto p-6 min-h-screen font-sans">
      <div className="mb-10 animate-in fade-in slide-in-from-top-4 duration-500">
        <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight">Models</h1>
        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
          <input 
            type="text"
            placeholder="Search models by name, task, or creator..." 
            className="w-full pl-12 pr-4 py-3 text-lg border-2 border-gray-800 rounded-xl focus:outline-none focus:border-gray-600 focus:ring-0 transition-all bg-[#111827] text-white shadow-sm"
            onChange={(e) => setLocalSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-start gap-8">
        
        <div className="w-full md:w-64 flex-shrink-0 animate-in fade-in slide-in-from-left-4 duration-500">
          <FilterSidebar selected={filterTag} onChange={setFilterTag} />
        </div>

        <div className="flex-1 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white uppercase tracking-wider">
              {filterTag ? filterTag.replace(/-/g, ' ') : 'All Models'}
            </h2>
            <span className="text-sm font-bold text-gray-400 bg-[#111827] px-3 py-1 rounded-full border border-gray-800">
              {models.length} results
            </span>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[1,2,3,4,5,6].map((n) => (
                 <div key={n} className="h-48 bg-[#111827] border border-gray-800 rounded-2xl animate-pulse"></div>
               ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {models.map((m) => (
                <ModelCard key={m.id} model={m} />
              ))}
              
              {models.length === 0 && (
                <div className="col-span-full text-center py-20 text-gray-500 font-bold text-lg">
                  No models found matching your search.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}