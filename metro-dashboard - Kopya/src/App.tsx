import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import FilteringFloor from './pages/FilteringFloor'
import Map from './pages/Map'

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 scroll-container">
          <div className="main-content">
            <Routes>
              <Route path="/" element={<FilteringFloor />} />
              <Route path="/filtering-floor" element={<FilteringFloor />} />
              <Route path="/map" element={<Map />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  )
}

export default App 