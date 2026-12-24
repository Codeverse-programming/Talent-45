import { HashRouter, Routes, Route } from "react-router-dom"
import Home from "./Pages/Home/Home"
import FindJobs from "./Pages/FindJobs/FindJobs"
import JobDetails from "./Pages/JobDetails/JobDetails"

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<FindJobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
      </Routes>
    </HashRouter>
  )
}

export default App
