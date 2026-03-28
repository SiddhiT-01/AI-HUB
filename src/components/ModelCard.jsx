import React from 'react';
import { Link } from 'react-router-dom';
import { Download, Heart, Box, Type, Image, Mic, Video } from 'lucide-react';

export default function ModelCard({ model }) {
  const formatNum = (num) => {
    if (!num) return 0;
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
    return num;
  };

  const getIcon = (tagVal) => {
    if (!tagVal) return <Box size={18} className="text-gray-400" />;
    if (tagVal.includes('text-to-image')) return <Image size={18} className="text-pink-400" />;
    if (tagVal.includes('text')) return <Type size={18} className="text-blue-400" />;
    if (tagVal.includes('speech') || tagVal.includes('audio')) return <Mic size={18} className="text-purple-400" />;
    if (tagVal.includes('video')) return <Video size={18} className="text-orange-400" />;
    return <Box size={18} className="text-gray-400" />;
  };

  const tagText = model.pipeline_tag || 'Generic';

  return (
    <Link to={`/model/${encodeURIComponent(model.modelId)}`}>
      <div className="bg-[#111827] border border-gray-800 rounded-2xl p-5 h-full hover:border-gray-600 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 group">
        
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-gray-800/50 p-2.5 rounded-xl group-hover:bg-gray-800 transition-colors">
              {getIcon(model.pipeline_tag)}
            </div>
            <h3 className="font-bold text-white text-lg leading-tight line-clamp-1 group-hover:text-blue-400 transition-colors">
              {model.modelId.split('/')[1] || model.modelId}
            </h3>
          </div>
        </div>

        <p className="text-sm font-bold text-gray-400 bg-gray-800/50 inline-block px-3 py-1 rounded-full mb-6 uppercase tracking-wider text-[11px]">
          {tagText}
        </p>

        <div className="flex items-center gap-5 text-sm text-gray-500 font-bold">
          <div className="flex items-center gap-1.5">
            <Download size={16} className="text-gray-400" />
            <span>{formatNum(model.downloads)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Heart size={16} className="text-gray-400 group-hover:text-red-500 transition-colors" />
            <span>{formatNum(model.likes)}</span>
          </div>
        </div>

      </div>
    </Link>
  );
}