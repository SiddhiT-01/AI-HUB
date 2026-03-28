import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Box, Heart, Play, Loader2, Maximize2 } from 'lucide-react';

export default function SpaceDetail() {
  const { id } = useParams();
  const spaceName = decodeURIComponent(id);
  
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSpaceDetails = async () => {
      try {
        const res = await fetch(`https://huggingface.co/api/spaces/${spaceName}`);
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSpaceDetails();
  }, [spaceName]);

  const formatNum = (num) => {
    if (!num) return 0;
    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
    return num;
  };

  const embedUrl = spaceName 
    ? `https://${spaceName.replace(/\//g, '-').replace(/_/g, '-').toLowerCase()}.hf.space` 
    : '';

  return (
    <div className="min-h-[92vh] bg-[#0b0f19] text-gray-300 p-6 font-sans flex flex-col">
      <div className="max-w-6xl mx-auto w-full flex-1 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <Link to="/spaces" className="inline-flex items-center gap-2 text-gray-500 hover:text-white mb-6 font-bold transition-colors w-fit">
          <ArrowLeft size={18} /> Back to Spaces
        </Link>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-64 text-blue-500">
            <Loader2 className="animate-spin mb-4" size={40} />
            <p className="font-bold text-gray-400">Loading live AI application...</p>
          </div>
        ) : (
          <div className="bg-[#111827] border border-gray-800 rounded-[2rem] p-6 shadow-2xl flex flex-col flex-1 min-h-[75vh]">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <Box className="text-white" size={24} />
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
                    {spaceName.split('/')[1] || spaceName}
                  </h1>
                  <div className="flex items-center gap-4 text-sm font-bold text-gray-400 mt-1">
                    <span>By {data?.author || spaceName.split('/')[0]}</span>
                    <span className="flex items-center gap-1"><Heart size={14} className="text-red-500"/> {formatNum(data?.likes)}</span>
                    <span className="bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded uppercase text-[10px] tracking-wider flex items-center gap-1">
                      <Play size={10} fill="currentColor"/> Running
                    </span>
                  </div>
                </div>
              </div>
              
              <a href={`https://huggingface.co/spaces/${spaceName}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2.5 rounded-xl font-bold transition-all text-sm w-fit">
                <Maximize2 size={16} /> Open Fullscreen
              </a>
            </div>

            {/* The Live Embedded Space */}
            <div className="flex-1 w-full bg-[#0b0f19] border border-gray-800 rounded-2xl overflow-hidden relative min-h-[500px]">
              <iframe
                src={embedUrl}
                title="Embedded AI Space"
                className="w-full h-full border-0 absolute inset-0"
                allow="accelerometer; ambient-light-sensor; autoplay; battery; camera; document-domain; encrypted-media; fullscreen; geolocation; gyroscope; layout-animations; legacy-image-formats; magnetometer; microphone; midi; oversized-images; payment; picture-in-picture; publickey-credentials-get; sync-xhr; usb; vr ; wake-lock; xr-spatial-tracking"
                sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-downloads"
              ></iframe>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}