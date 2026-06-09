export const roles = [
  "Super Admin",
  "HR Admin",
  "Recruitment Manager",
  "Recruiter",
  "Hiring Manager",
  "Interview Panel",
  "Finance",
  "Client User",
  "Candidate"
];

export const navItems = [
  "Dashboard",
  "Jobs",
  "Candidates",
  "AI Matching",
  "Pipeline",
  "Interviews",
  "Submissions",
  "Offers",
  "Onboarding",
  "Reports",
  "Settings"
];

export const metrics = [
  { label: "Total jobs", value: "128", delta: "+18 this month" },
  { label: "Open positions", value: "314", delta: "42 critical" },
  { label: "Active candidates", value: "2,846", delta: "+9.4%" },
  { label: "Interviews scheduled", value: "76", delta: "Next 7 days" },
  { label: "Offers released", value: "31", delta: "84% accepted" },
  { label: "Joiners", value: "24", delta: "12 onboarding" },
  { label: "Aging jobs", value: "19", delta: ">30 days" },
  { label: "Pending approvals", value: "11", delta: "Needs action" }
];

export const jobs = [
  {
    id: "SP-JD-1048",
    title: "Senior Full Stack Engineer",
    type: "Client",
    client: "Acme Cloud Systems",
    status: "Open",
    priority: "Critical",
    skills: ["React", "Node.js", "PostgreSQL", "AWS"],
    experience: "6-10 yrs",
    salary: "INR 32L-46L",
    location: "Bengaluru / Hybrid",
    openings: 4,
    aging: 18,
    approval: "Approved"
  },
  {
    id: "SP-JD-1052",
    title: "Healthcare Implementation Consultant",
    type: "Client",
    client: "Nova HealthWorks",
    status: "Pending Approval",
    priority: "High",
    skills: ["Workday", "TA", "Change Mgmt"],
    experience: "5-9 yrs",
    salary: "INR 24L-36L",
    location: "Pune / Remote",
    openings: 2,
    aging: 34,
    approval: "HR Admin"
  },
  {
    id: "SP-JD-1061",
    title: "Internal HR Operations Lead",
    type: "Internal",
    client: "SprintPark OneOps",
    status: "Open",
    priority: "Medium",
    skills: ["ATS Ops", "Analytics", "Onboarding"],
    experience: "7-12 yrs",
    salary: "INR 28L-42L",
    location: "Hyderabad",
    openings: 1,
    aging: 42,
    approval: "Approved"
  },
  {
    id: "SP-JD-1068",
    title: ".NET Azure Architect",
    type: "Vendor",
    client: "Zenith Retail Labs",
    status: "On Hold",
    priority: "High",
    skills: [".NET Core", "Azure", "Microservices"],
    experience: "10-14 yrs",
    salary: "$90/hr",
    location: "US Remote",
    openings: 3,
    aging: 27,
    approval: "Client Hold"
  }
];

export const candidates = [
  {
    name: "Ananya Rao",
    role: "Full Stack Engineer",
    match: 94,
    stage: "Shortlisted",
    skills: ["React", "Node.js", "PostgreSQL", "AWS"],
    auth: "India Citizen",
    expected: "INR 42L",
    availability: "15 days",
    source: "LinkedIn",
    recruiter: "Meera Kapoor"
  },
  {
    name: "Vikram Singh",
    role: ".NET Consultant",
    match: 72,
    stage: "Submitted to Client",
    skills: [".NET Core", "Azure", "PostgreSQL"],
    auth: "H1B Transfer",
    expected: "$78/hr",
    availability: "Immediate",
    source: "Vendor",
    recruiter: "Meera Kapoor"
  },
  {
    name: "Fatima Khan",
    role: "Workday Consultant",
    match: 88,
    stage: "Interview Scheduled",
    skills: ["Workday", "Greenhouse", "TA"],
    auth: "India Citizen",
    expected: "INR 31L",
    availability: "30 days",
    source: "Referral",
    recruiter: "Rohan Iyer"
  },
  {
    name: "Daniel Mathews",
    role: "Frontend Lead",
    match: 81,
    stage: "Offered",
    skills: ["React", "Next.js", "Node.js"],
    auth: "US Citizen",
    expected: "$95/hr",
    availability: "2 weeks",
    source: "Career Site",
    recruiter: "Meera Kapoor"
  }
];

export const pipeline = [
  { stage: "New", count: 26, cards: ["Priyanka Bose", "Michael Chen", "Ritika Jain"] },
  { stage: "Screened", count: 18, cards: ["Omar Lewis", "Tanvi Nair"] },
  { stage: "Shortlisted", count: 14, cards: ["Ananya Rao", "Sofia Mendes"] },
  { stage: "Submitted to Client", count: 11, cards: ["Vikram Singh", "Haruto Sato"] },
  { stage: "Interview Scheduled", count: 9, cards: ["Fatima Khan", "Ethan Brooks"] },
  { stage: "Interview Completed", count: 7, cards: ["Noah Singh"] },
  { stage: "Selected", count: 5, cards: ["Aditi Sharma"] },
  { stage: "Offered", count: 4, cards: ["Daniel Mathews"] },
  { stage: "Joined", count: 24, cards: ["Maya Thomas"] },
  { stage: "Rejected", count: 12, cards: ["Closed loop"] },
  { stage: "Withdrawn", count: 3, cards: ["Candidate hold"] }
];

export const interviews = [
  { candidate: "Fatima Khan", job: "Healthcare Implementation Consultant", panel: "Sara Thomas", time: "Tomorrow, 11:00 AM", mode: "Teams", score: "Pending", recommendation: "Awaiting" },
  { candidate: "Ananya Rao", job: "Senior Full Stack Engineer", panel: "Nikhil Rao", time: "Thu, 3:30 PM", mode: "Zoom", score: "Tech 8.7 / Comm 9.1", recommendation: "Strong Hire" },
  { candidate: "Vikram Singh", job: ".NET Azure Architect", panel: "Client Panel", time: "Fri, 8:00 PM", mode: "Client Meet", score: "Pending", recommendation: "Client round" }
];

export const submissions = [
  { candidate: "Vikram Singh", client: "Acme Cloud Systems", job: "Senior Full Stack Engineer", status: "Client Review", rate: "$78/hr", aging: "5 days", feedback: "Portfolio requested" },
  { candidate: "Ananya Rao", client: "Acme Cloud Systems", job: "Senior Full Stack Engineer", status: "Interviewing", rate: "INR 42L", aging: "2 days", feedback: "Strong React depth" },
  { candidate: "Fatima Khan", client: "Nova HealthWorks", job: "Implementation Consultant", status: "Shortlisted", rate: "INR 31L", aging: "1 day", feedback: "Domain match" }
];

export const offers = [
  { candidate: "Daniel Mathews", job: "Senior Full Stack Engineer", amount: "$95/hr", joining: "Jul 01", status: "Released", owner: "Finance" },
  { candidate: "Aditi Sharma", job: "HR Operations Lead", amount: "INR 38L", joining: "Jun 24", status: "Pending Approval", owner: "HR Admin" },
  { candidate: "Maya Thomas", job: "Implementation Consultant", amount: "INR 29L", joining: "Joined", status: "Accepted", owner: "Recruitment" }
];

export const recruiterPerformance = [
  { name: "Meera", submitted: 36, selected: 12, joined: 7 },
  { name: "Rohan", submitted: 28, selected: 9, joined: 5 },
  { name: "Priya", submitted: 18, selected: 7, joined: 4 },
  { name: "Aarav", submitted: 15, selected: 4, joined: 3 }
];

export const reportCards = [
  ["Time-to-hire", "24.6 days", "Down 3.1 days"],
  ["Submission-to-selection", "31%", "Up 4%"],
  ["Offer acceptance", "84%", "Stable"],
  ["Dropout ratio", "7.8%", "Needs watch"],
  ["Source performance", "LinkedIn", "Best quality"],
  ["Job aging", "19 roles", "Escalate"]
];

export const settings = [
  "Roles and permissions",
  "Pipeline stages",
  "Email templates",
  "Clients",
  "Vendors",
  "Skills master",
  "Approval rules"
];
