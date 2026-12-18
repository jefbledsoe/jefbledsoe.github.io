// Single source for the site's content. Keep in sync with the resume.

export const contact = {
  email: "jefbleds@gmail.com",
  linkedin: "https://www.linkedin.com/in/jeff-bledsoe-mba",
  location: "Westfield, IN",
  resume: `${process.env.PUBLIC_URL}/Jeff-Bledsoe-Resume.pdf`,
};

export const stats = [
  { value: "10+", label: "years leading operations" },
  { value: "400+", label: "employees managed" },
  { value: "200K+", label: "packages a day per hub" },
  { value: "48%", label: "faster deliveries at Priscotty" },
];

export const experience = [
  {
    org: "Westfield Washington Township",
    logo: null,
    civic: true,
    roles: [
      {
        title: "Candidate for Township Trustee",
        dates: "Jan 2026 – Nov 2026",
        points: [
          "Won the May 2026 primary election and advanced as the nominee to the November 2026 general election.",
          "Ran on a platform of transparency, proactive cost control and community assistance: evening board meetings with social media alerts, financial reporting more often than the annual legal minimum, and clear visibility into Build-Operate-Transfer financing for capital projects like fire stations.",
          "Produced data-driven concept redesigns of the township website, adding monthly financial recaps, assistance metrics such as approval rates and days to funding, and a dedicated Fire & EMS page.",
          "Ran the campaign's digital outreach across a campaign website, Facebook and TikTok, and launched a resident survey to gauge community priorities.",
        ],
      },
    ],
  },
  {
    org: "Priscotty",
    logo: null,
    roles: [
      {
        title: "Co-Founder & CTO",
        dates: "Feb 2024 – Nov 2025",
        points: [
          "Built isochrone-based automated dispatch with nearest-driver assignment, cutting average delivery time from over 60 minutes to 31.",
          "Partially automated billing and integrated the point-of-sale system for inventory tracking.",
          "Built a customer order-tracking dashboard whose insights justified a wider delivery radius, growing weekly orders 40% with negligible impact on delivery time.",
          "Built the integrations and funded key services that let the company relaunch in New Jersey and serve its anchor customer there.",
        ],
      },
    ],
  },
  {
    org: "Veryable",
    logo: require("../images/veryableLogo.png"),
    roles: [
      {
        title: "Director of Business Development",
        dates: "May 2022 – Feb 2023",
        points: [
          "Onboarded and advised a new account that grew from $0 to about $20,000 a week in labor spend, 40–50% of the market's volume, by guiding how it used on-demand labor.",
          "Ran all market outreach and supported existing accounts after the general manager's departure.",
          "Tracked and reported account and market performance against targets and year-over-year results.",
        ],
      },
    ],
  },
  {
    org: "UPS",
    logo: require("../images/UpsLogo.png"),
    roles: [
      {
        title: "Hub Operations Manager",
        dates: "Nov 2020 – Apr 2022",
        points: [
          "Outbound manager at Plainfield, then 81st Street: 400+ employees in three tiers, in hubs handling 200,000+ packages a day.",
          "Owned cube utilization, production, safety and service, the drivers of cost per piece, on up to 1,300 labor hours a day.",
          "Ran the entire 81st Street hub for six months while the inbound manager was on leave, leading 9 full-time supervisors.",
          "Cut missed diverts from 3% to about 1% through peak 2020 by training front-line supervisors in loader dispatch and flow.",
        ],
      },
      {
        title: "Hub Operations Supervisor",
        dates: "Jan 2017 – Nov 2020",
        points: [
          "Small sorts at 81st Street (about 70,000 packages a day, 60–90 employees) and Plainfield (about 105,000 a day).",
          "Cut Plainfield misloads 73% in seven months by fixing system faults with automation engineers; promoted to manager.",
          "Cut 81st Street misloads about 45% (best days 1 in 70,000) through daily audits and employee self-correction.",
          "Covered a second, 32-person area for two months; cut its misloads about 70% and raised production 18%.",
          "Grew the supervisor team from 7 to 11, promoting and training 9.",
          "Served as the hub's SME for new operations technology and trained newly promoted full-time supervisors.",
        ],
      },
      {
        title: "Industrial Engineering Supervisor",
        dates: "Jan 2016 – Jan 2017",
        points: [
          "Co-led the launch of a satellite operation that took 5,000 irregular packages a day (70% of volume) off a full hub.",
          "Cut transportation cost about $1,800 a day by consolidating partially filled trailers.",
        ],
      },
      {
        title: "Lead Hub Operations Supervisor & Loader",
        dates: "Feb 2013 – Jan 2016",
        points: [
          "Trained and onboarded newly promoted part-time supervisors.",
          "Raised team productivity 30% and cut work-area service failures to a fifth of the allowed rate.",
        ],
      },
    ],
  },
  {
    org: "Indiana National Guard",
    logo: require("../images/IndianaNationalGuardLogo.jpeg"),
    roles: [
      {
        title: "Soldier",
        dates: "Nov 2010 – Nov 2018",
        points: [
          "Served in transportation (88M) and infantry (11B) roles; held a security clearance.",
          "Commandant's List (top 10%) at Advanced Individual Training.",
        ],
      },
    ],
  },
];

export const education = [
  {
    school: "Indiana University, Kelley School of Business",
    degree: "Master of Business Administration (MBA)",
    dates: "Expected 2027",
    detail:
      "Completed: Operations Management, Foundations of Business Analytics, Business Innovation and Disruptive Technology (GenAI and LLMs), Financial Management, Managing Accounting Information, Strategic Marketing; Indiana University AI Academy GenAI 101 certificates (2026). Planned: Turnaround Management, Advanced Strategy, Power, Persuasion, Influence and Negotiation.",
    logo: require("../images/IUTridentTab.svg").default,
  },
  {
    school: "MIT xPro",
    degree: "Professional Certificate, Full Stack Web Development (MERN)",
    dates: "2023",
    logo: require("../images/MitXProLogo.png"),
  },
  {
    school: "Indiana University East",
    degree: "Bachelor of Science, Business Administration",
    dates: "2022",
    detail:
      "Coursework in operations management, strategic management, human resources management, organizational behavior, statistics, accounting, economics and labor studies.",
    logo: require("../images/IndianaUniversityEastLogo.jpg"),
  },
];

export const certifications = [
  { title: "Six Sigma: Green Belt", issuer: "LinkedIn Learning" },
];

export const community = [
  { title: "Township Trustee Nominee", org: "Westfield Washington Township, 2026" },
  { title: "President", org: "Homeowners Association Board" },
  { title: "Member", org: "UPS Veterans Business Readiness Group" },
  { title: "Volunteer", org: "Habitat for Humanity" },
];

export const skills = [
  {
    group: "Leadership",
    items: ["Operations Management", "Labor-Hour Planning & Cost per Piece", "Multi-Level Team Leadership", "Strategic Planning", "Change Management", "Process Optimization", "Supply Chain Strategy"],
  },
  {
    group: "Data & AI",
    items: ["Python", "Pandas", "NumPy", "scikit-learn", "NLP", "Power BI", "SQL"],
  },
  {
    group: "Software",
    items: ["React", "JavaScript", "TypeScript", "Node.js", "Express", "REST APIs", "MongoDB"],
  },
  {
    group: "Platforms",
    items: ["AWS", "Docker", "Firebase", "Auth0", "Git & GitHub", "Jira", "Trello", "TMS / WMS"],
  },
];

export const recommendations = [
  {
    name: "Justin Mack",
    role: "General Manager, Veryable",
    quote:
      "Jeff brings focus, integrity, and drive to everything he does, which was evident from day 1. Jeff excels at breaking complex problems down into manageable parts and coaching others to perform at a high level.",
  },
  {
    name: "Christopher Robinson",
    role: "Hub Division Manager, UPS",
    quote:
      "Jeff Bledsoe always amazed me with his business insight and original methods to solving problems. He is not only a reliable and forward thinking manager but also an inspiring team player. He absolutely shines in a hectic environment.",
  },
];
