import { useState } from 'react'

export default function App() {
  const [activeTab, setActiveTab] = useState('text');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navbar */}
      <nav className="p-6 flex justify-between items-center bg-white border-b border-slate-200">
        <h1 className="text-2xl font-bold text-blue-600">Veritas AI</h1>
        <div className="space-x-6 text-sm font-medium">
          <a href="#" className="hover:text-blue-600">How it Works</a>
          <a href="#" className="hover:text-blue-600">API Documentation</a>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">Get Started</button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-4xl mx-auto mt-20 px-6 text-center">
        <h2 className="text-5xl font-extrabold tracking-tight mb-4">
          Verify the Truth in <span className="text-blue-600">Real-Time</span>
        </h2>
        <p className="text-lg text-slate-600 mb-12">
          Detect deepfakes, rage-bait, and manipulated news using multi-layered AI forensics.
        </p>

        {/* Verification Box */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="flex border-b border-slate-100">
            <button 
              onClick={() => setActiveTab('text')}
              className={`flex-1 py-4 font-semibold ${activeTab === 'text' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-slate-500'}`}
            >
              Analyze Text/URL
            </button>
            <button 
              onClick={() => setActiveTab('image')}
              className={`flex-1 py-4 font-semibold ${activeTab === 'image' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-slate-500'}`}
            >
              Scan Image/Video
            </button>
          </div>

          <div className="p-8">
            {activeTab === 'text' ? (
              <textarea 
                placeholder="Paste news article or URL here..."
                className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            ) : (
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-12 hover:border-blue-400 cursor-pointer transition-colors bg-slate-50">
                <p className="text-slate-500">Drag and drop an image or click to upload</p>
                <p className="text-xs text-slate-400 mt-2">Supports PNG, JPG, MP4 (C2PA/SynthID Scanning)</p>
              </div>
            )}
            
            <button className="w-full mt-6 bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all">
              Run Forensic Analysis
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 text-center pb-10 text-slate-400 text-sm">
        Built by NEXUS Team • KCCITM B.Tech 2023-27
      </footer>
    </div>
  )
}