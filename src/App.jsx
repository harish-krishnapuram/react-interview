import Navbar from './components/Navbar'
import Cycles from './pages/Cyles'
import {Routes, Route} from 'react-router-dom'
import Home from './components/Home'
import Javascript from './pages/Javascript'
import JavaScriptTopic from './components/JavascriptTopic'
import LearnUseMemo from './components/LearnUseMemo'
import Callback from './components/Callback'
import Counter from './components/Counter'

const App = ()=>{
  return(
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/memo' element={<LearnUseMemo/>}/>
        <Route path='/counter' element={<Counter/>}/>
        <Route path='/callback' element={<Callback/>}/>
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