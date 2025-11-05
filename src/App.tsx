import React from 'react'
import TopTicker from './components/TopTicker'
import MintCard from './components/MintCard'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <TopTicker />
      <div className="flex-1 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="w-full h-full bg-black/80" style={{ backdropFilter: 'blur(6px)' }}></div>
        </div>

        <div className="relative z-10 flex items-center justify-center min-h-[70vh] p-6">
          <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="flex items-center justify-center">
              <div className="w-[420px] h-[420px] bg-gradient-to-br from-indigo-900 to-indigo-700 rounded-3xl shadow-2xl flex items-center justify-center">
                <img src="/assets/bg-grid.png" alt="gallery" className="w-full h-full object-cover rounded-3xl opacity-90" />
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="w-full">
                <MintCard />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
