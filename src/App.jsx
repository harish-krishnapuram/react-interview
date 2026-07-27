import Navbar from './components/Navbar'
import Cycles from './pages/Cyles'
import {Routes, Route} from 'react-router-dom'
import Home from './components/Home'

const App = ()=>{
  return(
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cycles" element={<Cycles />} />
      </Routes>
    </div>
  )
}

export default App