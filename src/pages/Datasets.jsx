import React, { useState, useEffect } from 'react';
import { Database, Download, Heart, Eye } from 'lucide-react';
import { getDatasets } from '../services/api';
import { Link } from 'react-router-dom';

export default function Datasets({ searchTxt }) {
  const [dataList, setDataList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [modFilter, setModFilter] = useState('');
  const [fmtFilter, setFmtFilter] = useState('');

  const modalities = ['3D', 'Audio', 'Image', 'Text', 'Video', 'Tabular'];
  const formats = ['JSON', 'CSV', 'Parquet', 'Arrow', 'Webdataset'];

  useEffect(() => {
    const fetchIt = async () => {
      setIsLoading(true);
      const res = await getDatasets(modFilter, fmtFilter, searchTxt);
      setDataList(res);
      setIsLoading(false);
    };
    fetchIt();
  }, [modFilter, fmtFilter, searchTxt]);

  const formatNum = (num) => {
    if (!num) return 0;
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
    return num;
  };

  const fixDate = (d) => {
    if (!d) return "Recently";
    return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const toggleMod = (val) => {
    setModFilter(modFilter === val ? '' : val);
  };

  const toggleFmt = (val) => {
    setFmtFilter(fmtFilter === val ? '' : val);
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-gray-300 p-6 font-sans">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-10">
        
        <div className="w-full md:w-64 flex-shrink-0 animate-in fade-in slide-in-from-left-4 duration-500">
          <h3 className="font-extrabold text-white mb-4 uppercase tracking-wider text-sm">Modalities</h3>
          <div className="flex flex-wrap gap-2 mb-8">
            {modalities.map(mod => (
              <span 
                key={mod} 
                onClick={() => toggleMod(mod)}
                className={`px-3 py-1.5 rounded-lg text-sm font-bold cursor-pointer transition-all ${modFilter === mod ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'bg-[#1f2937] hover:bg-gray-700 hover:text-white'}`}
              >
                {mod}
              </span>
            ))}
          </div>
          
          <h3 className="font-extrabold text-white mb-4 uppercase tracking-wider text-sm">Format</h3>
          <div className="flex flex-wrap gap-2">
            {formats.map(fmt => (
              <span 
                key={fmt} 
                onClick={() => toggleFmt(fmt)}
                className={`px-3 py-1.5 rounded-lg text-sm font-bold cursor-pointer transition-all ${fmtFilter === fmt ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30' : 'bg-[#1f2937] hover:bg-gray-700 hover:text-white'}`}
              >
                {fmt}
              </span>
            ))}
          </div>
        </div>

        <div className="flex-1">
          <h1 className="text-3xl font-extrabold text-white mb-6 flex items-center gap-3">
            Datasets <span className="text-gray-500 text-xl font-medium">{dataList.length > 0 ? 'Live Results' : ''}</span>
          </h1>
          
          {isLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {[1,2,3,4,5,6].map(n => (
                <div key={n} className="h-28 bg-[#111827] border border-gray-800 rounded-xl animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 animate-in fade-in duration-500">
              {dataList.map((item) => (
                <Link 
                  key={item._id} 
                  to={`/dataset/${encodeURIComponent(item.id)}`}
                  className="bg-[#111827] border border-gray-800 rounded-xl p-5 hover:border-gray-500 hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group block"
                >
                  <h3 className="text-white font-bold flex items-center gap-3 mb-3 text-lg group-hover:text-blue-400 transition-colors truncate">
                    <Database size={18} className="text-indigo-400" />
                    {item.id}
                  </h3>
                  <div className="flex items-center gap-5 text-xs text-gray-500 font-bold">
                    <span className="flex items-center gap-1 bg-gray-800 px-2 py-1 rounded text-gray-300"><Eye size={12}/> Viewer</span>
                    <span>Updated {fixDate(item.lastModified)}</span>
                    <span className="flex items-center gap-1"><Download size={14}/> {formatNum(item.downloads)}</span>
                    <span className="flex items-center gap-1 group-hover:text-red-400 transition-colors"><Heart size={14}/> {formatNum(item.likes)}</span>
                  </div>
                </Link>
              ))}
              
              {dataList.length === 0 && (
                <div className="col-span-full text-center py-20 text-gray-500 font-bold text-lg">
                  No datasets found matching your filters.
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}