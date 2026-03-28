import React, { useEffect, useState } from 'react';
import { getModels } from '../services/api';
import ModelCard from '../components/ModelCard';
import FilterSidebar from '../components/FilterSidebar';

export default function Home({ keyword }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('');

  // FIX: We only run this when 'activeFilter' OR 'keyword' changes.
  useEffect(() => {
    const fetchIt = async () => {
      setLoading(true);
      try {
        const res = await getModels(activeFilter, keyword);
        setData(res);
      } catch (err) {
        console.error("Failed to load models");
      }
      setLoading(false);
    };
    fetchIt();
  }, [activeFilter, keyword]); 

  return (
    <div className="max-w-[1400px] mx-auto p-6">
      
      <div className="mb-10 text-center space-y-2">
        <h1 className="text-4xl font-bold text-gray-900">
          The AI Community Building the Future.
        </h1>
        <p className="text-gray-500 text-lg">
          Explore and use thousands of open-source AI models.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-start gap-8">
        
        <FilterSidebar currentFilter={activeFilter} onFilterChange={setActiveFilter} />

        <div className="flex-1 w-full">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800 uppercase">
              {activeFilter ? activeFilter.replace(/-/g, ' ') : 'Trending Models'}
            </h2>
            <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{data.length} models</span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
               {[1,2,3,4,5,6].map((i) => (
                 <div key={i} className="h-48 bg-gray-100 rounded-xl animate-pulse"></div>
               ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.map((item) => (
                <ModelCard key={item.id} model={item} />
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}