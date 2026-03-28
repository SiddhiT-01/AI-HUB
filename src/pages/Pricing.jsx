import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

export default function Pricing() {
  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');

  const handleSubscribe = (plan) => {
    setSelectedPlan(plan);
    setShowModal(true);
  };

  return (
    <div className="min-h-[92vh] bg-[#0b0f19] text-gray-300 font-sans flex flex-col items-center justify-center p-6 pb-20">
       
       {/* Header Text */}
       <div className="text-center max-w-4xl mx-auto mb-16 animate-in fade-in slide-in-from-bottom-4 mt-10">
          <span className="text-yellow-500 font-extrabold tracking-widest text-sm uppercase mb-4 block">Pricing</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Leveling up AI collaboration.</h1>
          <p className="text-lg md:text-xl text-gray-400 font-medium max-w-2xl mx-auto">Give your personal account or your organization the most advanced platform to build AI.</p>
       </div>

       {/* Pricing Cards Grid */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto w-full animate-in fade-in slide-in-from-bottom-6 duration-500">

         {/* Pro Card */}
         <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8 hover:border-gray-500 transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-green-500/10 flex flex-col group">
           <div className="mb-6">
             <h2 className="text-3xl font-extrabold text-white flex items-center gap-3">
               <span className="bg-green-500 text-black text-[10px] font-extrabold px-2 py-1 rounded uppercase tracking-wider">Pro</span> PRO Account
             </h2>
             <p className="text-gray-400 mt-3 font-medium">Boost your personal HF experience</p>
           </div>
           <div className="bg-[#0b0f19] border border-gray-800 rounded-2xl p-6 mb-8 flex-1 group-hover:border-gray-700 transition-colors">
             <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Subscribe For</p>
             <div className="flex items-baseline gap-2">
               <span className="text-5xl font-extrabold text-white">$9</span>
               <span className="text-gray-500 font-bold">per month</span>
             </div>
           </div>
           <button 
             onClick={() => handleSubscribe('PRO Account')} 
             className="w-full bg-gradient-to-r from-pink-500 via-orange-400 to-green-500 hover:opacity-90 text-black font-extrabold py-4 rounded-xl transition-all shadow-lg text-lg"
           >
             Get PRO
           </button>
         </div>

         {/* Team Card */}
         <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8 hover:border-gray-500 transition-all hover:-translate-y-2 hover:shadow-2xl flex flex-col group">
           <div className="mb-6">
             <h2 className="text-3xl font-extrabold text-white">Team</h2>
             <p className="text-gray-400 mt-3 font-medium">Instant setup for growing teams</p>
           </div>
           <div className="bg-[#0b0f19] border border-gray-800 rounded-2xl p-6 mb-8 flex-1 group-hover:border-gray-700 transition-colors">
             <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Subscribe For</p>
             <div className="flex items-baseline gap-2">
               <span className="text-5xl font-extrabold text-white">$20</span>
               <span className="text-gray-500 font-bold text-sm">per user per month</span>
             </div>
           </div>
           <button 
             onClick={() => handleSubscribe('Team')} 
             className="w-full bg-white hover:bg-gray-200 text-black font-extrabold py-4 rounded-xl transition-all shadow-lg text-lg"
           >
             Get Team (via credit card)
           </button>
         </div>

         {/* Enterprise Card */}
         <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8 hover:border-gray-500 transition-all hover:-translate-y-2 hover:shadow-2xl flex flex-col group">
           <div className="mb-6">
             <h2 className="text-3xl font-extrabold text-white">Enterprise</h2>
             <p className="text-gray-400 mt-3 font-medium">Custom onboarding and enterprise features</p>
           </div>
           <div className="bg-[#0b0f19] border border-gray-800 rounded-2xl p-6 mb-8 flex-1 group-hover:border-gray-700 transition-colors">
             <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Subscribe For</p>
             <div className="flex items-baseline gap-2">
               <span className="text-5xl font-extrabold text-white">$50</span>
               <span className="text-gray-500 font-bold text-sm">per user per month</span>
             </div>
           </div>
           <button 
             onClick={() => handleSubscribe('Enterprise')} 
             className="w-full bg-white hover:bg-gray-200 text-black font-extrabold py-4 rounded-xl transition-all shadow-lg text-lg"
           >
             Contact Sales
           </button>
         </div>

       </div>

       {/* Interactive Checkout Modal */}
       {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-[#111827] border border-gray-800 rounded-3xl w-full max-w-md p-8 shadow-2xl relative text-center">
              <button 
                onClick={() => setShowModal(false)} 
                className="absolute top-6 right-6 text-gray-500 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-full p-2 transition-all"
              >
                <X size={20} />
              </button>
              
              <div className="mx-auto w-16 h-16 bg-blue-500/10 border border-blue-500/20 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <CheckCircle2 className="text-blue-500" size={32} />
              </div>
              
              <h2 className="text-2xl font-extrabold text-white mb-2">Select {selectedPlan}</h2>
              <p className="text-gray-400 font-medium mb-8 leading-relaxed">
                {selectedPlan === 'Enterprise' 
                  ? "A technical sales representative will contact you shortly to set up your custom enterprise AI environment." 
                  : "In a real production application, clicking this button would securely redirect the user to a Stripe Checkout portal to process their credit card!"}
              </p>
              
              <button 
                onClick={() => setShowModal(false)}
                className="w-full bg-blue-600 text-white font-extrabold py-4 rounded-xl hover:bg-blue-500 transition-colors shadow-lg"
              >
                Close Mockup
              </button>
            </div>
          </div>
       )}
    </div>
  );
}