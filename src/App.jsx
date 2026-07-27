import Navbar from './components/Navbar'
import Cycles from './pages/Cyles'
import {Routes, Route} from 'react-router-dom'
import Home from './components/Home'
import Javascript from './pages/Javascript'
import JavaScriptTopic from './components/JavascriptTopic'

const App = ()=>{
  return(
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cycles" element={<Cycles />} />
        <Route path="/javascript" element={<Javascript />} />
        <Route
            path="/javascript/:slug"
            element={<JavaScriptTopic />}
        />
      </Routes>
    </div>
  )
}

export default App