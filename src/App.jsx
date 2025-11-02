import { useState } from 'react'

function App() {
  const [hovered, setHovered] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
      <div 
        className={`max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 transform transition-all duration-300 ${
          hovered ? 'scale-105 shadow-pink-500/50' : 'scale-100'
        }`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full p-1 mb-6">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-6xl font-bold text-gray-800">
              JD
            </div>
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Jonaceb Dev
          </h1>
          <p className="text-lg text-purple-600 font-medium mb-6">
            Front-End Developer
          </p>

          <div className="w-full space-y-3 mb-8 text-left">
            <div className="flex items-center gap-3 text-gray-600">
              <span className="text-2xl">Location</span>
              <span className="flex-1 h-px bg-gray-300"></span>
              <span className="font-medium">Pop!_OS City</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <span className="text-2xl">Code</span>
              <span className="flex-1 h-px bg-gray-300"></span>
              <span className="font-medium">React • Tailwind • JS</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <span className="text-2xl">Laptop</span>
              <span className="flex-1 h-px bg-gray-300"></span>
              <span className="font-medium">MacBook Pro 2012</span>
            </div>
          </div>

          <div className="flex gap-4">
            <a href="#" className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors">
              GitHub
            </a>
            <a href="#" className="px-6 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors">
              LinkedIn
            </a>
          </div>

          <p className="mt-6 text-sm text-gray-500">
            {hovered ? '¡Listo para codificar!' : 'Pasa el mouse por aquí'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default App