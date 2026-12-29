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
import InternshipServices from "./Pages/Internship/InternshipServices"
import HomeOther from "./Pages/HomeOther/Home"
import Services from "./Pages/Services/Services"
import ServicesContact from "./Pages/ServicesContact/ServicesContact"
import Contact from "./Pages/Contact/Contact"
import JobPlacement from "./Pages/JobPlacement/JobPlacement"
import InternshipList from "./Pages/InternshipList/InternshipList"
import InternshipDetails from "./Pages/InternshipDetails/InternshipDetails"
import InternshipApplication from "./Pages/InternshipApplication/InternshipApplication"
import BackToTop from "./components/BackToTop/BackToTop"
import { ThemeProvider } from "./Context/ThemeContext"
import Preloader from "./components/PreLoader/PreLoader"
import ScrollAnimations from "./components/ScrollAnimation/ScrollAnimation"

function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <Preloader />
        <ScrollAnimations />
        <BackToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home-other" element={<HomeOther />} />
          <Route path="/jobs" element={<FindJobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/apply/:id" element={<ApplicationForm />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<ApplicantDashboard />} />
          <Route path="/employer" element={<EmployerPortal />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/internship-services" element={<InternshipServices />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services-contact" element={<ServicesContact />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/job-placement" element={<JobPlacement />} />
          <Route path="/internships" element={<InternshipList />} />
          <Route path="/internships/:id" element={<InternshipDetails />} />
          <Route path="/internships/:id/apply" element={<InternshipApplication />} />
        </Routes>
      </HashRouter>
    </ThemeProvider>
  )
}

export default App
