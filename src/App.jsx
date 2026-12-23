import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./Pages/Home/Home"
import FindJobs from "./Pages/FindJobs/FindJobs"

function App() {
  return (
    <BrowserRouter basename="/talent-45">
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/jobs" element={<FindJobs />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
