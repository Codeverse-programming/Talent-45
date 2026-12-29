
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Users,
  Building2,
  ClipboardList,
  GraduationCap,
  HeartHandshake,
  CreditCard,
  Bell,
  BarChart3,
  ShieldCheck,
  Search,
  Plus,
  Menu,
  Settings,
  LogOut,
  X,
  CheckCircle,
  //   Clock,
  //   Eye,
  Pencil,
  Trash2,
  Download,
  Send,
  LockKeyhole,
  FileText,
  TrendingUp,
  //   MapPin,
} from "lucide-react";

const menuItems = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Job Management", icon: BriefcaseBusiness },
  { name: "Applicant Management", icon: Users },
  { name: "Employer Management", icon: Building2 },
  { name: "Recruitment Management", icon: ClipboardList },
  { name: "Internship Management", icon: GraduationCap },
  { name: "Career Services", icon: HeartHandshake },
  { name: "Payments", icon: CreditCard },
  { name: "Communications", icon: Bell },
  { name: "Reports", icon: BarChart3 },
  { name: "User Management", icon: ShieldCheck },
];

const initialJobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechPlus Ltd",
    location: "Lagos",
    type: "Full-time",
    status: "Published",
    applications: 24,
  },
  {
    id: 2,
    title: "UI/UX Designer",
    company: "Creative Studio",
    location: "Abuja",
    type: "Remote",
    status: "Pending Review",
    applications: 0,
  },
  {
    id: 3,
    title: "Cloud Engineer",
    company: "Innovate Africa",
    location: "Lagos",
    type: "Full-time",
    status: "Closed",
    applications: 18,
  },
];

const initialApplicants = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    position: "Frontend Developer",
    date: "Dec 20, 2026",
    status: "Under Review",
  },
  {
    id: 2,
    name: "Sarah Williams",
    email: "sarah@example.com",
    position: "UI/UX Designer",
    date: "Dec 21, 2026",
    status: "Shortlisted",
  },
  {
    id: 3,
    name: "Michael James",
    email: "michael@example.com",
    position: "Cloud Engineer",
    date: "Dec 22, 2026",
    status: "Submitted",
  },
];

const initialEmployers = [
  {
    id: 1,
    company: "TechPlus Ltd",
    email: "hr@techplus.com",
    industry: "Technology",
    status: "Verified",
  },
  {
    id: 2,
    company: "Creative Studio",
    email: "careers@creative.com",
    industry: "Design",
    status: "Pending Review",
  },
  {
    id: 3,
    company: "Innovate Africa",
    email: "info@innovate.com",
    industry: "Technology",
    status: "Verified",
  },
];

const initialRequests = [
  {
    id: 1,
    company: "TechPlus Ltd",
    role: "Frontend Developer",
    package: "Premium",
    date: "Dec 18, 2026",
    status: "In Progress",
    consultant: "Admin Team",
  },
  {
    id: 2,
    company: "Creative Studio",
    role: "UI/UX Designer",
    package: "Standard",
    date: "Dec 21, 2026",
    status: "Pending Review",
    consultant: "Not Assigned",
  },
];

const initialInterns = [
  {
    id: 1,
    name: "David Samuel",
    company: "TechPlus Ltd",
    programme: "Software Development",
    status: "Active",
  },
  {
    id: 2,
    name: "Grace Peter",
    company: "Innovate Africa",
    programme: "Cloud Computing",
    status: "Pending Placement",
  },
];

const initialServices = [
  {
    id: 1,
    name: "Mary Johnson",
    service: "CV Revamp",
    date: "Dec 19, 2026",
    status: "Pending",
  },
  {
    id: 2,
    name: "Daniel Brown",
    service: "Interview Preparation",
    date: "Dec 22, 2026",
    status: "In Progress",
  },
];

const initialPayments = [
  {
    id: "INV-001",
    client: "TechPlus Ltd",
    service: "Premium Recruitment",
    amount: "₦250,000",
    date: "Dec 18, 2026",
    status: "Paid",
  },
  {
    id: "INV-002",
    client: "Creative Studio",
    service: "Standard Recruitment",
    amount: "₦150,000",
    date: "Dec 21, 2026",
    status: "Pending",
  },
];

const initialUsers = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@talent45.com",
    role: "Super Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Recruitment Officer",
    email: "recruitment@talent45.com",
    role: "Recruitment Admin",
    status: "Active",
  },
  {
    id: 3,
    name: "Support Officer",
    email: "support@talent45.com",
    role: "Support Admin",
    status: "Active",
  },
];

const initialMessages = [
  {
    id: 1,
    recipient: "John Doe",
    subject: "Application Update",
    message: "Your application is currently under review.",
    date: "Dec 22, 2026",
    status: "Sent",
  },
];

const statusStyles = {
  Published: "bg-green-100 text-green-700",
  Verified: "bg-green-100 text-green-700",
  Active: "bg-green-100 text-green-700",
  Paid: "bg-green-100 text-green-700",
  Shortlisted: "bg-blue-100 text-blue-700",
  "In Progress": "bg-blue-100 text-blue-700",
  "Under Review": "bg-blue-100 text-blue-700",
  "Pending Review": "bg-yellow-100 text-yellow-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Submitted: "bg-gray-100 text-gray-700",
  Closed: "bg-red-100 text-red-700",
  Rejected: "bg-red-100 text-red-700",
  "Not Assigned": "bg-gray-100 text-gray-600",
  Sent: "bg-green-100 text-green-700",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-regular-font font-semibold ${statusStyles[status] || "bg-gray-100 text-gray-700"
        }`}
    >
      {status}
    </span>
  );
}

function StatCard({ title, value, icon: Icon, note }) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-sub-heading-font text-gray-500">{title}</p>
          <h3 className="mt-2 text-2xl font-regular-font font-bold text-[#020932]">
            {value}
          </h3>
        </div>
        <div className="rounded-xl bg-yellow-50 p-3 text-[#d99a00]">
          <Icon size={23} />
        </div>
      </div>
      <p className="mt-3 text-xs font-regular-font text-gray-500">{note}</p>
    </div>
  );
}

function EmptyState({ message }) {
  return (
    <div className="py-12 text-center text-gray-500">
      <FileText className="mx-auto mb-3 text-gray-300" size={35} />
      <p>{message}</p>
    </div>
  );
}

function AdminDashboard() {

  // const [activeTab, setActiveTab] = useState("Overview");
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("talent45_activeTab") || "Overview";
  });
  useEffect(() => {
    localStorage.setItem("talent45_activeTab", activeTab);
  }, [activeTab]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [jobs, setJobs] = useState(initialJobs);
  const [applicants, setApplicants] = useState(initialApplicants);
  const [employers, setEmployers] = useState(initialEmployers);
  const [requests, setRequests] = useState(initialRequests);
  const [interns, setInterns] = useState(initialInterns);
  const [services, setServices] = useState(initialServices);
  const [payments, setPayments] = useState(initialPayments);
  const [users, setUsers] = useState(initialUsers);
  const [messages, setMessages] = useState(initialMessages);

  const [showJobForm, setShowJobForm] = useState(false);
  const [jobForm, setJobForm] = useState({
    title: "",
    company: "",
    location: "",
    type: "Full-time",
  });

  const [messageForm, setMessageForm] = useState({
    recipient: "",
    subject: "",
    message: "",
  });

  const [notice, setNotice] = useState("");

  const notify = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3000);
  };

  const updateStatus = (setter, id, status) => {
    setter((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const handleCreateJob = (e) => {
    e.preventDefault();

    const newJob = {
      id: Date.now(),
      ...jobForm,
      status: "Pending Review",
      applications: 0,
    };

    setJobs((previous) => [newJob, ...previous]);
    setJobForm({
      title: "",
      company: "",
      location: "",
      type: "Full-time",
    });
    setShowJobForm(false);
    notify("Vacancy created and submitted for review.");
  };

  const handleSendMessage = (e) => {
    e.preventDefault();

    const newMessage = {
      id: Date.now(),
      ...messageForm,
      date: new Date().toLocaleDateString(),
      status: "Sent",
    };

    setMessages((previous) => [newMessage, ...previous]);
    setMessageForm({ recipient: "", subject: "", message: "" });
    notify("Notification recorded as sent.");
  };

  const filtered = (items, fields) =>
    items.filter((item) =>
      fields.some((field) =>
        String(item[field] || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      )
    );

  const heading = {
    Overview: "Administrative Overview",
    "Job Management": "Job Management",
    "Applicant Management": "Applicant Management",
    "Employer Management": "Employer Management",
    "Recruitment Management": "Recruitment Management",
    "Internship Management": "Internship Management",
    "Career Services": "Career Services",
    Payments: "Payments & Invoices",
    Communications: "Communications",
    Reports: "Reports & Analytics",
    "User Management": "User Management",
  };

  const renderTable = (columns, rows, emptyMessage) => {
    if (!rows.length) return <EmptyState message={emptyMessage} />;

    return (
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-175 text-left">
          <thead className="bg-gray-50 text-sm uppercase text-gray-500">
            <tr>
              {columns.map((column) => (
                <th key={column.label} className="px-5 py-4 font-regular-font text-black font-semibold">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-xs">
            {rows.map((row, index) => (
              <tr key={row.id ?? row.email ?? row.name ?? index}>
                {columns.map((column) => (
                  <td key={column.label} className="px-5 font-regular-font py-4 text-gray-600">
                    {column.render
                      ? column.render(row)
                      : row[column.key] ?? "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderOverview = () => (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Vacancies"
          value={jobs.length}
          icon={BriefcaseBusiness}
          note="All vacancy records"
        />
        <StatCard
          title="Total Applicants"
          value={applicants.length}
          icon={Users}
          note="Applications in the system"
        />
        <StatCard
          title="Registered Employers"
          value={employers.length}
          icon={Building2}
          note="Organisations registered"
        />
        <StatCard
          title="Recruitment Requests"
          value={requests.length}
          icon={ClipboardList}
          note="Client assignments"
        />
      </div>

      <div className="mt-7 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white xl:col-span-2">
          <div className="flex items-center justify-between border-b p-5">
            <h3 className="font-bold text-[#020932] font-sub-heading-font">Recent Applications</h3>
            <button
              onClick={() => setActiveTab("Applicant Management")}
              className="text-sm font-semibold font-regular-font text-[#b98200] hover:underline"
            >
              View all
            </button>
          </div>
          {renderTable(
            [
              { label: "Applicant", key: "name" },
              { label: "Position", key: "position" },
              { label: "Date", key: "date" },
              {
                label: "Status",
                render: (row) => <StatusBadge status={row.status} />,
              },
            ],
            applicants.slice(0, 4),
            "No applications available."
          )}
        </div>

        <div className="rounded-xl bg-[#020932] p-6 text-white">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-white/10 p-3 text-[#feb908]">
              <ShieldCheck size={25} />
            </div>
            <div>
              <h3 className="font-bold font-sub-heading-font">Administrator Control</h3>
              <p className="text-xs text-gray-300 font-regular-font">Platform management</p>
            </div>
          </div>
          <p className="mt-6 text-sm leading-6 font-regular-font text-gray-300">
            Review employer recruitment requests before approving and
            publishing vacancies on the Talent45 job board.
          </p>
          <button
            onClick={() => setActiveTab("Recruitment Management")}
            className="mt-6 w-full rounded-lg font-regular-font bg-[#feb908] px-4 py-3 text-sm font-bold text-[#020932] hover:bg-[#fea008]"
          >
            Review Recruitment Requests
          </button>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-gray-100 bg-white p-5">
          <h3 className="mb-4 font-sub-heading-font font-bold text-[#020932]">
            Pending Actions
          </h3>
          {[
            {
              label: "Vacancies awaiting review",
              count: jobs.filter((j) => j.status === "Pending Review").length,
              tab: "Job Management",
            },
            {
              label: "Employers awaiting verification",
              count: employers.filter((e) => e.status === "Pending Review").length,
              tab: "Employer Management",
            },
            {
              label: "Recruitment requests awaiting review",
              count: requests.filter((r) => r.status === "Pending Review").length,
              tab: "Recruitment Management",
            },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveTab(item.tab)}
              className="flex w-full items-center justify-between border-b py-3 text-left text-sm last:border-0"
            >
              <span className="text-gray-600 font-regular-font">{item.label}</span>
              <span className="rounded-full font-sub-heading-font bg-yellow-100 px-3 py-1 font-bold text-yellow-800">
                {item.count}
              </span>
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5">
          <h3 className="mb-4 font-bold font-sub-heading-font text-[#020932]">
            Quick Navigation
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["Manage Jobs", "Job Management", BriefcaseBusiness],
              ["Applicants", "Applicant Management", Users],
              ["Employers", "Employer Management", Building2],
              ["Payments", "Payments", CreditCard],
            ].map(([label, tab, Icon]) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="flex items-center gap-2 font-regular-font rounded-lg border border-gray-100 p-3 text-left text-sm font-semibold text-[#020932] hover:border-[#feb908] hover:bg-yellow-50"
              >
                <Icon size={18} className="text-yellow-600" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  const renderJobs = () => (
    <div className="rounded-xl border border-gray-100 bg-white">
      <div className="flex flex-col justify-between gap-4 border-b p-5 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-bold text-[#020932] font-sub-heading-font">All Vacancies</h3>
          <p className="mt-1 text-xs font-regular-font text-gray-500">
            Review and manage job listings.
          </p>
        </div>
        <button
          onClick={() => setShowJobForm(!showJobForm)}
          className="flex items-center font-regular-font justify-center gap-2 rounded-lg bg-[#feb908] px-4 py-2.5 text-sm font-bold text-[#020932] hover:bg-[#fea008]"
        >
          <Plus size={17} /> Create Vacancy
        </button>
      </div>

      {showJobForm && (
        <form onSubmit={handleCreateJob} className="grid gap-4 border-b bg-gray-50 p-5 md:grid-cols-2">
          <input
            required
            placeholder="Job title"
            value={jobForm.title}
            onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
            className="rounded-lg border placeholder:font-regular-font font-sub-heading-font bg-white px-4 py-3 text-sm outline-none focus:border-yellow-500"
          />
          <input
            required
            placeholder="Company name"
            value={jobForm.company}
            onChange={(e) => setJobForm({ ...jobForm, company: e.target.value })}
            className="rounded-lg border bg-white placeholder:font-regular-font font-sub-heading-font px-4 py-3 text-sm outline-none focus:border-yellow-500"
          />
          <input
            required
            placeholder="Location"
            value={jobForm.location}
            onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
            className="rounded-lg border bg-white  placeholder:font-regular-font font-sub-heading-font px-4 py-3 text-sm outline-none focus:border-yellow-500"
          />
          <select
            value={jobForm.type}
            onChange={(e) => setJobForm({ ...jobForm, type: e.target.value })}
            className="rounded-lg border bg-white placeholder:font-regular-font font-sub-heading-font px-4 py-3 text-sm"
          >
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
            <option>Remote</option>
            <option>Internship</option>
          </select>
          <div className="flex gap-3 md:col-span-2">
            <button className="rounded-lg font-regular-font bg-[#020932] px-5 py-2.5 text-sm font-semibold text-white">
              Save Vacancy
            </button>
            <button
              type="button"
              onClick={() => setShowJobForm(false)}
              className="rounded-lg font-regular-font border px-5 py-2.5 text-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {renderTable(
        [
          { label: "Job Title", key: "title" },
          { label: "Company", key: "company" },
          { label: "Location", key: "location" },
          { label: "Type", key: "type" },
          {
            label: "Applications",
            key: "applications",
          },
          {
            label: "Status",
            render: (row) => <StatusBadge status={row.status} />,
          },
          {
            label: "Actions",
            render: (row) => (
              <div className="flex gap-2">
                {row.status === "Pending Review" && (
                  <button
                    title="Approve and publish"
                    onClick={() =>
                      updateStatus(setJobs, row.id, "Published")
                    }
                    className="rounded bg-green-50 p-2 text-green-700"
                  >
                    <CheckCircle size={16} />
                  </button>
                )}
                {row.status === "Published" && (
                  <button
                    title="Close vacancy"
                    onClick={() => updateStatus(setJobs, row.id, "Closed")}
                    className="rounded bg-red-50 p-2 text-red-600"
                  >
                    <LockKeyhole size={16} />
                  </button>
                )}
                <button
                  title="Delete vacancy"
                  onClick={() =>
                    setJobs((previous) =>
                      previous.filter((job) => job.id !== row.id)
                    )
                  }
                  className="rounded bg-gray-100 p-2 text-gray-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ),
          },
        ],
        filtered(jobs, ["title", "company", "location", "status"]),
        "No vacancies found."
      )}
      <p className="border-t font-regular-font p-4 text-xs text-gray-500">
        Pending vacancies are not published until an administrator approves them.
      </p>
    </div>
  );

  const renderApplicants = () => (
    <div className="rounded-xl border border-gray-100 bg-white">
      <div className="border-b p-5">
        <h3 className="font-bold text-[#020932] font-sub-heading-font">Applicant Applications</h3>
        <p className="mt-1 text-xs text-gray-500 font-regular-font">
          Screen candidates and update application progress.
        </p>
      </div>
      {renderTable(
        [
          { label: "Applicant", key: "name" },
          { label: "Email", key: "email" },
          { label: "Position", key: "position" },
          { label: "Date Applied", key: "date" },
          {
            label: "Status",
            render: (row) => <StatusBadge status={row.status} />,
          },
          {
            label: "Update Status",
            render: (row) => (
              <select
                value={row.status}
                onChange={(e) =>
                  updateStatus(setApplicants, row.id, e.target.value)
                }
                className="rounded-lg border px-2 py-2 text-xs"
              >
                <option>Submitted</option>
                <option>Under Review</option>
                <option>Shortlisted</option>
                <option>Interview</option>
                <option>Successful</option>
                <option>Unsuccessful</option>
              </select>
            ),
          },
        ],
        filtered(applicants, ["name", "email", "position", "status"]),
        "No applicants found."
      )}
    </div>
  );

  const renderEmployers = () => (
    <div className="rounded-xl border border-gray-100 bg-white">
      <div className="border-b p-5">
        <h3 className="font-bold text-[#020932] font-sub-heading-font">Registered Organisations</h3>
        <p className="mt-1 text-xs text-gray-500 font-regular-font">
          Verify and manage employer accounts.
        </p>
      </div>
      {renderTable(
        [
          { label: "Organisation", key: "company" },
          { label: "Email", key: "email" },
          { label: "Industry", key: "industry" },
          {
            label: "Status",
            render: (row) => <StatusBadge status={row.status} />,
          },
          {
            label: "Actions",
            render: (row) => (
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    updateStatus(
                      setEmployers,
                      row.id,
                      row.status === "Verified" ? "Pending Review" : "Verified"
                    )
                  }
                  className="rounded bg-green-50 px-3 py-2 text-xs font-semibold text-green-700"
                >
                  {row.status === "Verified" ? "Unverify" : "Verify"}
                </button>
                <button
                  onClick={() =>
                    setEmployers((previous) =>
                      previous.filter((item) => item.id !== row.id)
                    )
                  }
                  className="rounded bg-red-50 p-2 text-red-600"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ),
          },
        ],
        filtered(employers, ["company", "email", "industry", "status"]),
        "No employers found."
      )}
    </div>
  );

  const renderRecruitment = () => (
    <div className="rounded-xl border border-gray-100 bg-white">
      <div className="border-b p-5">
        <h3 className="font-bold text-[#020932] font-sub-heading-font">Client Recruitment Assignments</h3>
        <p className="mt-1 text-xs font-regular-font text-gray-500">
          Review recruitment requests and monitor consultant assignments.
        </p>
      </div>
      {renderTable(
        [
          { label: "Organisation", key: "company" },
          { label: "Position", key: "role" },
          { label: "Package", key: "package" },
          { label: "Request Date", key: "date" },
          { label: "Consultant", key: "consultant" },
          {
            label: "Status",
            render: (row) => <StatusBadge status={row.status} />,
          },
          {
            label: "Actions",
            render: (row) => (
              <div className="flex flex-wrap gap-2">
                {row.status === "Pending Review" && (
                  <button
                    onClick={() =>
                      updateStatus(setRequests, row.id, "In Progress")
                    }
                    className="rounded bg-green-50 px-3 py-2 text-xs font-semibold text-green-700"
                  >
                    Approve
                  </button>
                )}
                <button
                  onClick={() =>
                    setRequests((previous) =>
                      previous.map((item) =>
                        item.id === row.id
                          ? { ...item, consultant: "Assigned Consultant" }
                          : item
                      )
                    )
                  }
                  className="rounded bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700"
                >
                  Assign
                </button>
              </div>
            ),
          },
        ],
        filtered(requests, ["company", "role", "package", "status"]),
        "No recruitment requests found."
      )}
    </div>
  );

  const renderInternships = () => (
    <div className="rounded-xl border border-gray-100 bg-white">
      <div className="border-b p-5">
        <h3 className="font-bold text-[#020932] font-sub-heading-font">Internship Records</h3>
        <p className="mt-1 text-xs font-regular-font text-gray-500">
          Monitor interns, programmes and partner companies.
        </p>
      </div>
      {renderTable(
        [
          { label: "Intern", key: "name" },
          { label: "Partner Company", key: "company" },
          { label: "Programme", key: "programme" },
          {
            label: "Status",
            render: (row) => <StatusBadge status={row.status} />,
          },
          {
            label: "Update",
            render: (row) => (
              <select
                value={row.status}
                onChange={(e) =>
                  updateStatus(setInterns, row.id, e.target.value)
                }
                className="rounded-lg border px-2 py-2 text-xs"
              >
                <option>Active</option>
                <option>Pending Placement</option>
                <option>Completed</option>
                <option>Withdrawn</option>
              </select>
            ),
          },
        ],
        filtered(interns, ["name", "company", "programme", "status"]),
        "No internship records found."
      )}
    </div>
  );

  const renderCareerServices = () => (
    <div className="rounded-xl border border-gray-100 bg-white">
      <div className="border-b p-5">
        <h3 className="font-bold text-[#020932] font-sub-heading-font">Career Service Requests</h3>
        <p className="mt-1 text-xs font-regular-font text-gray-500">
          Manage career development and job readiness services.
        </p>
      </div>
      {renderTable(
        [
          { label: "Applicant", key: "name" },
          { label: "Requested Service", key: "service" },
          { label: "Request Date", key: "date" },
          {
            label: "Status",
            render: (row) => <StatusBadge status={row.status} />,
          },
          {
            label: "Update",
            render: (row) => (
              <select
                value={row.status}
                onChange={(e) =>
                  updateStatus(setServices, row.id, e.target.value)
                }
                className="rounded-lg border px-2 py-2 text-xs"
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
                <option>Cancelled</option>
              </select>
            ),
          },
        ],
        filtered(services, ["name", "service", "status"]),
        "No career service requests found."
      )}
    </div>
  );

  const renderPayments = () => (
    <div className="rounded-xl border border-gray-100 bg-white">
      <div className="border-b p-5">
        <h3 className="font-bold font-sub-heading-font text-[#020932]">Invoices & Transactions</h3>
        <p className="mt-1 font-regular-font text-xs text-gray-500">
          Monitor client invoices and service payments.
        </p>
      </div>
      {renderTable(
        [
          { label: "Invoice", key: "id" },
          { label: "Client", key: "client" },
          { label: "Service", key: "service" },
          { label: "Amount", key: "amount" },
          { label: "Date", key: "date" },
          {
            label: "Status",
            render: (row) => <StatusBadge status={row.status} />,
          },
          {
            label: "Update",
            render: (row) => (
              <select
                value={row.status}
                onChange={(e) =>
                  setPayments((previous) =>
                    previous.map((item) =>
                      item.id === row.id
                        ? { ...item, status: e.target.value }
                        : item
                    )
                  )
                }
                className="rounded-lg border px-2 py-2 text-xs"
              >
                <option>Pending</option>
                <option>Paid</option>
                <option>Overdue</option>
                <option>Cancelled</option>
              </select>
            ),
          },
        ],
        filtered(payments, ["id", "client", "service", "status"]),
        "No payment records found."
      )}
    </div>
  );

  const renderCommunications = () => (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <div className="rounded-xl border border-gray-100 bg-white p-5">
        <h3 className="mb-5 font-bold text-[#020932] font-sub-heading-font">Send Notification</h3>
        <form onSubmit={handleSendMessage} className="space-y-4">
          <div>
            <label className="mb-2 block font-regular-font text-sm font-semibold">Recipient</label>
            <input
              required
              value={messageForm.recipient}
              onChange={(e) =>
                setMessageForm({ ...messageForm, recipient: e.target.value })
              }
              placeholder="Applicant name or email"
              className="w-full rounded-lg border px-4 py-3 placeholder:font-regular-font font-sub-heading-font text-sm outline-none focus:border-yellow-500"
            />
          </div>
          <div>
            <label className="mb-2 block font-regular-font text-sm font-semibold">Subject</label>
            <input
              required
              value={messageForm.subject}
              onChange={(e) =>
                setMessageForm({ ...messageForm, subject: e.target.value })
              }
              placeholder="Notification subject"
              className="w-full rounded-lg border placeholder:font-regular-font font-sub-heading-font px-4 py-3 text-sm outline-none focus:border-yellow-500"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-regular-font font-semibold">Message</label>
            <textarea
              required
              rows="5"
              value={messageForm.message}
              onChange={(e) =>
                setMessageForm({ ...messageForm, message: e.target.value })
              }
              placeholder="Write your message..."
              className="w-full rounded-lg border px-4 py-3 placeholder:font-regular-font font-sub-heading-font text-sm outline-none focus:border-yellow-500"
            />
          </div>
          <button className="flex font-regular-font items-center gap-2 rounded-lg bg-[#020932] px-5 py-3 text-sm font-bold text-white hover:bg-blue-900">
            <Send size={16} /> Send Notification
          </button>
        </form>
      </div>

      <div className="rounded-xl border border-gray-100 bg-white p-5">
        <h3 className="mb-5 font-bold font-sub-heading-font text-[#020932]">Message History</h3>
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="rounded-lg border p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold font-sub-heading-font text-[#020932]">
                  {message.subject}
                </p>
                <StatusBadge status={message.status} className="font-regular-font" />
              </div>
              <p className="mt-2 text-sm font-regular-font text-gray-600">
                To: {message.recipient}
              </p>
              <p className="mt-2 text-sm font-regular-font text-gray-500">{message.message}</p>
              <p className="mt-3 text-xs font-regular-font text-gray-400">{message.date}</p>
            </div>
          ))}
          {!messages.length && <EmptyState message="No messages sent yet." />}
        </div>
      </div>
    </div>
  );

  const renderReports = () => (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Vacancies" value={jobs.length} icon={BriefcaseBusiness} note="Total vacancy records" />
        <StatCard title="Applicants" value={applicants.length} icon={Users} note="Recorded applicants" />
        <StatCard title="Employers" value={employers.length} icon={Building2} note="Registered organisations" />
        <StatCard title="Assignments" value={requests.length} icon={TrendingUp} note="Recruitment assignments" />
      </div>

      <div className="mt-7 rounded-xl border border-gray-100 bg-white p-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-[#020932] font-sub-heading-font">Operational Summary</h3>
            <p className="mt-1 text-xs text-gray-500 font-regular-font">
              Current records grouped by operational status.
            </p>
          </div>
          <button
            onClick={() => notify("Connect a reporting service to export official reports.")}
            className="flex items-center gap-2 font-regular-font rounded-lg border px-4 py-2 text-sm font-semibold"
          >
            <Download size={16} /> Export Report
          </button>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            ["Published vacancies", jobs.filter((j) => j.status === "Published").length],
            ["Vacancies awaiting review", jobs.filter((j) => j.status === "Pending Review").length],
            ["Verified employers", employers.filter((e) => e.status === "Verified").length],
            ["Shortlisted applicants", applicants.filter((a) => a.status === "Shortlisted").length],
            ["Paid invoices", payments.filter((p) => p.status === "Paid").length],
            ["Active interns", interns.filter((i) => i.status === "Active").length],
          ].map(([label, count]) => (
            <div key={label} className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
              <span className="text-sm text-gray-600 font-sub-heading-font">{label}</span>
              <span className="text-lg font-bold font-regular-font text-[#020932]">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );

  const renderUsers = () => (
    <div className="rounded-xl border border-gray-100 bg-white">
      <div className="border-b p-5">
        <h3 className="font-bold text-[#020932] font-sub-heading-font">Administrator Accounts</h3>
        <p className="mt-1 text-xs text-gray-500 font-regular-font">
          Review administrator roles and account status.
        </p>
      </div>
      {renderTable(
        [
          { label: "Name", key: "name" },
          { label: "Email", key: "email" },
          { label: "Role", key: "role" },
          {
            label: "Status",
            render: (row) => <StatusBadge status={row.status} />,
          },
          {
            label: "Actions",
            render: (row) => (
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const nextRole = window.prompt(
                      "Enter new administrator role:",
                      row.role
                    );
                    if (nextRole?.trim()) {
                      setUsers((previous) =>
                        previous.map((item) =>
                          item.id === row.id
                            ? { ...item, role: nextRole.trim() }
                            : item
                        )
                      );
                    }
                  }}
                  className="rounded bg-blue-50 p-2 text-blue-700"
                  title="Edit role"
                >
                  <Pencil size={15} />
                </button>
                <button
                  onClick={() =>
                    setUsers((previous) =>
                      previous.map((item) =>
                        item.id === row.id
                          ? {
                            ...item,
                            status: item.status === "Active" ? "Inactive" : "Active",
                          }
                          : item
                      )
                    )
                  }
                  className="rounded bg-gray-100 p-2 text-gray-600"
                  title="Change account status"
                >
                  <LockKeyhole size={15} />
                </button>
              </div>
            ),
          },
        ],
        filtered(users, ["name", "email", "role", "status"]),
        "No administrator accounts found."
      )}
      <p className="border-t p-4 text-xs font-regular-font text-gray-500">
        Real account creation and permission enforcement must be handled by the authentication and backend system.
      </p>
    </div>
  );

  const renderActivePage = () => {
    switch (activeTab) {
      case "Overview":
        return renderOverview();
      case "Job Management":
        return renderJobs();
      case "Applicant Management":
        return renderApplicants();
      case "Employer Management":
        return renderEmployers();
      case "Recruitment Management":
        return renderRecruitment();
      case "Internship Management":
        return renderInternships();
      case "Career Services":
        return renderCareerServices();
      case "Payments":
        return renderPayments();
      case "Communications":
        return renderCommunications();
      case "Reports":
        return renderReports();
      case "User Management":
        return renderUsers();
      default:
        return <EmptyState message="Select a dashboard module." />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-65 flex-col bg-[#020932] text-white transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div>
            <h1 className="text-2xl font-bold font-regular-font tracking-wide">
              Talent<span className="text-[#feb908]">45</span>
            </h1>
            <p className="text-xs font-sub-heading-font text-blue-200">Administration Portal</p>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        <div className="px-5 py-5">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#feb908] font-bold text-[#020932]">
                A
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold font-regular-font truncate">Admin User</p>
                <p className="text-xs font-regular-font text-blue-200">Super Administrator</p>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.name;

            return (
              <button
                key={item.name}
                onClick={() => {
                  setActiveTab(item.name);
                  setSidebarOpen(false);
                  setSearchTerm("");
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left font-sub-heading-font text-sm transition ${active
                  ? "bg-[#feb908] font-bold text-[#020932]"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
                  }`}
              >
                <Icon size={18} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button className="flex items-center gap-3 text-sm font-sub-heading-font text-blue-100 hover:text-[#feb908] px-4 py-3">
            <Settings size={19} />
            Settings
          </button>

          <button className="flex items-center gap-3 text-sm font-sub-heading-font text-blue-100 hover:text-red-300 px-4 py-3">
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-h-screen lg:ml-65">
        <header className="sticky top-0 z-30 flex min-h-20 items-center justify-between border-b border-gray-100 bg-white px-4 sm:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-[#020932] hover:bg-gray-100 lg:hidden"
            >
              <Menu size={23} />
            </button>
            <div className="min-w-0">
              <h2 className="truncate font-sub-heading-font text-lg font-bold text-[#020932] sm:text-xl">
                {heading[activeTab]}
              </h2>
              <p className="hidden text-xs font-regular-font text-gray-500 sm:block">
                Welcome to the Talent45 administration portal.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-lg border bg-gray-50 px-3 py-2 md:flex">
              <Search size={16} className="text-gray-400" />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search records..."
                className="w-36 bg-transparent placeholder:font-regular-font font-sub-heading-font text-sm outline-none"
              />
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#020932] font-bold text-[#feb908]">
              A
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-7">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="mt-1 text-lg sm:text-xl font-bold font-sub-heading-font text-[#020932]">
                {activeTab}
              </h2>
              <p className="text-sm font-regular-font text-gray-500">Dashboard / {activeTab}</p>
            </div>
            <p className="text-xs font-regular-font text-gray-500">
              Administrator workspace
            </p>
          </div>

          {notice && (
            <div className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
              {notice}
            </div>
          )}

          {renderActivePage()}
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
