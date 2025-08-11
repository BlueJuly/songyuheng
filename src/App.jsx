import { useState } from 'react'
import { BrowserRouter as Router, Routes,Route } from 'react-router-dom';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Home';
import Skill1 from './Skill1'
import Skill2 from './Skill2'
import Skill3 from './Skill3'
import Skill4 from './Skill4'
import Skill5 from './Skill5'
import Skill6 from './Skill6'
import Skill7 from './Skill7';
function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/skill1" element={<Skill1 />} />
          <Route path="/skill2" element={<Skill2 />} />
          <Route path="/skill3" element={<Skill3 />} />
          <Route path="/skill4" element={<Skill4 />} />
          <Route path="/skill5" element={<Skill5 />} />
          <Route path="/skill6" element={<Skill6 />} />
          <Route path="/skill7" element={<Skill7 />} />
        </Routes>
    </Router>
  )
}

export default App
