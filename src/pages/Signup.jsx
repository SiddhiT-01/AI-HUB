import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';

export default function Signup() {
  const [nameVal, setNameVal] = useState('');
  const [emailVal, setEmailVal] = useState('');
  const [passVal, setPassVal] = useState('');
  const goTo = useNavigate();

  const submitForm = (e) => {
    e.preventDefault();
    goTo('/hub');
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center relative overflow-hidden bg-[#0b0f19]">
      
      <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-blue-600 rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-purple-600 rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-pulse"></div>

      <div className="w-full max-w-md bg-[#111827] border border-gray-800 p-10 rounded-[2rem] shadow-2xl z-10 mx-4 my-8">
        
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-orange-500/20 transform rotate-12 hover:rotate-0 transition-all duration-300">
            <span className="text-4xl">🤗</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white">Create Account</h2>
          <p className="text-gray-400 mt-2 font-medium">Join the AI developer community</p>
        </div>

        <form onSubmit={submitForm} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-3.5 h-5 w-5 text-gray-500" />
              <input 
                type="text" 
                required
                value={nameVal}
                onChange={(e) => setNameVal(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none bg-[#0b0f19] text-white transition-all font-medium placeholder-gray-600"
                placeholder="John Doe"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 h-5 w-5 text-gray-500" />
              <input 
                type="email" 
                required
                value={emailVal}
                onChange={(e) => setEmailVal(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-700 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none bg-[#0b0f19] text-white transition-all font-medium placeholder-gray-600"
                placeholder="student@university.edu"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 h-5 w-5 text-gray-500" />
              <input 
                type="password" 
                required
                value={passVal}
                onChange={(e) => setPassVal(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none bg-[#0b0f19] text-white transition-all font-medium placeholder-gray-600"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 group mt-2">
            Sign Up Free
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>
        </form>

        <p className="text-center text-gray-400 mt-8 font-medium">
          Already have an account? 
          <Link to="/login" className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-extrabold ml-1 hover:opacity-80">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}