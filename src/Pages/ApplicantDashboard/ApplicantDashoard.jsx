
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  FileText,
  BriefcaseBusiness,
  Bookmark,
  Bell,
  GraduationCap,
  Settings,
  LogOut,
  MapPin,
  //   Calendar,
  //   Search,
  Menu,
  X,
  Upload,
  //   Eye,
  Trash2,
  CheckCircle,
  Clock,
  ChevronRight,
} from "lucide-react";

import { JobsApi } from "../../components/Job/JobsApi";

function ApplicantDashboard() {
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("talent45_activeTab") || "Overview";
  });
  useEffect(() => {
    localStorage.setItem("talent45_activeTab", activeTab);
  }, [activeTab]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [profile, setProfile] = useState({
    fullName: "John Doe",
    email: "johndoe@gmail.com",
    phone: "+234 800 000 0000",
    location: "Lagos, Nigeria",
    profession: "Frontend Developer",
    about: "Passionate developer interested in building modern web applications.",
  });

  const [cv, setCv] = useState(null);

  const [savedJobs, setSavedJobs] = useState([2]);

  const [jobAlerts, setJobAlerts] = useState({
    enabled: true,
    email: true,
    preferredRole: "Frontend Developer",
    location: "Lagos, Nigeria",
  });

  // Sample application history.
  // Replace this with data from your backend later.
  const [applications] = useState([
    {
      id: 1,
      jobTitle: "Frontend Developer",
      company: "TechPlus Ltd",
      date: "Dec 10, 2026",
      status: "Under Review",
    },
    {
      id: 2,
      jobTitle: "UI/UX Designer",
      company: "Creative Studio",
      date: "Dec 12, 2026",
      status: "Shortlisted",
    },
    {
      id: 3,
      jobTitle: "Backend Developer",
      company: "Innovate Africa",
      date: "Dec 15, 2026",
      status: "Submitted",
    },
  ]);

  const menuItems = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "My Profile", icon: UserRound },
    { name: "My CV", icon: FileText },
    { name: "Browse Jobs", icon: BriefcaseBusiness },
    { name: "My Applications", icon: ClipboardIcon },
    { name: "Saved Jobs", icon: Bookmark },
    { name: "Job Alerts", icon: Bell },
    { name: "Career Readiness", icon: GraduationCap },
  ];

  function ClipboardIcon(props) {
    return <FileText {...props} />;
  }

  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleCvUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a PDF, DOC or DOCX file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Your CV must not exceed 5MB.");
      return;
    }

    setCv(file);
  };

  const toggleSavedJob = (jobId) => {
    setSavedJobs((previous) =>
      previous.includes(jobId)
        ? previous.filter((id) => id !== jobId)
        : [...previous, jobId]
    );
  };

  const getStatusStyle = (status) => {
    const styles = {
      Submitted: "bg-blue-100 text-blue-700",
      "Under Review": "bg-yellow-100 text-yellow-700",
      Shortlisted: "bg-purple-100 text-purple-700",
      Interview: "bg-orange-100 text-orange-700",
      Successful: "bg-green-100 text-green-700",
      Unsuccessful: "bg-red-100 text-red-700",
    };

    return styles[status] || "bg-gray-100 text-gray-600";
  };

  const savedJobList = JobsApi.filter((job) =>
    savedJobs.includes(job.id)
  );

  const renderJobCard = (job) => (
    <div
      key={job.id}
      className="bg-white border border-gray-100 rounded-xl p-5 hover:shadow-md transition"
    >
      <div className="flex justify-between gap-3">
        <div className="flex gap-3">
          <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden shrink-0">
            {job.logo && (
              <img
                src={job.logo}
                alt={`${job.company} logo`}
                className="w-full h-full object-contain"
              />
            )}
          </div>

          <div>
            <h3 className="font-bold text-[#020932] font-sub-heading-font">
              {job.title}
            </h3>
            <p className="text-sm text-gray-500 font-regular-font">{job.company}</p>
          </div>
        </div>

        <button
          onClick={() => toggleSavedJob(job.id)}
          className="text-gray-400 hover:text-[#feb908] h-fit"
          title="Save job"
        >
          <Bookmark
            size={21}
            fill={savedJobs.includes(job.id) ? "#feb908" : "none"}
            color={savedJobs.includes(job.id) ? "#feb908" : "currentColor"}
          />
        </button>
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-gray-500 mt-5">
        <span className="flex items-center gap-1 font-regular-font">
          <MapPin size={15} /> {job.location}
        </span>
        <span className="flex items-center gap-1 font-regular-font">
          <BriefcaseBusiness size={15} /> {job.type}
        </span>
      </div>

      <div className="flex justify-between items-center mt-5 pt-4 border-t">
        <span className="text-sm font-semibold text-[#020932] font-regular-font">
          {job.salary}
        </span>

        <Link
          to={`/jobs/${job.id}`}
          className="text-sm font-semibold text-[#020932] hover:text-[#feb908] font-regular-font"
        >
          View Details <ChevronRight size={15} className="inline" />
        </Link>
      </div>
    </div>
  );

  const renderApplications = () => (

    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden w-full">

      {/* Table Heading */}
      <div className="p-4 sm:p-5 border-b">
        <h2 className="font-bold text-[#020932] text-lg font-sub-heading-font">
          Application History
        </h2>
        <p className="text-sm text-gray-500 mt-1 font-regular-font">
          Track the progress of your job applications.
        </p>
      </div>

      {/* Responsive Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-162.5 text-left border-collapse">

          <thead className="bg-gray-50 text-sm">
            <tr>
              <th className="px-4 sm:px-5 py-4 text-sm sm:text-base font-regular-font font-semibold text-gray-500 whitespace-nowrap">
                Job Position
              </th>

              <th className="px-4 sm:px-5 py-4 text-sm sm:text-base font-regular-font font-semibold text-gray-500 whitespace-nowrap">
                Company
              </th>

              <th className="px-4 sm:px-5 py-4 text-sm sm:text-base font-regular-font font-semibold text-gray-500 whitespace-nowrap">
                Date Applied
              </th>

              <th className="px-4 sm:px-5 py-4 text-sm sm:text-base font-regular-font font-semibold text-gray-500 whitespace-nowrap">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {applications.map((application) => (
              <tr
                key={application.id}
                className="border-t border-gray-100 text-sm hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 sm:px-5 py-4 font-semibold text-[#020932] font-regular-font whitespace-nowrap">
                  {application.jobTitle}
                </td>

                <td className="px-4 sm:px-5 py-4 text-gray-600 font-regular-font whitespace-nowrap">
                  {application.company}
                </td>

                <td className="px-4 sm:px-5 py-4 text-gray-600 font-regular-font whitespace-nowrap">
                  {application.date}
                </td>

                <td className="px-4 sm:px-5 py-4 whitespace-nowrap">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold font-regular-font ${getStatusStyle(application.status)}`}
                  >
                    {application.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

        {/* Empty State */}
        {applications.length === 0 && (
          <p className="p-6 text-gray-500 text-sm font-regular-font">
            You haven't applied for any jobs yet.
          </p>
        )}
      </div>

    </div>

  );

  const renderContent = () => {
    switch (activeTab) {
      case "My Profile":
        return (
          <div className="bg-white rounded-xl p-6 border border-gray-100">
            <h2 className="text-lg font-bold font-sub-heading-font text-[#020932] mb-6">
              Manage Your Profile
            </h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Profile updated in this demo.");
              }}
              className="grid md:grid-cols-2 gap-5"
            >
              {[
                ["fullName", "Full Name"],
                ["email", "Email Address"],
                ["phone", "Phone Number"],
                ["location", "Location"],
                ["profession", "Professional Title"],
              ].map(([name, label]) => (
                <div key={name}>
                  <label className="block text-sm font-semibold mb-2 text-gray-700 font-regular-font">
                    {label}
                  </label>
                  <input
                    name={name}
                    value={profile[name]}
                    onChange={handleProfileChange}
                    required
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 font-regular-font text-sm outline-none focus:border-[#feb908]"
                  />
                </div>
              ))}

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-2 text-gray-700 font-sub-heading-font">
                  About Me
                </label>
                <textarea
                  name="about"
                  value={profile.about}
                  onChange={handleProfileChange}
                  rows="4"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#feb908] font-regular-font"
                />
              </div>

              <button className="bg-[#020932] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#feb908] transition-all duration-500 hover:text-[#020932] w-fit">
                Save Changes
              </button>
            </form>
          </div>
        );

      case "My CV":
        return (
          <div className="bg-white rounded-xl p-6 border border-gray-100">
            <h2 className="text-lg font-bold font-sub-heading-font text-[#020932]">
              CV / Resume Management
            </h2>
            <p className="text-sm text-gray-500 mt-2 font-regular-font mb-6">
              Upload your latest CV to make applying for jobs easier.
            </p>

            <label className="border-2 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center text-center cursor-pointer hover:border-[#feb908] transition">
              <Upload size={35} className="text-[#020932] mb-3" />
              <h3 className="font-semibold text-[#020932] font-sub-heading-font">
                Upload your CV
              </h3>
              <p className="text-sm text-gray-500 mt-2 font-regular-font">
                PDF, DOC or DOCX (Maximum 5MB)
              </p>
              <span className="mt-4 bg-[#102a56] text-white px-5 py-2 rounded-lg text-sm font-regular-font">
                Choose File
              </span>

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleCvUpload}
                className="hidden"
              />
            </label>

            {cv && (
              <div className="mt-5 p-4 bg-gray-50 rounded-lg flex justify-between items-center gap-3">
                <div className="flex items-center gap-3">
                  <FileText className="text-[#102a56]" />
                  <div>
                    <p className="font-semibold text-sm">{cv.name}</p>
                    <p className="text-xs text-gray-500">
                      {(cv.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setCv(null)}
                  className="text-red-500"
                  title="Remove CV"
                >
                  <Trash2 size={19} />
                </button>
              </div>
            )}
          </div>
        );

      case "Browse Jobs":
        return (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-lg font-bold text-[#020932] font-sub-heading-font">
                  Available Vacancies
                </h2>
                <p className="text-sm text-gray-500 font-regular-font">
                  Explore opportunities that match your skills.
                </p>
              </div>
              <Link
                to="/jobs"
                className="text-sm font-semibold font-regular-font text-[#020932]"
              >
                View All Jobs →
              </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {JobsApi.map(renderJobCard)}
            </div>
          </div>
        );

      case "My Applications":
        return renderApplications();

      case "Saved Jobs":
        return (
          <div>
            <h2 className="text-lg font-semibold font-regular-font text-[#102a56] mb-5">
              Your Saved Jobs
            </h2>

            {savedJobList.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-5">
                {savedJobList.map(renderJobCard)}
              </div>
            ) : (
              <div className="bg-white rounded-xl p-10 text-center">
                <Bookmark size={35} className="mx-auto text-gray-300" />
                <p className="font-semibold mt-3 text-[#102a56] font-sub-heading-font">
                  No saved jobs yet
                </p>
                <p className="text-sm text-gray-500 mt-1 font-regular-font">
                  Browse available jobs and save the ones you like.
                </p>
              </div>
            )}
          </div>
        );

      case "Job Alerts":
        return (
          <div className="bg-white rounded-xl p-6 border border-gray-100">
            <h2 className="text-lg font-bold font-sub-heading-font text-[#020932]">
              Job Alert Preferences
            </h2>
            <p className="text-sm text-gray-500 mt-2 mb-6 font-regular-font">
              Choose the opportunities you want to receive updates about.
            </p>

            <label className="flex items-center justify-between py-4 border-b">
              <div>
                <p className="font-semibold text-sm font-sub-heading-font">Enable Job Alerts</p>
                <p className="text-xs text-gray-500 font-regular-font">
                  Receive notifications about matching vacancies.
                </p>
              </div>
              <input
                type="checkbox"
                checked={jobAlerts.enabled}
                onChange={(e) =>
                  setJobAlerts({
                    ...jobAlerts,
                    enabled: e.target.checked,
                  })
                }
                className="w-5 h-5 accent-[#feb908]"
              />
            </label>

            <label className="flex items-center justify-between py-4 border-b">
              <span className="text-sm font-semibold font-sub-heading-font">Email Notifications</span>
              <input
                type="checkbox"
                checked={jobAlerts.email}
                onChange={(e) =>
                  setJobAlerts({
                    ...jobAlerts,
                    email: e.target.checked,
                  })
                }
                className="w-5 h-5 accent-[#feb908]"
              />
            </label>

            <div className="mt-5">
              <label className="block text-sm font-sub-heading-font font-semibold mb-2">
                Preferred Job Role
              </label>
              <input
                value={jobAlerts.preferredRole}
                onChange={(e) =>
                  setJobAlerts({
                    ...jobAlerts,
                    preferredRole: e.target.value,
                  })
                }
                className="w-full border rounded-lg px-4 py-3 outline-none focus:border-[#feb908] font-regular-font text-sm"
              />
            </div>

            <div className="mt-5">
              <label className="block text-sm font-sub-heading-font font-semibold mb-2">
                Preferred Location
              </label>
              <input
                value={jobAlerts.location}
                onChange={(e) =>
                  setJobAlerts({
                    ...jobAlerts,
                    location: e.target.value,
                  })
                }
                className="w-full border rounded-lg px-4 py-3 outline-none focus:border-[#feb908] font-regular-font text-sm"
              />
            </div>

            <button
              onClick={() => alert("Job alert preferences updated in this demo.")}
              className="mt-6 bg-[#020932] text-white px-6 py-3 rounded-lg font-semibold font-regular-font"
            >
              Save Preferences
            </button>
          </div>
        );

      case "Career Readiness":
        return (
          <div>
            <h2 className="text-lg font-sub-heading-font font-bold text-[#102a56] mb-2">
              Career Readiness Centre
            </h2>
            <p className="text-sm text-gray-500 font-regular-font mb-6">
              Build your skills and prepare for your next career opportunity.
            </p>

            <div className="grid md:grid-cols-2 gap-5">
              {[
                {
                  title: "CV Review",
                  description: "Get guidance on improving your CV and making it stand out.",
                },
                {
                  title: "Interview Preparation",
                  description: "Prepare for interviews with practical tips and questions.",
                },
                {
                  title: "Career Guidance",
                  description: "Get direction on career paths and professional growth.",
                },
                {
                  title: "Skills Development",
                  description: "Identify skills employers are looking for and improve them.",
                },
              ].map((service) => (
                <div
                  key={service.title}
                  className="bg-white border rounded-xl p-6"
                >
                  <GraduationCap size={28} className="text-[#feb908]" />
                  <h3 className="font-bold font-sub-heading-font text-[#102a56] mt-4">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-500 font-regular-font mt-2">
                    {service.description}
                  </p>
                  <button
                    onClick={() =>
                      alert(`${service.title} service coming soon.`)
                    }
                    className="text-sm font-sub-heading-font font-semibold text-[#102a56] mt-5"
                  >
                    Explore Service →
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div>
            {/* Dashboard Overview */}
            <div className="mb-7">
              <h2 className="text-xl font-bold font-sub-heading-font text-[#020932]">
                Welcome back, {profile.fullName.split(" ")[0]}!
              </h2>
              <p className="text-sm text-gray-500 font-regular-font mt-1">
                Here's what's happening with your job search.
              </p>
            </div>

            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-7">
              {[
                {
                  label: "Applications",
                  value: applications.length,
                  icon: BriefcaseBusiness,
                  color: "bg-blue-50 text-blue-600",
                },
                {
                  label: "Under Review",
                  value: applications.filter(
                    (a) => a.status === "Under Review"
                  ).length,
                  icon: Clock,
                  color: "bg-yellow-50 text-yellow-600",
                },
                {
                  label: "Shortlisted",
                  value: applications.filter(
                    (a) => a.status === "Shortlisted"
                  ).length,
                  icon: CheckCircle,
                  color: "bg-purple-50 text-purple-600",
                },
                {
                  label: "Saved Jobs",
                  value: savedJobs.length,
                  icon: Bookmark,
                  color: "bg-green-50 text-green-600",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white rounded-xl p-5 border border-gray-100"
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.color}`}>
                    <item.icon size={21} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#102a56] mt-4 font-sub-heading-font">
                    {item.value}
                  </h3>
                  <p className="text-xs text-gray-500 font-regular-font mt-1">{item.label}</p>
                </div>
              ))}
            </div>


            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-7 items-stretch">

              {/* Recent Applications */}
              <div className="xl:col-span-2 min-w-0">

                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold font-sub-heading-font text-[#102a56]">
                    Recent Applications
                  </h3>

                  <button
                    onClick={() => setActiveTab("My Applications")}
                    className="text-sm text-[#102a56] font-regular-font font-semibold hover:text-[#feb908] transition-colors"
                  >
                    View All
                  </button>
                </div>

                {renderApplications()}

              </div>

              {/* Complete Your Profile */}
              <div className="bg-[#020932] w-full h-full rounded-xl p-5 sm:p-6 text-white flex flex-col">

                <FileText size={32} className="text-[#feb908]" />

                <h3 className="font-bold text-lg font-sub-heading-font mt-5">
                  Complete Your Profile
                </h3>

                <p className="text-sm text-blue-100 font-regular-font mt-2 leading-6">
                  Keep your professional information and CV updated to improve your job search.
                </p>

                <button
                  onClick={() => setActiveTab("My Profile")}
                  className="mt-6 bg-[#feb908] hover:bg-[#fea008] font-regular-font text-[#102a56] px-5 py-3 rounded-lg font-semibold text-sm transition-colors w-fit"
                >
                  Update Profile
                </button>

              </div>

            </div>


            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold font-sub-heading-font text-[#102a56]">
                Recommended Jobs
              </h3>
              <button
                onClick={() => setActiveTab("Browse Jobs")}
                className="text-sm text-[#020932] font-regular-font font-semibold"
              >
                Browse All
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {JobsApi.slice(0, 2).map(renderJobCard)}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 w-64 h-screen bg-[#020932] text-white flex flex-col transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
      >
        <div className="">
          {/* Logo */}
          <div className="h-20 px-6 flex items-center justify-between border-b border-white/10">
            <div>
              <h2 className="text-2xl font-bold font-regular-font">
                Talent<span className="text-[#feb908]">45</span>
              </h2>
              <p className="text-xs text-blue-200 font-regular-font">Applicant Portal</p>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden"
            >
              <X size={22} />
            </button>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X />
          </button>
        </div>
        <div className="px-5 py-6">
          <div className="bg-white/10 rounded-xl p-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#feb908] text-[#102a56] flex items-center justify-center font-sub-heading-font font-bold">
                {profile.fullName.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold font-regular-font truncate">
                  {profile.fullName}
                </p>
                <p className="text-xs font-regular-font text-blue-200">
                  {profile.profession}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="px-6 pb-6 border-b text-center border-white/10">
          <div className="w-14 mx-auto h-14 bg-[#feb908] rounded-full flex items-center justify-center text-[#020932] text-xl font-bold font-sub-heading-font">
            {profile.fullName.charAt(0)}
          </div>
          <h3 className="font-semibold mt-3 font-sub-heading-font">{profile.fullName}</h3>
          <p className="text-xs text-blue-200 font-regular-font">{profile.profession}</p>
        </div> */}

        <nav className="flex-1 px-4 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => {
                  setActiveTab(item.name);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg mb-1 text-sm transition font-sub-heading-font ${activeTab === item.name
                  ? "bg-[#feb908] text-[#020932] font-bold"
                  : "text-blue-100 hover:bg-white/10"
                  }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button className="flex items-center gap-3 text-sm font-regular-font text-blue-100 hover:text-[#feb908] px-4 py-3">
            <Settings size={19} />
            Settings
          </button>

          <Link to="/">
            <button className="flex items-center font-regular-font gap-3 text-sm text-blue-100 hover:text-red-300 px-4 py-3">
              <LogOut size={19} />
              Logout
            </button>
          </Link>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="flex-1 min-w-0">

        {/* Topbar */}
        <header className="bg-white border-b border-gray-100 px-5 md:px-8 py-5 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden text-[#102a56]"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={25} />
            </button>

            <div>
              <h1 className="font-bold text-[#102a56] font-sub-heading-font text-lg">
                {activeTab}
              </h1>
              <p className="text-xs text-gray-500 hidden font-regular-font sm:block">
                Applicant Dashboard
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveTab("Job Alerts")}
              className="relative text-gray-500 hover:text-[#102a56]"
              title="Job alerts"
            >
              <Bell size={21} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#feb908] rounded-full" />
            </button>

            <div className="w-9 h-9 rounded-full bg-[#102a56] text-white flex items-center justify-center font-bold">
              {profile.fullName.charAt(0)}
            </div>
          </div>
        </header>

        <div className="p-5 md:p-8">
          {renderContent()}
        </div>

      </main>
    </div>
  );
}

export default ApplicantDashboard;
