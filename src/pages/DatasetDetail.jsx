import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Database, Download, Heart, Tag, Loader2, FileText, X } from 'lucide-react';

export default function DatasetDetail() {
  const { id } = useParams();
  const datasetName = decodeURIComponent(id);
  const [showModal, setShowModal] = useState(false);
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDatasetDetails = async () => {
      try {
        const res = await fetch(`https://huggingface.co/api/datasets/${datasetName}`);
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDatasetDetails();
  }, [datasetName]);

  const formatNum = (num) => {
    if (!num) return 0;
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
    return num;
  };

  return (
    <div className="min-h-[92vh] bg-[#0b0f19] text-gray-300 p-6 font-sans">
      <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <Link to="/datasets" className="inline-flex items-center gap-2 text-gray-500 hover:text-white mb-8 font-bold transition-colors">
          <ArrowLeft size={18} /> Back to Datasets
        </Link>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-64 text-purple-500">
            <Loader2 className="animate-spin mb-4" size={40} />
            <p className="font-bold text-gray-400">Fetching live dataset data...</p>
          </div>
        ) : (
          <div className="bg-[#111827] border border-gray-800 rounded-[2rem] p-8 md:p-10 shadow-2xl">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-gray-800 pb-8">
              <div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight flex items-center gap-4 mb-4">
                  <Database className="text-purple-500" size={36} />
                  {datasetName}
                </h1>
                <div className="flex items-center gap-6 text-gray-400 font-bold">
                  <span className="flex items-center gap-2"><Download size={18} /> {formatNum(data?.downloads)} Downloads</span>
                  <span className="flex items-center gap-2"><Heart size={18} className="text-red-500" /> {formatNum(data?.likes)} Likes</span>
                </div>
              </div>
              
              <button 
              onClick={() => setShowModal(true)}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-extrabold px-8 py-4 rounded-xl hover:opacity-90 transition-all shadow-lg flex items-center gap-2"
              >
              <FileText size={20} /> Use in API
              </button>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-extrabold text-white mb-4 flex items-center gap-2">
                <Tag size={20} className="text-gray-500" /> Dataset Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {data?.tags?.slice(0, 15).map((tag, idx) => (
                  <span key={idx} className="bg-gray-800/50 text-gray-300 border border-gray-700 px-3 py-1.5 rounded-lg text-sm font-bold uppercase tracking-wider">
                    {tag.replace('task_categories:', '').replace('size_categories:', '')}
                  </span>
                ))}
                {!data?.tags?.length && <span className="text-gray-500 font-medium">No tags provided for this dataset.</span>}
              </div>
            </div>

            <div className="w-full border border-gray-800 rounded-2xl bg-[#0b0f19] overflow-hidden p-6">
               <h3 className="text-xl font-extrabold text-white mb-2">Dataset Information</h3>
               <p className="text-gray-400 font-medium leading-relaxed">
                 This dataset is maintained by <strong className="text-white">{data?.author || datasetName.split('/')[0]}</strong>. 
                 It was last modified on {new Date(data?.lastModified).toLocaleDateString()}. 
                 To view the full raw data files and structural metadata, you can mount this dataset into your local machine using the AI Hub Python Client.
               </p>
            </div>

          </div>
        )}
      </div>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-[#111827] border border-gray-800 rounded-3xl w-full max-w-2xl p-8 shadow-2xl relative">
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-6 right-6 text-gray-500 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-full p-2 transition-all"
              >
                <X size={20} />
              </button>
              
              <h2 className="text-2xl font-extrabold text-white mb-6 flex items-center gap-2">
                <FileText className="text-purple-500" /> Use Dataset in Python
              </h2>
              <p className="text-gray-400 mb-6 font-medium">Copy the code below to load this dataset directly into your environment using the AI Hub datasets library.</p>
              
              <div className="bg-[#0b0f19] p-6 rounded-xl border border-gray-800 font-mono text-sm text-blue-300 overflow-x-auto shadow-inner leading-relaxed">
                <span className="text-pink-400">from</span> datasets <span className="text-pink-400">import</span> load_dataset<br/><br/>
                <span className="text-gray-600"># Load the dataset</span><br/>
                dataset = load_dataset(<span className="text-green-400">"{datasetName}"</span>)<br/><br/>
                <span className="text-gray-600"># View the first row of the training split</span><br/>
                <span className="text-blue-400">print</span>(dataset[<span className="text-green-400">"train"</span>][<span className="text-orange-400">0</span>])
              </div>

              <button 
                onClick={() => { 
                  navigator.clipboard.writeText(`from datasets import load_dataset\ndataset = load_dataset("${datasetName}")`); 
                  setShowModal(false); 
                  alert("Code copied to clipboard!");
                }}
                className="w-full bg-white text-black font-extrabold py-4 rounded-xl hover:bg-gray-200 transition-colors mt-6 shadow-lg"
              >
                Copy Code to Clipboard
              </button>
            </div>
          </div>
        )}
    </div>
  );
}