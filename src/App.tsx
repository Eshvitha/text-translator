import { NavLink, Route, Routes } from 'react-router-dom'
import Translator from './pages/Translator'
import RandomString from './pages/RandomString'
import Home from './pages/Home'

export default function App() {
  return (
    <div>
      <header className="bg-white border-b sticky top-0 z-50">
        <nav className="container flex items-center justify-between h-16">
          <NavLink to="/" className="text-xl font-bold">CodexIntern • Slab 1</NavLink>
          <div className="flex gap-4 text-gray-600">
            <NavLink to="/" className={({isActive})=> isActive ? 'active' : ''}>Home</NavLink>
            <NavLink to="/translator" className={({isActive})=> isActive ? 'active' : ''}>Translator</NavLink>
            <NavLink to="/random" className={({isActive})=> isActive ? 'active' : ''}>Random String</NavLink>
          </div>
        </nav>
      </header>
      <main className="container py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/translator" element={<Translator />} />
          <Route path="/random" element={<RandomString />} />
        </Routes>
      </main>
      <footer className="container py-8 text-sm text-gray-500">
        © {new Date().getFullYear()} Slab 1 — React + Tailwind + Router
      </footer>
    </div>
  )
}
