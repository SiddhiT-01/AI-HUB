import React, { useState } from 'react';
import { Settings, Heart, Activity, Database, Play, Sparkles, X, Clock, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Profile() {
  const [userName, setUserName] = useState('Siddhi Tapkir');
  const [userEmail, setUserEmail] = useState('siddhi@university.edu');
  
  const [showEdit, setShowEdit] = useState(false);
  const [tempName, setTempName] = useState(userName);
  const [tempEmail, setTempEmail] = useState(userEmail);

  // Default tab set to 'api' so it shows something immediately
  const [viewTab, setViewTab] = useState('api');

  const favModels = [
    { name: "black-forest-labs/FLUX.1-schnell", tag: "text-to-image" },
    { name: "HuggingFaceH4/zephyr-7b-beta", tag: "conversational" }
  ];

  const apiLogs = [
    { action: "Generated Image with FLUX.1", time: "2 mins ago", status: "Success" },
    { action: "Chat completion with Zephyr", time: "1 hour ago", status: "Success" },
    { action: "Failed generation (Rate Limit)", time: "3 hours ago", status: "Failed" }
  ];

  const myData = [
    { name: "Skin_Care_Dataset_v1", size: "2.4 GB", tag: "Images" },
    { name: "Maharashtrian_Culture_Texts", size: "850 MB", tag: "Text" },
    { name: "Hackathon_Code_Snippets", size: "120 MB", tag: "Code" }
  ];

  const saveForm = (e) => {
    e.preventDefault();
    setUserName(tempName);
    setUserEmail(tempEmail);
    setShowEdit(false);
  };

  return (
    <div className="min-h-[90vh] relative overflow-hidden bg-[#0b0f19] pb-16">
      
      {/* Background orbs safely pushed to the back */}
      <div className="absolute top-0 left-[-10%] w-[500px] h-[500px] bg-blue-600 rounded-full mix-blend-screen filter blur-[150px] opacity-10 animate-pulse pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 right-[-10%] w-[500px] h-[500px] bg-purple-600 rounded-full mix-blend-screen filter blur-[150px] opacity-10 animate-pulse pointer-events-none -z-10"></div>

      <div className="max-w-5xl mx-auto p-6 mt-8 relative z-20">
        
        {/* Profile Header */}
        <div className="bg-[#111827] rounded-[2rem] p-8 border border-gray-800 shadow-xl flex flex-col md:flex-row items-center gap-8 mb-12 transform hover:scale-[1.01] transition-all duration-300 relative z-30">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-600 rounded-full blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative w-32 h-32 bg-gradient-to-tr from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-5xl text-white font-bold border-4 border-[#111827] shadow-inner transform group-hover:rotate-12 transition-all duration-300">
              {userName.charAt(0)}
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl font-extrabold text-white flex items-center justify-center md:justify-start gap-3">
              {userName}
              <Sparkles className="text-yellow-400 animate-bounce" size={24} />
            </h1>
            <p className="text-gray-400 mt-2 flex items-center justify-center md:justify-start gap-3 font-medium">
              {userEmail} 
              <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs px-3 py-1 rounded-full font-bold shadow-md shadow-green-500/20 animate-pulse">PRO</span>
            </p>
          </div>

          <button 
            onClick={() => {
              setTempName(userName);
              setTempEmail(userEmail);
              setShowEdit(true);
            }}
            className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-xl font-bold border border-gray-700 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer relative z-40"
          >
            <Settings size={18} /> Edit Profile
          </button>
        </div>

        {/* CLICKABLE TAB CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 relative z-30">
          <button 
            onClick={() => setViewTab('api')}
            className={`w-full text-left bg-[#111827] p-6 rounded-3xl border shadow-lg hover:-translate-y-2 transition-all duration-300 cursor-pointer group ${viewTab === 'api' ? 'border-blue-500 ring-2 ring-blue-500/30' : 'border-gray-800 hover:border-gray-700'}`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400 font-bold mb-1">API Calls</p>
                <h3 className="text-4xl font-extrabold text-white group-hover:text-blue-400 transition-colors">1,284</h3>
              </div>
              <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-2xl shadow-inner group-hover:scale-110 transition-transform">
                <Activity className="text-blue-400 w-8 h-8" />
              </div>
            </div>
          </button>
          
          <button 
            onClick={() => setViewTab('models')}
            className={`w-full text-left bg-[#111827] p-6 rounded-3xl border shadow-lg hover:-translate-y-2 transition-all duration-300 cursor-pointer group ${viewTab === 'models' ? 'border-red-500 ring-2 ring-red-500/30' : 'border-gray-800 hover:border-gray-700'}`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400 font-bold mb-1">Saved Models</p>
                <h3 className="text-4xl font-extrabold text-white group-hover:text-red-400 transition-colors">{favModels.length}</h3>
              </div>
              <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-2xl shadow-inner group-hover:scale-110 transition-transform">
                <Heart className="text-red-400 w-8 h-8" />
              </div>
            </div>
          </button>

          <button 
            onClick={() => setViewTab('data')}
            className={`w-full text-left bg-[#111827] p-6 rounded-3xl border shadow-lg hover:-translate-y-2 transition-all duration-300 cursor-pointer group ${viewTab === 'data' ? 'border-purple-500 ring-2 ring-purple-500/30' : 'border-gray-800 hover:border-gray-700'}`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400 font-bold mb-1">Total Datasets</p>
                <h3 className="text-4xl font-extrabold text-white group-hover:text-purple-400 transition-colors">{myData.length}</h3>
              </div>
              <div className="bg-purple-500/10 border border-purple-500/20 p-3 rounded-2xl shadow-inner group-hover:scale-110 transition-transform">
                <Database className="text-purple-400 w-8 h-8" />
              </div>
            </div>
          </button>
        </div>

        {/* CONTENT RENDER AREA */}
        <div className="relative z-30">
          {viewTab === 'models' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-extrabold text-white mb-6 flex items-center gap-3">
                <Heart size={28} className="text-red-500 fill-red-500" /> My Favorites
              </h2>
              <div className="space-y-4">
                {favModels.map((item, i) => (
                  <div key={i} className="bg-[#111827] rounded-2xl border border-gray-800 shadow-sm hover:border-gray-600 hover:scale-[1.01] transition-all duration-300 p-2">
                    <Link to={`/model/${encodeURIComponent(item.name)}`} className="flex flex-col md:flex-row items-center justify-between p-4 gap-4">
                      <div className="text-center md:text-left">
                        <h4 className="font-extrabold text-white text-xl">{item.name}</h4>
                        <span className="inline-block mt-2 text-xs font-bold bg-gray-800 text-gray-400 px-3 py-1 rounded-full uppercase tracking-widest border border-gray-700">
                          {item.tag}
                        </span>
                      </div>
                      <button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity shadow-md shadow-blue-500/20 w-full md:w-auto justify-center">
                        <Play size={18} fill="currentColor" /> Run Now
                      </button>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {viewTab === 'api' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-extrabold text-white mb-6 flex items-center gap-3">
                <Activity size={28} className="text-blue-500" /> Recent API Activity
              </h2>
              <div className="space-y-4">
                {apiLogs.map((log, i) => (
                  <div key={i} className="bg-[#111827] rounded-2xl border border-gray-800 shadow-sm p-5 flex items-center justify-between hover:border-gray-600 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-xl text-blue-400">
                        <Clock size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-lg">{log.action}</h4>
                        <p className="text-sm text-gray-400 font-medium">{log.time}</p>
                      </div>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${log.status === 'Success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                      {log.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {viewTab === 'data' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-extrabold text-white mb-6 flex items-center gap-3">
                <Database size={28} className="text-purple-500" /> My Datasets
              </h2>
              <div className="space-y-4">
                {myData.map((data, i) => (
                  <Link to={`/dataset/${encodeURIComponent(data.name)}`} key={i} className="block bg-[#111827] rounded-2xl border border-gray-800 shadow-sm p-5 flex items-center justify-between hover:border-gray-500 hover:scale-[1.01] transition-all cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="bg-purple-500/10 border border-purple-500/20 p-3 rounded-xl text-purple-400">
                        <FileText size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-lg">{data.name}</h4>
                        <span className="inline-block mt-1 text-xs font-bold bg-gray-800 text-gray-400 px-2 py-1 rounded-full uppercase border border-gray-700">
                          {data.tag}
                        </span>
                      </div>
                    </div>
                    <span className="text-gray-300 font-bold bg-[#0b0f19] px-4 py-2 rounded-xl border border-gray-800 shadow-sm">
                      {data.size}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

      {showEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#111827] border border-gray-800 rounded-3xl w-full max-w-md p-8 shadow-2xl relative">
            <button 
              onClick={() => setShowEdit(false)}
              className="absolute top-6 right-6 text-gray-500 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-full p-2 transition-all cursor-pointer"
            >
              <X size={20} />
            </button>
            
            <h2 className="text-2xl font-extrabold text-white mb-6">Edit Profile</h2>
            
            <form onSubmit={saveForm} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Display Name</label>
                <input 
                  type="text" 
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none bg-[#0b0f19] text-white transition-all font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Email Address</label>
                <input 
                  type="email" 
                  value={tempEmail}
                  onChange={(e) => setTempEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none bg-[#0b0f19] text-white transition-all font-medium"
                />
              </div>
              
              <button type="submit" className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-colors mt-4 cursor-pointer">
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}