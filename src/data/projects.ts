// Projects. Add a new object to this list to add a project.
// - slug: used in the URL /projects/<slug>
// - image: put a screenshot in /public/projects/ and set image: "/projects/name.png" (it replaces the drawn preview)
// - featured: true shows the big card at the top

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  tech: string[];
  code?: string;
  /** The deployed app, if it is live. */
  live?: string;
  /** A recorded walkthrough. */
  demo?: string;
  image?: string;
  art?: string;
  featured?: boolean;
  details: { label: string; text: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "plumbline",
    name: "Plumbline",
    category: "AI / Full Stack",
    summary: "Plain-English brief in, budget-checked bathroom floor plan out, in under two seconds.",
    tech: ["Python","Flask","Gemini API","Constraint solver","pytest"],
    code: "https://github.com/poojawork102/plumbline",
    live: "https://plumbline-azure.vercel.app",
    art: "plan",
    featured: true,
    details: [
      { label: "Problem", text: "Planning a bathroom means juggling space, fixtures, budget and water rules at once." },
      { label: "Solution", text: "Reads a plain-English brief, places every fixture against clearance and plumbing rules, prices the result and returns a scaled plan." },
      { label: "Key decision", text: "A verify, repair, fallback loop so the app never returns an impossible layout." },
      { label: "Result", text: "22 passing tests. Got me selected for the Kohler AI Lab." },
    ],
  },
  {
    slug: "qcsight",
    name: "QCSight",
    category: "Computer Vision / Hackathon",
    summary: "AI vision that inspects cabinets on a production line and flags defects before they ship.",
    tech: ["Python","Computer vision","Team of 4"],
    code: "https://github.com/pegasus1196/QCSight",
    art: "qc",
    details: [
      { label: "Problem", text: "Emerson's Project Eagle Eye: manual quality checks on cabinets are slow and miss small defects." },
      { label: "Solution", text: "A camera over the line; the vision model marks each panel ok or defective with a confidence score and flags the unit for rework before it ships." },
      { label: "Event", text: "VIT Code Apex 3.0 hackathon, VIT Pune, built with Anjali, Piyush and Sid." },
    ],
  },
  {
    slug: "data-shuffling-attack-detection",
    name: "Data Shuffling Attack Detection",
    category: "Security / Backend",
    summary: "Scores every request on an admission portal and routes it to allow, captcha or block.",
    tech: ["FastAPI","PostgreSQL","Isolation Forest","JWT","Docker"],
    code: "https://github.com/poojawork102/sem-project",
    art: "risk",
    details: [
      { label: "Problem", text: "Bots can resubmit and reorder admission data faster than staff can review it." },
      { label: "Solution", text: "Every request gets a weighted risk score from IP history, duplicate data and submission speed. Low passes, middle gets a captcha, high is blocked and logged." },
      { label: "Key decision", text: "Weighted score (IP 40%, duplicates 30%, speed 30%) so only the middle tier needs a human." },
      { label: "Result", text: "Isolation Forest validated on simulated bot traffic, with JWT auth and daily audit logs." },
    ],
  },
  {
    slug: "dhaaga",
    name: "DHAAGA",
    category: "AI Agents / Social Impact",
    summary: "Keeps Maharashtra's powerloom units on top of GST, so compliance stops costing them work.",
    tech: ["Next.js","AI agents","Vercel"],
    code: "https://github.com/poojawork102/DHAAGA",
    art: "loom",
    details: [
      { label: "Problem", text: "Powerloom MSMEs around Bhiwandi lose credit and contracts to missed GST filings, with nobody on staff to track them." },
      { label: "Solution", text: "An agent that watches each unit's filing calendar, drafts the return from its own invoices and flags what is about to lapse." },
      { label: "Key decision", text: "Scoped to one SDG, decent work and growth, so the case stays about keeping these units and their jobs viable." },
      { label: "Status", text: "Building the Round 2 prototype for Humanova with Anjali Tripathi. Submission due early January." },
    ],
  },
  {
    slug: "unipocket",
    name: "UniPocket",
    category: "Full Stack",
    summary: "Student finance tracker with category budgets, over-limit alerts and weekly trends.",
    tech: ["Flask","MySQL","C++","Vercel"],
    code: "https://github.com/poojawork102/unipocket",
    live: "https://uni-pocket.vercel.app",
    art: "money",
    details: [
      { label: "Problem", text: "Students lose track of small daily spends until the month is gone." },
      { label: "Solution", text: "Logs each spend against a category budget, warns the moment a category goes over, and charts the week so the pattern is visible early." },
      { label: "Key decision", text: "11 MySQL triggers keep balances correct without manual checks." },
      { label: "Result", text: "Live tracker, plus a C++ desktop version that works offline." },
    ],
  },
];
