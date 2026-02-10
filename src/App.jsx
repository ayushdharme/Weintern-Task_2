import { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import Home from "./Pages/Home/Home"
import Video from "./Pages/Video/Video"
import { Routes, Route } from "react-router-dom";
function App() {
  const [sidebar, setsidebar] = useState(true);

  return (
    <>
      <div className="card">
        <Navbar setsidebar={setsidebar}/>
        <Routes>
          <Route path="/" element={<Home sidebar={sidebar}/>}/> 
          <Route path="/video/:categoryId/:videoId" element={<Video/>}/> 
          <Route path="/" element={<Home/>}/> 
          <Route path="/" element={<Home/>}/> 
        </Routes>
      </div>

    </>
  )
}

export default App
