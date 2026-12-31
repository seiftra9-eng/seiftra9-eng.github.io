/* =====================================================================
   PORTFOLIO CONTENT  -  this is the only file you need to edit.
   ---------------------------------------------------------------------
   Rules:
   1. Change only the text between "quotes".
   2. Keep the commas, brackets [ ] and braces { } as they are.
   3. Text in [SQUARE BRACKETS] is a placeholder. It shows with a dashed
      outline on the site until you replace it.
   4. Save, then refresh the page. A blank page usually means a missing
      comma or quote.
   ===================================================================== */

window.PORTFOLIO = {

  /* ---------- YOU ---------- */
  profile: {
    name: "Seif Yasser",
    title: "Excel Specialist & Business Reporting Analyst",
    keywords: ["Excel Specialist", "Dashboard Developer", "Data Analyst", "Business Reporting"],
    intro: "I turn scattered business data into clear reports, automated trackers and dashboards in Microsoft Excel, so you can see how the business is performing and decide what to do next.",
    photo: "assets/images/me.jpeg"   
  },

  /* ---------- CONTACT (leave a value as "" until you have it) ---------- */
  contact: {
    email: "seiftra9@gmail.com",        // e.g. "name@example.com"
    linkedin: "https://www.linkedin.com/in/seif-yasser-0a4877459/",     // full address, starting with https://
    github: "https://github.com/seiftra9-eng",       // full address, starting with https://
    location: "Egypt",
    available: true,  // true = green dot, false = grey dot
    availability: "Available for freelance projects"
  },

  /* ---------- CONTACT FORM ----------
     Option A (recommended): create a free form at formspree.io and paste
     its address into "endpoint".
     Option B: use web3forms.com, set endpoint to
     "https://api.web3forms.com/submit" and paste your key in "accessKey".
     If endpoint is "", the form opens the visitor's email app instead
     (this needs contact.email above).                                   */
  form: { endpoint: "", accessKey: "" },

  /* ---------- ABOUT ---------- */
  about: {
    paragraphs: [
      "I work with Microsoft Excel to bring order to business data: the exports, manual logs and separate files that are hard to read on their own.",
      "My focus is reporting, operational follow-up and data analysis. I build workbooks that are structured, repeatable and easy for a team to keep using, not one-off spreadsheets."
    ],
    points: [
      { title: "Structure unorganized data", text: "Clean, consistent tables that can be filtered, checked and trusted." },
      { title: "Automate repeated work", text: "Formulas and Power Query steps that replace copy and paste." },
      { title: "Improve reporting", text: "A fixed reporting layout that updates from the source data." },
      { title: "Give management a clear view", text: "Dashboards showing the few measures that matter." },
      { title: "Solve operational problems", text: "Trackers that show what is late, missing or blocked." }
    ]
  },

  /* ---------- PROJECT FILTERS ---------- */
  categories: ["Excel Dashboards", "Data Analysis", "Business Reporting", "Excel Automation", "Operational Management"],

  /* ---------- PROJECTS ----------
     To add a project: copy one whole block from { to }, paste it after
     the last one, separate them with a comma and give it a new "id".
     thumbnail: the card image.
     screenshots: images shown in the detail window, e.g.
       ["assets/images/projects/sales-1.png", "assets/images/projects/sales-2.png"]
     results: add ONLY figures or outcomes you can verify, e.g. ["..."].
     sampleData: invented rows only. Never paste real company data.
     isSample: set to false once the card shows your real project.       */
  projects: [
       {
      id: "operations-follow-up",
      title: "Operational Performance & Follow-up Dashboard",
      categories: ["Operational Management", "Excel Dashboards", "Data Analysis"],
      thumbnail: "assets/images/projects/Operational-Performance.jpg",
      screenshots: ["assets/images/projects/Operational-Performance.jpg"],
      summary: "Tracks requests across departments: what is completed, pending and overdue.",
      problem: "When requests are spread across departments and people, it is hard to see what is overdue, who is overloaded and how long responses take.",
      solution: "A request log that calculates each status and response time automatically, feeding a filterable dashboard and a separate analysis sheet.",
      features: ["Filters for department, person, priority, status and month", "KPI cards for received, completed, pending, overdue, completion rate and response time", "Charts by status, month, department and priority", "Workload, overdue aging and trend analysis", "Formula guide sheet explaining the logic"],
      tools: ["Excel Tables", "COUNTIFS", "AVERAGEIFS", "SUMIFS", "NETWORKDAYS", "EOMONTH", "INDEX & MATCH", "Data Validation", "Conditional Formatting", "Charts"],
      value: "Managers can see where follow-up is needed and compare departments from one workbook.",
      results: [],
      sampleData: { columns: ["Request ID", "Department", "Priority", "Due date", "Status"], rows: [["REQ-2026-0001", "Facilities", "High", "07 Jan 2026", "Completed"], ["REQ-2026-0002", "HR", "Medium", "12 Jan 2026", "Completed"], ["REQ-2026-0003", "IT Services", "Low", "27 Jan 2026", "Completed"], ["REQ-2026-0010", "Finance", "Medium", "25 Jan 2026", "Overdue"]] },
      isSample: false
    },
    {
      id: "sales-performance",
      title: "Sales Performance Dashboard",
      categories: ["Excel Dashboards", "Data Analysis"],
      thumbnail: "assets/images/projects/sales-performance.svg",
      screenshots: [],
      summary: "Sales against target by month, region and product.",
      problem: "Raw sales exports do not show quickly which regions or products are behind target.",
      solution: "A Pivot-based dashboard with slicers that compares actual sales with target at each level.",
      features: ["Slicers for month, region and product", "Target versus actual comparison", "Top and bottom product view"],
      tools: ["Pivot Tables", "Pivot Charts", "Slicers", "SUMIFS", "XLOOKUP"],
      value: "Sales owners can spot a gap early and direct effort to where it is needed.",
      results: [],
      sampleData: { columns: ["Month", "Region", "Target", "Actual"], rows: [["Jan", "North", "120,000", "112,400"], ["Jan", "South", "90,000", "96,100"], ["Feb", "North", "125,000", "131,900"], ["Feb", "South", "95,000", "88,700"]] },
      isSample: true
    },
    {
      id: "inventory-system",
      title: "Inventory Management System",
      categories: ["Operational Management", "Excel Automation"],
      thumbnail: "assets/images/projects/inventory-system.svg",
      screenshots: [],
      summary: "Stock in, stock out and reorder alerts in one workbook.",
      problem: "Stock counts are updated by hand and shortages are discovered too late.",
      solution: "Movement logs for receipts and issues that calculate the balance per item and flag anything at or below its reorder level.",
      features: ["Running balance per item", "Reorder alerts", "Item code validation to prevent typing errors"],
      tools: ["Excel Tables", "SUMIFS", "XLOOKUP", "Data Validation", "Conditional Formatting"],
      value: "Fewer surprises: purchasing sees what to reorder before it runs out.",
      results: [],
      sampleData: { columns: ["Item", "In", "Out", "Balance", "Reorder at"], rows: [["ITM-01", "300", "240", "60", "80"], ["ITM-02", "500", "310", "190", "100"], ["ITM-03", "150", "135", "15", "40"], ["ITM-04", "220", "90", "130", "50"]] },
      isSample: true
    },
    {
      id: "attendance-performance",
      title: "Employee Performance & Attendance Dashboard",
      categories: ["Excel Dashboards"],
      thumbnail: "assets/images/projects/attendance-performance.svg",
      screenshots: [],
      summary: "Attendance, lateness and performance measures by team and month.",
      problem: "Attendance sheets and performance notes are kept apart and are slow to summarize.",
      solution: "A monthly attendance log linked to a dashboard of attendance rate, late arrivals and agreed performance measures.",
      features: ["Monthly and team filters", "Absence and lateness counts", "Calendar-style highlighting"],
      tools: ["COUNTIFS", "NETWORKDAYS.INTL", "Pivot Tables", "Slicers", "Conditional Formatting"],
      value: "HR and team leads review the same figures and find patterns sooner.",
      results: [],
      sampleData: { columns: ["Employee", "Team", "Present", "Late", "Absent"], rows: [["EMP-01", "Support", "21", "1", "0"], ["EMP-02", "Support", "19", "3", "2"], ["EMP-03", "Operations", "22", "0", "0"], ["EMP-04", "Operations", "20", "2", "1"]] },
      isSample: true
    },
    {
      id: "financial-management",
      title: "Financial Management Dashboard",
      categories: ["Excel Dashboards", "Business Reporting"],
      thumbnail: "assets/images/projects/financial-management.svg",
      screenshots: [],
      summary: "Income, expenses and budget variance by month.",
      problem: "Owners see totals late and cannot easily tell which costs are over budget.",
      solution: "A categorized transaction sheet feeding a budget-versus-actual dashboard with variance highlighting.",
      features: ["Budget versus actual by category", "Monthly trend", "Over-budget highlighting"],
      tools: ["SUMIFS", "EOMONTH", "Pivot Tables", "Pivot Charts", "Conditional Formatting"],
      value: "A plain view of where money goes, ready for monthly review.",
      results: [],
      sampleData: { columns: ["Category", "Budget", "Actual", "Variance"], rows: [["Salaries", "200,000", "198,500", "1,500"], ["Rent", "40,000", "40,000", "0"], ["Marketing", "25,000", "31,200", "-6,200"], ["Supplies", "12,000", "9,800", "2,200"]] },
      isSample: true
    },
    {
      id: "data-cleaning",
      title: "Data Cleaning & Consolidation Project",
      categories: ["Data Analysis", "Excel Automation"],
      thumbnail: "assets/images/projects/data-cleaning.svg",
      screenshots: [],
      summary: "Many inconsistent files combined into one clean, refreshable table.",
      problem: "Branch files use different formats, contain duplicates and are merged by hand.",
      solution: "A Power Query process that imports each file, standardizes columns and values, removes duplicates and appends the results.",
      features: ["Refresh button instead of manual merging", "Consistent dates, names and codes", "Exception list for rows that need review"],
      tools: ["Power Query", "Append and Merge", "TRIM", "PROPER", "UNIQUE"],
      value: "One dependable dataset to report from, and less time spent preparing it.",
      results: [],
      sampleData: { columns: ["Before", "After"], rows: [["  cairo branch", "Cairo"], ["ALEX.", "Alexandria"], ["3/4/26 and 04-Mar", "04 Mar 2026"], ["INV001, inv-001", "INV-001"]] },
      isSample: true
    },
    {
      id: "monthly-reporting",
      title: "Monthly Management Reporting System",
      categories: ["Business Reporting", "Excel Automation"],
      thumbnail: "assets/images/projects/monthly-reporting.svg",
      screenshots: [],
      summary: "A repeatable month-end report that updates from the data.",
      problem: "The monthly report is rebuilt each time, which is slow and invites mistakes.",
      solution: "A report template driven by a month selector, with KPI summaries, comparisons and print-ready pages.",
      features: ["Month selector updates the whole report", "Comparison with the previous month", "Print and PDF layout"],
      tools: ["Power Query", "SUMIFS", "XLOOKUP", "LET", "Pivot Charts"],
      value: "Management receives the same clear format every month.",
      results: [],
      sampleData: { columns: ["KPI", "Last month", "This month"], rows: [["Orders completed", "412", "438"], ["On-time delivery", "89%", "92%"], ["Open complaints", "17", "11"], ["Average days to close", "4.2", "3.6"]] },
      isSample: true
    },
    {
      id: "correspondence-tracker",
      title: "Correspondence Follow-up Tracker",
      categories: ["Operational Management", "Excel Automation", "Business Reporting"],
      thumbnail: "assets/images/projects/correspondence-tracker.svg",
      screenshots: [],
      summary: "Tracks incoming letters, response deadlines and the cases that need escalation.",
      problem: "With many letters and several owners, deadlines are easy to miss and daily priorities are hard to see.",
      solution: "A macro-enabled tracker that calculates working-day deadlines, builds a daily follow-up list and feeds a dashboard and management report.",
      features: ["Macro that adds new letters without duplicating existing ones", "Daily follow-up list with suggested actions", "Due-soon and escalation rules in a settings sheet", "Dashboard and management report", "Data quality checks and user guide"],
      tools: ["VBA", "NETWORKDAYS.INTL", "WORKDAY.INTL", "INDEX & MATCH", "COUNTIFS", "SUMPRODUCT", "AGGREGATE", "Conditional Formatting"],
      value: "The team can see what is overdue, who owns it and what to follow up today.",
      results: [],
      sampleData: { columns: ["Ref", "Sender", "Owner", "Due date", "Status"], rows: [["L-1001", "Entity A", "Officer 1", "04 Mar", "Overdue"], ["L-1003", "Entity C", "Officer 3", "11 Mar", "Due soon"], ["L-1005", "Entity D", "Officer 2", "18 Mar", "Open"]] },
      isSample: true
    },
  ],

  /* ---------- EXPERIENCE (newest first) ---------- */
  experience: [
    {
      title: "Senior Administrative Assistant", company: "National Telecom Regulatory Authority (NTRA), Operators Licenses", dates: "Feb 2026 to Present",
      responsibilities: ["Oversee administrative operations and coordinate daily activities across departments", "Monitor incoming and outgoing correspondence and manage follow-up", "Track pending tasks and deadlines, including replies and approvals", "Prepare management reports on follow-up status, KPIs, employee records and ad hoc requests", "Identify ways to improve administrative procedures and efficiency"],
      achievements: []
    },
    { title: "Senior Specialist, First Class Customer Care", company: "Orange Egypt", dates: "Aug 2025 to Feb 2026", responsibilities: [], achievements: [] },
    { title: "Retail Lead Agent", company: "Orange Egypt", dates: "May 2024 to Aug 2025", responsibilities: [], achievements: ["Led a team of around 8 to 105% of the sales target while maintaining excellent customer satisfaction scores"] },
    { title: "Retail Sales Agent", company: "Etisalat Egypt", dates: "Jul 2022 to May 2024", responsibilities: [], achievements: [] },
    { title: "Marketing & Sales Coordinator", company: "Fancy Foods (Mollys)", dates: "Jan 2021 to Jun 2022", responsibilities: [], achievements: [] }
  ],

  /* ---------- SKILLS (add a line to add a skill) ---------- */
  skills: [
    { group: "Microsoft Excel", items: ["Advanced Excel Formulas", "Pivot Tables", "Pivot Charts", "Interactive Dashboards", "Conditional Formatting", "Data Validation", "Power Query", "Data Cleaning", "Reporting Automation"] },
    { group: "Data Analysis", items: ["Data Preparation", "Data Consolidation", "Data Analysis", "KPI Monitoring", "Performance Reporting", "Data Visualization"] },
    { group: "Business Operations", items: ["Operational Tracking", "Follow-up Management", "Task Monitoring", "Performance Measurement", "Management Reporting"] },
    { group: "Other Tools", items: ["Microsoft Word (advanced)", "PowerPoint", "SQL (bootcamp training)", "Python (bootcamp training)", "Power BI (bootcamp training)", "Tableau (bootcamp training)"] }
  ],

  /* ---------- SERVICES ---------- */
  services: [
    { title: "Excel Dashboard Development", text: "Interactive dashboards built around the measures you actually follow.", benefit: "See performance at a glance." },
    { title: "Excel Automation & Advanced Formulas", text: "Formulas and query steps that take over repeated manual work.", benefit: "Less time spent, fewer typing errors." },
    { title: "Data Cleaning & Organization", text: "Duplicates, mixed formats and messy layouts turned into clean tables.", benefit: "Figures you can rely on." },
    { title: "Excel Reporting Systems", text: "Report templates that refresh from your source data each period.", benefit: "Consistent reports, delivered sooner." },
    { title: "Business Performance Tracking", text: "KPI and follow-up trackers for teams, tasks and targets.", benefit: "Problems show up while you can still act." },
    { title: "Data Consolidation & Analysis", text: "Files from several people or branches combined and analyzed.", benefit: "One complete picture of the business." },
    { title: "Custom Excel Templates", text: "Input sheets designed for your process, with validation and guidance.", benefit: "Your team enters data the same way every time." }
  ],

  /* ---------- RESUME ---------- */
  resume: {
    cvFile: "assets/cv/Seif-Yasser-CV.pdf",
    summary: "Senior Administrative Assistant with experience since 2021 across telecom, retail sales and marketing. I coordinate daily operations, follow up on replies and approvals, and report on KPIs and employee data. Skilled in Advanced Excel (Power Query, Pivot Tables, dashboards), with data analyst bootcamp training in SQL and Python.",
    education: [{ title: "Faculty of Physical Education", place: "Helwan University", dates: "Graduated 2022" }],
    courses: [
      { title: "Data Analyst Bootcamp", place: "Alex Freberg", dates: "Completed" },
      { title: "Advanced Excel & Word", place: "Yanfaa", dates: "Completed" },
      { title: "Customer Supremacy", place: "Orange Egypt", dates: "Completed" }
    ]
  },

  /* ---------- TESTIMONIALS ----------
     Leave empty until a real client gives permission. Format:
     { quote: "...", name: "...", role: "..." }                          */
  testimonials: []
};
