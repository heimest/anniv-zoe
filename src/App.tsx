import { Routes, Route } from 'react-router-dom'
import './App.css'
import Hero from './components/Hero'
import Countdown from './components/Countdown'
import GuestBook from './components/GuestBook'
import GuestBookForm from './components/GuestBookForm'

function App() {
  return (
    <Routes>
      {/* Page principale */}
      <Route
        path="/"
        element={
          <div className="app">
            <Hero />
            <Countdown />
            <GuestBook />
          </div>
        }
      />
      {/* Page formulaire */}
      <Route path="/message" element={<GuestBookForm />} />
    </Routes>
  )
}

export default App
