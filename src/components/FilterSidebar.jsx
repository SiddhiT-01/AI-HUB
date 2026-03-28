import React from 'react';
import { Box, Image, Mic, Type, Video } from 'lucide-react';

export default function FilterSidebar({ selected, onChange }) {
  
  const categories = [
    { name: "All Models", val: "", icon: <Box size={18} /> },
    { name: "Text Generation", val: "text-generation", icon: <Type size={18} /> },
    { name: "Image Generation", val: "text-to-image", icon: <Image size={18} /> },
    { name: "Voice & Audio", val: "automatic-speech-recognition", icon: <Mic size={18} /> },
    { name: "Video Generation", val: "text-to-video", icon: <Video size={18} /> }
  ];

  return (
    <div className="bg-[#111827] rounded-2xl border border-gray-800 p-5 shadow-sm sticky top-24">
      <h3 className="font-extrabold text-white mb-4 px-2 uppercase tracking-wider text-sm">Tasks</h3>
      <div className="space-y-1">
        {categories.map((cat) => (
          <button
            key={cat.val}
            onClick={() => onChange(cat.val)}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
              selected === cat.val
                ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                : "text-gray-400 hover:bg-gray-800 hover:text-white"
            }`}
          >
            <span className={selected === cat.val ? "text-blue-400" : "text-gray-500"}>
              {cat.icon}
            </span>
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
}