import { HashRouter, Routes, Route } from "react-router-dom"
import Home from "./Pages/Home/Home"
import FindJobs from "./Pages/FindJobs/FindJobs"
import JobDetails from "./Pages/JobDetails/JobDetails"
import ApplicationForm from "./Pages/Apply/Apply"
import Login from "./Pages/Auth/Login/Login"
import Register from "./Pages/Auth/Register/Register"
import ApplicantDashboard from "./Pages/ApplicantDashboard/ApplicantDashoard"
import EmployerPortal from "./Pages/Employer/EmployerPortal"
import AdminDashboard from "./Pages/Admin/AdminDashboard"

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<FindJobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/apply/:id" element={<ApplicationForm />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ApplicantDashboard />} />
        <Route path="/employer" element={<EmployerPortal />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/internship-services" element={<AdminDashboard />} />
      </Routes>
    </HashRouter>
  )
}

export default App
