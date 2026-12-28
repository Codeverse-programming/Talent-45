
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Building2,
  FilePlus2,
  Package,
  ClipboardList,
  Users,
  MessageSquare,
  Settings,
  Bell,
//   Search,
  Menu,
  X,
  LogOut,
  BriefcaseBusiness,
  Clock,
  CheckCircle,
  AlertCircle,
  Upload,
  Pencil,
//   Eye,
  Send,
//   MapPin,
//   CalendarDays,
//   ChevronRight,
} from "lucide-react";

function EmployerPortal() {
  const [activeTab, setActiveTab] = useState(() => {
      return localStorage.getItem("talent45_activeTab") || "Overview";
    });
    useEffect(() => {
      localStorage.setItem("talent45_activeTab", activeTab);
    }, [activeTab]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [company, setCompany] = useState({
    name: "TechPlus Limited",
    industry: "Information Technology",
    location: "Lagos, Nigeria",
    website: "https://www.techplus.com",
    email: "hr@techplus.com",
    phone: "+234 800 000 0000",
    description:
      "A technology company focused on developing innovative digital solutions.",
  });

  const [isEditingCompany, setIsEditingCompany] = useState(false);

  const [selectedPackage, setSelectedPackage] = useState("Standard");

  const [requests, setRequests] = useState([
    {
      id: 1,
      title: "Frontend Developer",
      department: "Engineering",
      package: "Standard",
      date: "Dec 18, 2026",
      status: "Under Review",
    },
    {
      id: 2,
      title: "Digital Marketing Specialist",
      department: "Marketing",
      package: "Basic",
      date: "Dec 20, 2026",
      status: "Approved",
    },
    {
      id: 3,
      title: "Cloud Engineer",
      department: "IT",
      package: "Premium",
      date: "Dec 22, 2026",
      status: "In Progress",
    },
    {
      id: 4,
      title: "UI/UX Designer",
      department: "Design",
      package: "Standard",
      date: "Dec 24, 2026",
      status: "Pending Review",
    },
  ]);

  const [requestForm, setRequestForm] = useState({
    title: "",
    department: "",
    location: "",
    employmentType: "Full-time",
    salary: "",
    vacancies: "1",
    description: "",
    requirements: "",
  });

  const [jobFile, setJobFile] = useState(null);

  const [candidates, setCandidates] = useState([
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Frontend Developer",
      experience: "4 years experience",
      location: "Lagos, Nigeria",
      status: "Pending Review",
    },
    {
      id: 2,
      name: "Michael Williams",
      role: "Frontend Developer",
      experience: "5 years experience",
      location: "Abuja, Nigeria",
      status: "Shortlisted",
    },
    {
      id: 3,
      name: "David James",
      role: "Cloud Engineer",
      experience: "3 years experience",
      location: "Lagos, Nigeria",
      status: "Pending Review",
    },
  ]);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "Talent45 Consultant",
      message:
        "We have started reviewing applications for your Frontend Developer vacancy.",
      date: "Today",
    },
    {
      id: 2,
      sender: "Talent45 Consultant",
      message:
        "Please confirm the preferred interview schedule for shortlisted candidates.",
      date: "Yesterday",
    },
  ]);

  const [messageText, setMessageText] = useState("");

  const navigation = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Company Profile", icon: Building2 },
    { name: "Recruitment Requests", icon: FilePlus2 },
    { name: "Packages", icon: Package },
    { name: "Assignments", icon: ClipboardList },
    { name: "Candidates", icon: Users },
    { name: "Messages", icon: MessageSquare },
  ];

  const statusStyle = (status) => {
    const styles = {
      "Pending Review": "bg-yellow-100 text-yellow-700",
      "Under Review": "bg-blue-100 text-blue-700",
      Approved: "bg-green-100 text-green-700",
      "In Progress": "bg-purple-100 text-purple-700",
      Shortlisted: "bg-green-100 text-green-700",
      Rejected: "bg-red-100 text-red-700",
    };

    return styles[status] || "bg-gray-100 text-gray-600";
  };

  const handleRequestSubmit = (e) => {
    e.preventDefault();

    const newRequest = {
      id: Date.now(),
      title: requestForm.title,
      department: requestForm.department,
      package: selectedPackage,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      status: "Pending Review",
    };

    setRequests((prev) => [newRequest, ...prev]);

    setRequestForm({
      title: "",
      department: "",
      location: "",
      employmentType: "Full-time",
      salary: "",
      vacancies: "1",
      description: "",
      requirements: "",
    });

    setJobFile(null);
    setActiveTab("Recruitment Requests");
  };

  const updateCandidateStatus = (id, status) => {
    setCandidates((prev) =>
      prev.map((candidate) =>
        candidate.id === id
          ? { ...candidate, status }
          : candidate
      )
    );
  };

  const sendMessage = (e) => {
    e.preventDefault();

    if (!messageText.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: "You",
        message: messageText,
        date: "Just now",
      },
    ]);

    setMessageText("");
  };

  const stats = [
    {
      title: "Recruitment Requests",
      value: requests.length,
      icon: BriefcaseBusiness,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Pending Review",
      value: requests.filter(
        (r) =>
          r.status === "Pending Review" ||
          r.status === "Under Review"
      ).length,
      icon: Clock,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
    },
    {
      title: "Shortlisted Candidates",
      value: candidates.filter(
        (c) => c.status === "Shortlisted"
      ).length,
      icon: Users,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      title: "Approved Requests",
      value: requests.filter(
        (r) => r.status === "Approved"
      ).length,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
  ];

  const pageTitle = activeTab;

  const renderOverview = () => (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-7">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500 font-regular-font">
                    {stat.title}
                  </p>
                  <h3 className="text-2xl font-bold text-[#102a56] mt-2">
                    {stat.value}
                  </h3>
                </div>

                <div className={`${stat.bg} ${stat.color} p-3 rounded-lg`}>
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-7">
        <div className="xl:col-span-2 bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="p-5 border-b flex justify-between items-center">
            <div>
              <h3 className=" text-[#102a56] font-sub-heading-font">
                Recent Recruitment Requests
              </h3>
              <p className="text-sm font-regular-font text-gray-500 mt-1">
                Monitor your submitted recruitment requests.
              </p>
            </div>

            <button
              onClick={() => setActiveTab("Recruitment Requests")}
              className="text-sm text-[#020932] font-semibold"
            >
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-150 text-left">
              <thead className="bg-gray-50 text-gray-500 text-sm">
                <tr>
                  <th className="p-4">Position</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {requests.slice(0, 4).map((request) => (
                  <tr key={request.id} className="border-t text-sm">
                    <td className="p-4 font-semibold font-sub-heading-font text-[#102a56]">
                      {request.title}
                    </td>
                    <td className="p-4 font-sub-heading-font text-gray-500">
                      {request.date}
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 font-sub-heading-font rounded-full text-xs font-semibold ${statusStyle(request.status)}`}>
                        {request.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-[#020932] rounded-xl p-6 text-white">
          <FilePlus2 size={32} className="text-[#feb908]" />

          <h3 className="text-lg font-bold font-sub-heading-font mt-5">
            Need to hire?
          </h3>

          <p className="text-sm text-blue-100 mt-2 leading-6">
            Submit a recruitment request and let Talent45 help you find qualified candidates.
          </p>

          <button
            onClick={() => setActiveTab("Recruitment Requests")}
            className="mt-6 bg-[#feb908] hover:bg-[#fea008] text-[#102a56] px-5 py-3 rounded-lg text-sm font-semibold"
          >
            Submit Request
          </button>
        </div>
      </div>
    </>
  );

  const renderCompanyProfile = () => (
    <div className="bg-white rounded-xl border border-gray-100 p-5 sm:p-7">
      <div className="flex justify-between items-center mb-7">
        <div>
          <h3 className="text-lg font-bold font-sub-heading-font text-[#102a56]">
            Company Information
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Manage your organisation's details.
          </p>
        </div>

        <button
          onClick={() => setIsEditingCompany(!isEditingCompany)}
          className="flex items-center gap-2 bg-[#feb908] text-[#102a56] px-4 py-2 rounded-lg text-sm font-semibold"
        >
          <Pencil size={15} />
          {isEditingCompany ? "Save Profile" : "Edit Profile"}
        </button>
      </div>

      <div className="flex items-center gap-4 bg-gray-50 rounded-xl p-5 mb-7">
        <div className="w-16 h-16 rounded-xl bg-[#102a56] text-white flex items-center justify-center text-2xl font-sub-heading-font font-bold">
          {company.name.charAt(0)}
        </div>
        <div>
          <h3 className="font-bold font-sub-heading-font text-[#102a56] text-lg">
            {company.name}
          </h3>
          <p className="text-sm text-gray-500">
            {company.industry}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[
          ["Company Name", "name"],
          ["Industry", "industry"],
          ["Location", "location"],
          ["Website", "website"],
          ["Contact Email", "email"],
          ["Phone Number", "phone"],
        ].map(([label, key]) => (
          <div key={key}>
            <label className="block text-sm font-semibold text-gray-600 font-sub-heading-font mb-2">
              {label}
            </label>

            {isEditingCompany ? (
              <input
                value={company[key]}
                onChange={(e) =>
                  setCompany({
                    ...company,
                    [key]: e.target.value,
                  })
                }
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#feb908]"
              />
            ) : (
              <p className="bg-gray-50 rounded-lg px-4 py-3 text-sm text-gray-700 wrap-break-word">
                {company[key]}
              </p>
            )}
          </div>
        ))}

        <div className="md:col-span-2">
          <label className="block text-sm font-semibold font-sub-heading-font text-gray-600 mb-2">
            Company Description
          </label>

          {isEditingCompany ? (
            <textarea
              rows="4"
              value={company.description}
              onChange={(e) =>
                setCompany({
                  ...company,
                  description: e.target.value,
                })
              }
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#feb908]"
            />
          ) : (
            <p className="bg-gray-50 rounded-lg px-4 py-3 text-sm text-gray-700 leading-7">
              {company.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );

  const renderRecruitmentRequests = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-100 p-5 sm:p-7">
        <h3 className="font-bold text-lg font-sub-heading-font text-[#102a56]">
          Submit a Recruitment Request
        </h3>

        <p className="text-sm text-gray-500 mt-1 mb-6">
          Provide the details of the position you want Talent45 to recruit for.
        </p>

        <form onSubmit={handleRequestSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-sub-heading-font font-semibold mb-2 text-gray-600">
                Job Title *
              </label>
              <input
                required
                value={requestForm.title}
                onChange={(e) =>
                  setRequestForm({
                    ...requestForm,
                    title: e.target.value,
                  })
                }
                placeholder="e.g. Frontend Developer"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#feb908]"
              />
            </div>

            <div>
              <label className="block text-sm font-sub-heading-font font-semibold mb-2 text-gray-600">
                Department *
              </label>
              <input
                required
                value={requestForm.department}
                onChange={(e) =>
                  setRequestForm({
                    ...requestForm,
                    department: e.target.value,
                  })
                }
                placeholder="e.g. Engineering"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#feb908]"
              />
            </div>

            <div>
              <label className="block text-sm font-sub-heading-font font-semibold mb-2 text-gray-600">
                Job Location *
              </label>
              <input
                required
                value={requestForm.location}
                onChange={(e) =>
                  setRequestForm({
                    ...requestForm,
                    location: e.target.value,
                  })
                }
                placeholder="e.g. Lagos, Nigeria"
                className="w-full border border-gray-200 font-sub-heading-font rounded-lg px-4 py-3 outline-none focus:border-[#feb908]"
              />
            </div>

            <div>
              <label className="block text-sm font-sub-heading-font font-semibold mb-2 text-gray-600">
                Employment Type
              </label>
              <select
                value={requestForm.employmentType}
                onChange={(e) =>
                  setRequestForm({
                    ...requestForm,
                    employmentType: e.target.value,
                  })
                }
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#feb908]"
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Remote</option>
                <option>Internship</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-sub-heading-font font-semibold mb-2 text-gray-600">
                Salary Range
              </label>
              <input
                value={requestForm.salary}
                onChange={(e) =>
                  setRequestForm({
                    ...requestForm,
                    salary: e.target.value,
                  })
                }
                placeholder="e.g. ₦300,000 - ₦450,000"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#feb908]"
              />
            </div>

            <div>
              <label className="block text-sm font-sub-heading-font font-semibold mb-2 text-gray-600">
                Number of Vacancies
              </label>
              <input
                type="number"
                min="1"
                value={requestForm.vacancies}
                onChange={(e) =>
                  setRequestForm({
                    ...requestForm,
                    vacancies: e.target.value,
                  })
                }
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#feb908]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-sub-heading-font font-semibold mb-2 text-gray-600">
              Job Description *
            </label>
            <textarea
              required
              rows="5"
              value={requestForm.description}
              onChange={(e) =>
                setRequestForm({
                  ...requestForm,
                  description: e.target.value,
                })
              }
              placeholder="Describe the role and responsibilities..."
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#feb908]"
            />
          </div>

          <div>
            <label className="block text-sm font-sub-heading-font font-semibold mb-2 text-gray-600">
              Requirements *
            </label>
            <textarea
              required
              rows="4"
              value={requestForm.requirements}
              onChange={(e) =>
                setRequestForm({
                  ...requestForm,
                  requirements: e.target.value,
                })
              }
              placeholder="List the qualifications and skills required..."
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#feb908]"
            />
          </div>

          <div>
            <label className="block text-sm font-sub-heading-font font-semibold mb-2 text-gray-600">
              Upload Job Description (PDF or DOC/DOCX)
            </label>

            <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl font-sub-heading-font p-7 cursor-pointer hover:border-[#feb908] transition-colors">
              <Upload size={27} className="text-[#102a56] mb-2" />
              <span className="text-sm font-semibold text-[#102a56]">
                {jobFile ? jobFile.name : "Click to upload a document"}
              </span>
              <span className="text-xs text-gray-400 mt-1">
                PDF, DOC or DOCX
              </span>

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={(e) =>
                  setJobFile(e.target.files?.[0] || null)
                }
              />
            </label>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex gap-3">
              <AlertCircle className="text-yellow-700 shrink-0" size={20} />
              <p className="text-sm text-yellow-800 font-sub-heading-font leading-6">
                Submitting this request does not publish your vacancy.
                Talent45 will review the recruitment details and approve
                the vacancy before it can appear publicly.
              </p>
            </div>
          </div>

          <button
            type="submit"
            className="bg-[#102a56] hover:bg-[#183c70] text-white px-7 py-3 rounded-lg font-semibold text-sm"
          >
            Submit for Talent45 Review
          </button>
        </form>
      </div>
    </div>
  );

  const renderPackages = () => {
    const packages = [
      {
        name: "Basic",
        price: "Contact Us",
        description: "For organisations with simple recruitment needs.",
        features: [
          "Recruitment consultation",
          "Vacancy review",
          "Candidate sourcing",
          "Recruitment progress updates",
        ],
      },
      {
        name: "Standard",
        price: "Contact Us",
        description: "For businesses seeking a more comprehensive service.",
        features: [
          "Everything in Basic",
          "Candidate screening",
          "Shortlisted candidate profiles",
          "Consultant support",
        ],
      },
      {
        name: "Premium",
        price: "Contact Us",
        description: "For organisations with advanced recruitment needs.",
        features: [
          "Everything in Standard",
          "Dedicated recruitment consultant",
          "Advanced candidate assessment",
          "Priority recruitment support",
        ],
      },
    ];

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {packages.map((item) => (
          <div
            key={item.name}
            className={`bg-white rounded-xl border p-6 ${
              selectedPackage === item.name
                ? "border-[#feb908] ring-2 ring-yellow-100"
                : "border-gray-100"
            }`}
          >
            {selectedPackage === item.name && (
              <span className="text-xs font-bold text-yellow-700 bg-yellow-100 px-3 py-1 rounded-full">
                Selected Package
              </span>
            )}

            <h3 className="text-xl font-bold text-[#102a56] mt-3">
              {item.name}
            </h3>

            <p className="text-gray-500 text-sm mt-2 leading-6">
              {item.description}
            </p>

            <h4 className="text-lg font-bold text-[#102a56] mt-5">
              {item.price}
            </h4>

            <div className="border-t my-5" />

            <div className="space-y-4">
              {item.features.map((feature) => (
                <div key={feature} className="flex gap-2 text-sm text-gray-600">
                  <CheckCircle size={17} className="text-green-600 shrink-0" />
                  {feature}
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedPackage(item.name)}
              className={`w-full mt-7 py-3 rounded-lg text-sm font-semibold ${
                selectedPackage === item.name
                  ? "bg-[#102a56] text-white"
                  : "bg-[#feb908] text-[#102a56]"
              }`}
            >
              {selectedPackage === item.name ? "Selected" : "Select Package"}
            </button>
          </div>
        ))}
      </div>
    );
  };

  const renderAssignments = () => (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="p-5 border-b">
        <h3 className="font-bold font-sub-heading-font text-[#102a56]">
          Recruitment Assignments
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Follow the progress of your recruitment requests.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-162.5 text-left">
          <thead className="bg-gray-50 text-gray-500 text-sm">
            <tr>
              <th className="p-4">Position</th>
              <th className="p-4">Package</th>
              <th className="p-4">Submitted</th>
              <th className="p-4">Progress</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((request) => (
              <tr key={request.id} className="border-t text-sm">
                <td className="p-4 font-sub-heading-font font-semibold text-[#102a56]">
                  {request.title}
                </td>
                <td className="p-4 font-sub-heading-font text-gray-600">
                  {request.package}
                </td>
                <td className="p-4 font-sub-heading-font text-gray-500">
                  {request.date}
                </td>
                <td className="p-4">
                  <span className={`px-3 py-1 font-sub-heading-font rounded-full text-xs font-semibold ${statusStyle(request.status)}`}>
                    {request.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderCandidates = () => (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="p-5 border-b">
        <h3 className="font-bold font-sub-heading-font text-[#102a56]">
          Shortlisted Candidates
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Review candidate submissions from your Talent45 consultant.
        </p>
      </div>

      <div className="divide-y">
        {candidates.map((candidate) => (
          <div
            key={candidate.id}
            className="p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between"
          >
            <div className="flex gap-3 items-center">
              <div className="w-12 h-12 rounded-full bg-[#102a56] text-white flex items-center justify-center font-bold">
                {candidate.name.charAt(0)}
              </div>

              <div>
                <h4 className="font-bold font-sub-heading-font text-[#102a56]">
                  {candidate.name}
                </h4>
                <p className="text-sm text-gray-500">
                  {candidate.role}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {candidate.experience} · {candidate.location}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 items-center">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle(candidate.status)}`}>
                {candidate.status}
              </span>

              <button
                onClick={() =>
                  updateCandidateStatus(candidate.id, "Shortlisted")
                }
                className="border border-green-200 text-green-700 hover:bg-green-50 px-3 py-2 rounded-lg text-xs font-semibold"
              >
                Shortlist
              </button>

              <button
                onClick={() =>
                  updateCandidateStatus(candidate.id, "Rejected")
                }
                className="border border-red-200 text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg text-xs font-semibold"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMessages = () => (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="p-5 border-b">
        <h3 className="font-bold font-sub-heading-font text-[#102a56]">
          Consultant Communication
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Communicate with your assigned Talent45 consultant.
        </p>
      </div>

      <div className="p-5 space-y-5 min-h-75">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === "You" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[85%] rounded-xl p-4 ${
              message.sender === "You"
                ? "bg-[#102a56] text-white"
                : "bg-gray-100 text-gray-700"
            }`}>
              <p className="text-xs font-sub-heading-font font-semibold mb-2">
                {message.sender}
              </p>
              <p className="text-sm leading-6">
                {message.message}
              </p>
              <p className="text-xs mt-2 opacity-70">
                {message.date}
              </p>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} className="border-t p-4 flex gap-3">
        <input
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          placeholder="Write a message to your consultant..."
          className="flex-1 min-w-0 border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#feb908]"
        />

        <button
          type="submit"
          className="bg-[#102a56] text-white px-4 rounded-lg"
          aria-label="Send message"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "Company Profile":
        return renderCompanyProfile();

      case "Recruitment Requests":
        return renderRecruitmentRequests();

      case "Packages":
        return renderPackages();

      case "Assignments":
        return renderAssignments();

      case "Candidates":
        return renderCandidates();

      case "Messages":
        return renderMessages();

      default:
        return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] flex font-regular-font">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-[#020932] text-white flex flex-col transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-20 px-6 flex items-center justify-between border-b border-white/10">
          <div>
            <h2 className="text-2xl font-bold font-sub-heading-font">
              Talent<span className="text-[#feb908]">45</span>
            </h2>
            <p className="text-xs text-blue-200">Employer Portal</p>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        <div className="px-5 py-6">
          <div className="bg-white/10 rounded-xl p-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#feb908] text-[#102a56] flex items-center justify-center font-sub-heading-font font-bold">
                {company.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold font-regular-font truncate">
                  {company.name}
                </p>
                <p className="text-xs font-regular-font text-blue-200">
                  Employer Account
                </p>
              </div>
            </div>
          </div>
        </div>

        <nav className="px-4 space-y-2 flex-1 overflow-y-auto">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => {
                  setActiveTab(item.name);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 font-normal rounded-lg text-sm font-sub-heading-font transition-all ${
                  activeTab === item.name
                    ? "bg-[#feb908] text-[#102a56]"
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
          <button className="flex items-center gap-3 text-sm text-blue-100 hover:text-[#feb908] px-4 py-3">
            <Settings size={19} />
            Settings
          </button>

          <button className="flex items-center gap-3 text-sm text-blue-100 hover:text-red-300 px-4 py-3">
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 min-w-0">

        {/* Top Header */}
        <header className="bg-white h-20 border-b border-gray-100 px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-[#102a56]"
            >
              <Menu size={24} />
            </button>

            <div>
              <h1 className="text-lg sm:text-xl font-sub-heading-font font-bold text-[#102a56]">
                {pageTitle}
              </h1>
              <p className="text-xs text-gray-500 hidden sm:block">
                Manage your recruitment activities.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative text-gray-500">
              <Bell size={21} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#feb908] rounded-full" />
            </button>

            <div className="w-10 h-10 rounded-full bg-[#102a56] text-white flex items-center justify-center font-bold">
              {company.name.charAt(0)}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto">

          {activeTab === "Overview" && (
            <div className="mb-7">
              <h2 className="text-xl font-sub-heading-font font-bold text-[#102a56]">
                Welcome back, Employer!
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Here's an overview of your recruitment activities.
              </p>
            </div>
          )}

          {renderContent()}

        </div>
      </main>
    </div>
  );
}

export default EmployerPortal;
