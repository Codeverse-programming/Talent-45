import { HashRouter, Routes, Route } from "react-router-dom"
import Home from "./Pages/Home/Home"
import FindJobs from "./Pages/FindJobs/FindJobs"

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/Talent-45" element={<Home />} />
        <Route path="/jobs" element={<FindJobs />} />
      </Routes>
    </HashRouter>
  )
}

export default App
