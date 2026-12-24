import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./Pages/Home/Home"
import FindJobs from "./Pages/FindJobs/FindJobs"

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/Talent-45" element={<Home />} />
      <Route path="/jobs" element={<FindJobs />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
