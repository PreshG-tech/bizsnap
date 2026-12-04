import React from 'react'
import {Search} from 'lucide-react'

const what = () => {
  return (<section className="relative bg-white overflow-hidden">
  

    <div className="relative bg-gradient-to-r from-indigo-600 via-blue-900 to-purple-900 text-white pt-16 pb-36 md:pb-48">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 items-center gap-2">
        
      <div className="flex justify-center w-[280px]">
          <div className=" flex items-center   border-white/30">
           <img src="/smartphone.png" alt="" />
          </div>
        </div>
       
  
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Not just a search. A whole world of businesses to discover.

          </h1>
          <p className="mt-4 text-indigo-100 text-sm md:text-base">
          Explore local businesses, see what they offer, discover their latest updates and connect directly with the people behind them.

          </p>
          <button className="mt-6 px-6 py-3 bg-white/20 hover:bg-white/30 rounded-lg font-medium transition hover:cursor-pointer">
            Get Started
          </button>
        </div>
      </div>
  
      
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-24 md:h-36" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path 
            fill="#ffffff" 
            d="M0,128L80,149.3C160,171,320,213,480,213.3C640,213,800,171,960,165.3C1120,160,1280,192,1360,208L1440,224L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z">
          </path>
        </svg>
      </div>
    </div>
  
  
    <div className="relative z-10 max-w-4xl mx-auto px-6 -mt-16 md:-mt-24 pb-16">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        
       
        <div className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100">
          <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
            <Search size={18} />
          </div>
          <h3 className="text-xl font-bold text-indigo-600">Discover</h3>
          <p className="text-xs text-gray-500 mt-1">Find businesses around you.</p>
        </div>
  
       
        <div className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100">
          <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
            👥
          </div>
          <h3 className="text-xl font-bold text-indigo-600">Explore</h3>
          <p className="text-xs text-gray-500 mt-1">View their works and services</p>
        </div>
  
     
        <div className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100">
          <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
            🌐
          </div>
          <h3 className="text-xl font-bold text-indigo-600">Connect</h3>
          <p className="text-xs text-gray-500 mt-1">Contac the business and Seal the deal</p>
        </div>
  
      </div>
    </div>
  
  </section>
  
   
  )
}

export default what

