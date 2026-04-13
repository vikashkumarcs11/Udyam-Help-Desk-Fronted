import React, { useState } from 'react';
import { User, Mail, Phone, QrCode, FileText, Image as ImageIcon, Send } from 'lucide-react';
import QRiamge from "../../assets/UDYAMLOGO.jpeg"
const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
  });

  return (
    <div className="min-h-screen bg-[#080F17] flex items-center justify-center p-4 font-sans text-slate-200">
      <div className="w-full max-w-xl bg-[#0f172a]/50 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-8 pb-4 text-center">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Create Account
          </h2>
          <p className="text-slate-400 mt-2">Join us and start your journey</p>
        </div>

        <form className="p-8 pt-4 space-y-5">
          
          {/* Name Input */}
          <div className="relative group">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
            <input 
              type="text" 
              placeholder="Full Name"
              className="w-full bg-[#1a2333] border border-slate-700 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
            />
          </div>

          {/* Email Input */}
          <div className="relative group">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
            <input 
              type="email" 
              placeholder="Email Address"
              className="w-full bg-[#1a2333] border border-slate-700 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
            />
          </div>

          {/* Mobile Input */}
          <div className="relative group">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
            <input 
              type="tel" 
              placeholder="Mobile Number"
              className="w-full bg-[#1a2333] border border-slate-700 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
            />
          </div>

          {/* QR Scanner Placeholder Section */}
          <div className="bg-[#1a2333]/50 border-2 border-dashed border-slate-700 rounded-2xl p-6 flex flex-col items-center justify-center space-y-3 hover:border-blue-500/50 transition-colors group cursor-pointer">
            <img src={QRiamge} className='' alt="" />
          </div>

          {/* File Upload Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* PDF Upload */}
            <label className="flex flex-col items-center justify-center bg-[#1a2333] border border-slate-700 rounded-xl p-4 cursor-pointer hover:bg-slate-800 transition-colors group">
              <FileText className="w-6 h-6 text-emerald-400 mb-2" />
              <span className="text-xs font-semibold">Upload PDF</span>
              <input type="file" className="hidden" accept=".pdf" />
            </label>

           
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 transform active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
          >
            <span>Complete Registration</span>
            <Send className="w-5 h-5" />
          </button>

          
        </form>
      </div>
    </div>
  );
};

export default Signup;