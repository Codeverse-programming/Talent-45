import { HashRouter, Routes, Route } from "react-router-dom"
import Home from "./Pages/Home/Home"
import FindJobs from "./Pages/FindJobs/FindJobs"
import JobDescription from "./Pages/JobDescription/JobDescription"

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<FindJobs />} />
        <Route path="/job-description" element={<JobDescription />} />
      </Routes>
    </HashRouter>
  )
}

export default App
