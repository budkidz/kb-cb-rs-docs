import { useState } from "react";

const ACCENT = "#a3e635";
const BLUE = "#38bdf8";
const ORANGE = "#fb923c";
const PURPLE = "#c084fc";
const TEAL = "#2dd4bf";

const tabs = [
  { id: "sdlc", label: "01 · SDLC & Scrum Phases", icon: "◈" },
  { id: "requirements", label: "02 · Requirements Engineering", icon: "◎" },
  { id: "tech", label: "03 · Technology & Tools", icon: "◇" },
];

// ── SECTION 1: SDLC PHASES ──────────────────────────────────────────────────
const phases = [
  {
    num: "01",
    title: "Planning",
    scrum: "Product Backlog Creation",
    color: ACCENT,
    duration: "Week 1",
    icon: "📋",
    description: "Define the project vision, goals, constraints and create the initial product backlog before development begins.",
    tasks: [
      { title: "Write a Project Vision Statement", detail: "One paragraph describing what the KB-CB-RS will do, who it serves (Zambian prospective students) and what problem it solves." },
      { title: "Define Project Scope Boundaries", detail: "List exactly what is IN scope (≥30 programmes, TF-IDF matching, TOPSIS ranking, Flask prototype) and OUT of scope (live deployment, real student data)." },
      { title: "Identify Risks", detail: "List risks such as limited availability of Zambian programme data, team skill gaps in ontology design, and time constraints. Write mitigation strategies for each." },
      { title: "Create the Product Backlog", detail: "Write all user stories in the format 'As a [student], I want to [submit my grades] so that [I get programme recommendations]'. Prioritise them using MoSCoW (Must have, Should have, Could have, Won't have)." },
      { title: "Set Up Project Management Tools", detail: "Create a Trello or GitHub Projects board with columns: Backlog, Sprint Backlog, In Progress, Review, Done. Add all backlog items as cards." },
      { title: "Schedule Sprint Ceremonies", detail: "Agree on dates for Sprint Planning, Daily Standups (15 min), Sprint Review and Retrospective for all 6 sprints." },
    ],
  },
  {
    num: "02",
    title: "Requirements Gathering",
    scrum: "Sprint 0 — User Stories & Acceptance Criteria",
    color: BLUE,
    duration: "Week 1–2",
    icon: "🔍",
    description: "Collect, analyse and document what the system must do, converting stakeholder needs into formal requirements.",
    tasks: [
      { title: "Conduct Stakeholder Interviews", detail: "Interview university admissions officers, secondary school guidance counsellors and Form Five students. Ask about the current programme selection process and pain points." },
      { title: "Review HEA and TEVETA Documents", detail: "Download and read the Higher Education Authority and TEVETA programme catalogues. Extract entry requirements, skill descriptions and graduate employment outcomes for ≥30 programmes." },
      { title: "Define Functional Requirements", detail: "List every function the system must perform: accept student grades, accept Holland Code scores, filter programmes by entry requirements, rank using TOPSIS, display top recommendations with explanations." },
      { title: "Define Non-Functional Requirements", detail: "Specify performance (respond within 3 seconds), usability (simple enough for a Form Five student), and portability (runs locally via Flask with no internet needed)." },
      { title: "Write Acceptance Criteria for Each User Story", detail: "For every user story, write 'Given-When-Then' conditions that will confirm the feature works correctly. Example: Given a student submits grades, When the system processes them, Then a ranked list of ≥5 programmes appears." },
      { title: "Validate Requirements with Supervisor", detail: "Share the requirements document with your project supervisor for sign-off before moving to design." },
    ],
  },
  {
    num: "03",
    title: "System Design",
    scrum: "Sprint 1 — Architecture & UML Diagrams",
    color: PURPLE,
    duration: "Week 3–4",
    icon: "✏️",
    description: "Design the full system architecture, data models, ontology schema and user interface before writing any code.",
    tasks: [
      { title: "Draw a Use Case Diagram", detail: "Show all actors (Student, System Admin) and the use cases they interact with (Submit Profile, View Recommendations, Manage Programme Database). Use a UML tool like draw.io or Lucidchart." },
      { title: "Draw an Activity Diagram", detail: "Map the step-by-step flow: Student fills in form → System validates input → Constraint filter runs → TF-IDF matching → TOPSIS ranking → Results displayed." },
      { title: "Draw a Class Diagram", detail: "Define classes: Student (attributes: grades, hollandScores, aptitude), Programme (attributes: name, entryReqs, skills, outcomes), Recommender (methods: match(), rank()), Ontology (methods: query(), filter())." },
      { title: "Draw a Component Diagram", detail: "Show how the Frontend (HTML/Bootstrap), Flask API, Recommendation Engine, and Ontology Knowledge Base connect and communicate with each other." },
      { title: "Design the OWL Ontology Schema", detail: "Define the classes (Programme, Institution, Skill, EntryRequirement, GradOutcome), object properties (hasSkill, requiresGrade, offeredBy) and data properties (programmeName, minGrade) that will structure the knowledge base." },
      { title: "Design the UI Wireframes", detail: "Sketch every screen on paper or in Figma: Welcome page, Student Profile Form (grades, Holland Code, aptitude), Results Page (ranked programme cards with explanations), About page." },
      { title: "Design the Database / Knowledge Base Schema", detail: "Decide how programme data will be stored in the OWL file. Map which fields in the ontology correspond to which fields in the UI form." },
    ],
  },
  {
    num: "04",
    title: "Implementation",
    scrum: "Sprints 2–4 — Build & Integrate",
    color: ORANGE,
    duration: "Week 5–10",
    icon: "⚙️",
    description: "Write all the code in three focused sprints, building the knowledge base, matching engine, and frontend, then wiring them together.",
    tasks: [
      { title: "[Sprint 2] Build the OWL Ontology in Owlready2", detail: "Write Python code to define all classes and properties from your design. Populate instances for ≥30 Zambian programmes with their entry requirements, skills and outcomes." },
      { title: "[Sprint 2] Implement the Constraint Satisfaction Filter", detail: "Write a Python function that takes a student's grades and removes any programme they do not qualify for based on the ontology's entry requirements." },
      { title: "[Sprint 2] Build Flask REST API Skeleton", detail: "Create app.py with routes: POST /profile (receives student data as JSON) and GET /recommend (returns ranked programme list as JSON). Test each route with Postman." },
      { title: "[Sprint 3] Implement TF-IDF Cosine Similarity Matching", detail: "Use scikit-learn's TfidfVectorizer to convert student interest text and programme skill descriptions into vectors. Compute cosine similarity scores between student and each programme." },
      { title: "[Sprint 3] Implement Sentence-BERT Matching (Comparison Branch)", detail: "Use the sentence-transformers library to encode the same texts with a pre-trained BERT model. Store results separately for later comparison with TF-IDF scores." },
      { title: "[Sprint 3] Implement TOPSIS Multi-Criteria Ranking", detail: "Write a Python function using NumPy that takes multiple scores (TF-IDF similarity, grade match strength, interest alignment) and ranks programmes using the TOPSIS algorithm to find the best compromise." },
      { title: "[Sprint 3] Build the HTML/Bootstrap Frontend", detail: "Code the student profile form with input fields for each ECZ subject grade (A–F), Holland Code interest sliders (Realistic, Investigative, Artistic, Social, Enterprising, Conventional), and aptitude test score." },
      { title: "[Sprint 4] Connect Frontend to Flask API", detail: "Write JavaScript fetch() calls that send the form data to the Flask /profile endpoint and receive the ranked JSON response. Dynamically render the ranked programme cards on the results page." },
      { title: "[Sprint 4] Build the Explainability Panel", detail: "For each recommended programme, display why it was recommended: which grades matched, which Holland Code interests aligned, and which skills overlap. Pull this from the ontology data." },
      { title: "[Sprint 4] Polish, Validate & Bug Fix", detail: "Test all form inputs with invalid data (empty fields, wrong formats). Fix any API errors. Ensure the UI works on a mobile screen as well as desktop." },
    ],
  },
  {
    num: "05",
    title: "Testing",
    scrum: "Sprint 5 — Evaluation & Benchmarking",
    color: TEAL,
    duration: "Week 11",
    icon: "🧪",
    description: "Rigorously test the system against a synthetic dataset and compare it to a baseline to prove it works.",
    tasks: [
      { title: "Generate Synthetic Student Dataset", detail: "Create ≥50 fictional student profiles with varied grade combinations, Holland Code scores and aptitude results. Include students who qualify for few programmes and some who qualify for many." },
      { title: "Train a Decision-Tree Baseline Classifier", detail: "Use scikit-learn's DecisionTreeClassifier, trained on the synthetic dataset, to recommend programmes. This is your comparison point — it has no ontology or semantic matching." },
      { title: "Run KB-CB-RS on All 50 Profiles", detail: "Feed every synthetic student through your system. Record the top-5 recommended programmes for each student and the scores assigned." },
      { title: "Compute Precision and Recall", detail: "Define a ground truth (correct programmes for each profile based on rules). Precision = how many recommended programmes are correct. Recall = how many correct programmes were captured in the top-5." },
      { title: "Compute Mean Reciprocal Rank (MRR)", detail: "For each student, check what rank position the first correct programme appeared. Average the reciprocal of those ranks across all 50 students. Higher MRR = correct answer appears higher in the list." },
      { title: "Compare TF-IDF vs Sentence-BERT", detail: "Run the same 50 profiles through the Sentence-BERT matching branch. Compare Precision, Recall and MRR between the two approaches in a results table." },
      { title: "Unit Test Each Module", detail: "Write Python unit tests (using unittest or pytest) for the constraint filter, TF-IDF function, TOPSIS function and each API endpoint. Each test should confirm the output is correct for a known input." },
    ],
  },
  {
    num: "06",
    title: "Deployment & Documentation",
    scrum: "Sprint 5 End — Wrap-Up",
    color: "#e879f9",
    duration: "Week 12",
    icon: "📦",
    description: "Package the prototype, write all documentation and present findings for academic submission.",
    tasks: [
      { title: "Write a README File", detail: "Step-by-step instructions for how to install Python, install all libraries (pip install -r requirements.txt), and run the Flask server locally. Anyone should be able to run it from scratch." },
      { title: "Write the Technical Documentation", detail: "Document every API endpoint (URL, method, input format, output format). Document each function with docstrings explaining its purpose, parameters and return values." },
      { title: "Write the Evaluation Report", detail: "Present your Precision, Recall, MRR results in tables and charts. Discuss what the numbers mean and why your system performed as it did compared to the baseline." },
      { title: "Record a System Demo Video", detail: "Record a short screen-capture video (5–10 min) showing a student completing the form and receiving recommendations. Narrate each step." },
      { title: "Package the Submission", detail: "Create a ZIP or GitHub repository containing: all source code, the OWL ontology file, synthetic dataset, requirements.txt, README, and the written project report." },
      { title: "Final Sprint Retrospective", detail: "As a team, reflect on what went well, what was difficult, and what you would do differently. Document lessons learned for the project report's conclusion section." },
    ],
  },
];

// ── SECTION 2: REQUIREMENTS ─────────────────────────────────────────────────
const stakeholders = [
  {
    name: "Prospective University Students",
    role: "Primary End Users",
    color: ACCENT,
    interest: "Want accurate, personalised programme recommendations that match their grades and interests.",
    contribution: "Provide insight into what information they currently use to choose programmes, what confuses them, and what a helpful system would look like.",
    methods: ["Surveys (Holland Code instrument)", "Questionnaires about current decision process", "Prototype usability walkthroughs"],
  },
  {
    name: "University Admissions Officers",
    role: "Domain Experts",
    color: BLUE,
    interest: "Want the system to accurately reflect real entry requirements and not mislead students.",
    contribution: "Validate that the entry requirements in the ontology are accurate. Clarify edge cases (e.g. mature entry, bridging courses).",
    methods: ["Semi-structured interviews", "Document review of admissions handbooks", "Email Q&A sessions"],
  },
  {
    name: "Secondary School Guidance Counsellors",
    role: "Subject Matter Experts",
    color: ORANGE,
    interest: "Want a tool that helps students make informed decisions without replacing counsellor roles.",
    contribution: "Explain how students currently choose programmes, what factors matter most, and how psychometric instruments are used in schools.",
    methods: ["Focus groups", "Interviews", "Review of existing guidance materials"],
  },
  {
    name: "HEA & TEVETA (Regulatory Bodies)",
    role: "Data & Policy Providers",
    color: PURPLE,
    interest: "Ensure the system reflects official, accredited programme information.",
    contribution: "Provide the official programme catalogues, entry requirements, skill frameworks and graduate employment outcome data used in the knowledge base.",
    methods: ["Document analysis of official publications", "Formal written requests for data", "Review of regulatory frameworks"],
  },
  {
    name: "Project Supervisor / Academic Panel",
    role: "Evaluators & Advisors",
    color: TEAL,
    interest: "Ensure the project meets academic standards and research objectives.",
    contribution: "Validate research questions, approve methodology, review documentation and sign off on requirements before development starts.",
    methods: ["Regular supervision meetings", "Written feedback on deliverables", "Milestone reviews"],
  },
];

const elicitationMethods = [
  {
    method: "Document Analysis",
    icon: "📄",
    color: ACCENT,
    when: "First — before any interviews",
    howTo: "Download and read all official HEA and TEVETA programme catalogues, university prospectuses and the Zambian secondary school curriculum. Highlight entry requirements, subject combinations, skill descriptions and employment outcomes. Create a spreadsheet summarising the data for ≥30 programmes.",
    output: "Programme Data Spreadsheet ready to populate the ontology.",
  },
  {
    method: "Interviews",
    icon: "🗣️",
    color: BLUE,
    when: "Early — Week 1",
    howTo: "Prepare 8–12 open-ended questions. Interview 2–3 admissions officers and 2 guidance counsellors individually (in person or via Zoom). Ask: 'What makes a student suitable for this programme?' and 'What do students typically struggle to understand about admission?'. Take notes or record with permission.",
    output: "Transcript of key insights. Use to refine functional requirements.",
  },
  {
    method: "Questionnaire / Survey",
    icon: "📝",
    color: ORANGE,
    when: "Early — Week 1–2",
    howTo: "Create a Google Form with closed and Likert-scale questions targeting 10–20 Form Five students. Ask about their current process for choosing programmes, which factors they consider most important, and what information they find hard to access. Analyse results with simple frequency counts.",
    output: "Quantitative data on student needs and priorities.",
  },
  {
    method: "Prototype / Walkthrough",
    icon: "🖥️",
    color: PURPLE,
    when: "Late — after Sprint 4 prototype",
    howTo: "Show 3–5 students a working version of the system. Ask them to complete a task ('find a programme that suits you') without guidance. Observe where they hesitate or make mistakes. Use a think-aloud protocol — ask them to say what they are thinking as they click.",
    output: "Usability issues to fix before final submission. Validates that the UI is intuitive.",
  },
];

const analysisMethod = {
  name: "Structured Analysis using MoSCoW Prioritisation",
  steps: [
    { step: "Collect all raw requirements", detail: "Gather every need mentioned by stakeholders in interviews, surveys and documents. Write each as a single sentence without jargon." },
    { step: "Remove duplicates and conflicts", detail: "Group similar requirements together. If two stakeholders contradict each other (e.g. one wants grades only, another wants aptitude too), flag it and resolve with your supervisor." },
    { step: "Classify each requirement", detail: "Label every requirement as Functional (what the system does) or Non-Functional (how well it does it — speed, usability, reliability)." },
    { step: "Apply MoSCoW prioritisation", detail: "Must Have: essential for prototype to work. Should Have: important but not critical. Could Have: nice to include if time allows. Won't Have: explicitly out of scope for this project." },
    { step: "Validate with stakeholders", detail: "Email or meet stakeholders with the prioritised list. Confirm that Must Have items are truly essential and that they agree with what is excluded." },
    { step: "Trace requirements to design", detail: "Create a Traceability Matrix: a table linking each requirement to the design element (UML diagram, ontology class, or UI screen) that satisfies it. This ensures nothing is missed." },
  ],
};

const specFormat = [
  { section: "Introduction", content: "Project title, purpose, intended audience (your markers and supervisor), and a brief description of the system in plain English." },
  { section: "System Overview", content: "A short paragraph describing what the KB-CB-RS does, who uses it, and the main inputs (student profile) and outputs (ranked programme list)." },
  { section: "Stakeholders", content: "A table listing each stakeholder, their role, and their main interest in the system." },
  { section: "Functional Requirements", content: "A numbered list. Each item: Requirement ID (e.g. FR-01), Description ('The system shall accept Form Five grades for ≥6 ECZ subjects'), Priority (Must/Should/Could), Source (which stakeholder)." },
  { section: "Non-Functional Requirements", content: "Same format as above but for performance, usability, reliability. Example: NFR-01 — The system shall return recommendations within 3 seconds of form submission." },
  { section: "Use Case Descriptions", content: "For each major use case (Submit Profile, View Recommendations): Actor, Precondition, Main Flow (numbered steps), Alternative Flow, Postcondition." },
  { section: "Traceability Matrix", content: "A table with columns: Requirement ID | Design Artefact | Sprint Implemented In | Test Case ID. Shows that every requirement has been designed for, built and tested." },
  { section: "Glossary", content: "Define technical terms (TF-IDF, TOPSIS, KB-CB-RS, Ontology, Holland Code) in plain language so non-technical readers can understand the document." },
];

// ── SECTION 3: TECHNOLOGY & TOOLS ───────────────────────────────────────────
const techCategories = [
  {
    category: "Design & Planning Tools",
    color: ACCENT,
    icon: "📐",
    tools: [
      { name: "draw.io (diagrams.net)", purpose: "Draw all UML diagrams — Use Case, Activity, Class and Component diagrams. Free, runs in the browser, no installation needed.", link: "app.diagrams.net", difficulty: "Easy" },
      { name: "Trello or GitHub Projects", purpose: "Your Scrum board. Create columns for Backlog, In Progress and Done. Add task cards and assign them to Dev A or Dev B.", link: "trello.com", difficulty: "Easy" },
      { name: "Figma (free tier)", purpose: "Design your UI wireframes and mockups before writing any HTML. Drag-and-drop interface — no coding needed for this step.", link: "figma.com", difficulty: "Easy" },
      { name: "Google Docs / Overleaf", purpose: "Write your project report and requirements specification document. Overleaf is best if your institution requires LaTeX formatting.", link: "overleaf.com", difficulty: "Easy" },
    ],
  },
  {
    category: "Frontend Technologies",
    color: BLUE,
    icon: "🌐",
    tools: [
      { name: "HTML5", purpose: "The structure of every web page. You write HTML to create forms, buttons, headings and layouts. Think of it as the skeleton of your UI.", link: "Built into browser", difficulty: "Easy" },
      { name: "CSS3", purpose: "Controls how everything looks — colours, fonts, spacing, and layout. You write CSS rules to style your HTML elements.", link: "Built into browser", difficulty: "Easy" },
      { name: "JavaScript (Vanilla)", purpose: "Makes the page interactive. You use JavaScript to send the student form data to the Flask server (using fetch()) and display the results without reloading the page.", link: "Built into browser", difficulty: "Medium" },
      { name: "Bootstrap 5", purpose: "A free CSS library that gives you ready-made styled components (forms, buttons, cards, navigation bars). Saves hours of CSS writing. Add it with one <link> tag.", link: "getbootstrap.com", difficulty: "Easy" },
    ],
  },
  {
    category: "Backend — Python & Flask",
    color: ORANGE,
    icon: "🐍",
    tools: [
      { name: "Python 3.x", purpose: "The main programming language for your entire backend. It is readable, beginner-friendly and has all the AI/ML libraries you need. Install from python.org.", link: "python.org", difficulty: "Medium" },
      { name: "Flask", purpose: "A lightweight Python web framework. You use it to create the API that your HTML form talks to. Think of it as the 'bridge' between your frontend and your Python ML code.", link: "flask.palletsprojects.com", difficulty: "Medium" },
      { name: "PyCharm Community / VS Code", purpose: "Your code editor. PyCharm is best for Python. VS Code is more flexible for both Python and HTML/CSS/JS. Both are free.", link: "jetbrains.com / code.visualstudio.com", difficulty: "Easy" },
      { name: "Postman", purpose: "A tool for testing your Flask API without the frontend. You send test requests and see the responses. Essential for making sure your API works before connecting the UI.", link: "postman.com", difficulty: "Easy" },
    ],
  },
  {
    category: "Knowledge Base & Ontology",
    color: PURPLE,
    icon: "🧠",
    tools: [
      { name: "Owlready2", purpose: "A Python library for creating and querying OWL ontologies. You define classes like Programme and Student, set their properties, and query which programmes a student qualifies for. Install with pip.", link: "pip install owlready2", difficulty: "Hard" },
      { name: "Protégé (optional)", purpose: "A free desktop tool for visually building and viewing your OWL ontology. Useful for checking that your classes and properties are structured correctly before coding.", link: "protege.stanford.edu", difficulty: "Medium" },
    ],
  },
  {
    category: "Machine Learning Libraries",
    color: TEAL,
    icon: "🤖",
    tools: [
      { name: "scikit-learn", purpose: "The main ML library. You use TfidfVectorizer (converts text to numbers) and cosine_similarity (compares how similar two texts are). Also provides DecisionTreeClassifier for your baseline comparison.", link: "pip install scikit-learn", difficulty: "Medium" },
      { name: "Sentence-Transformers", purpose: "Loads a pre-trained BERT language model that understands the meaning of sentences (not just keywords). Use it to compare student interest descriptions with programme skill descriptions more intelligently.", link: "pip install sentence-transformers", difficulty: "Medium" },
      { name: "NumPy & SciPy", purpose: "NumPy handles matrices and number arrays (essential for TOPSIS calculations). SciPy provides advanced mathematical functions. Both are standard Python data science libraries.", link: "pip install numpy scipy", difficulty: "Medium" },
    ],
  },
  {
    category: "Testing & Evaluation",
    color: "#e879f9",
    icon: "🧪",
    tools: [
      { name: "pytest", purpose: "Write automated tests for your Python functions. You define what the correct output should be, run pytest, and it tells you if your code produces that output. Run it from the terminal.", link: "pip install pytest", difficulty: "Easy" },
      { name: "Pandas", purpose: "Handles your synthetic dataset of 50+ student profiles (stored as a CSV). Lets you load, filter and analyse the data easily in Python.", link: "pip install pandas", difficulty: "Easy" },
      { name: "Matplotlib / Seaborn", purpose: "Creates charts and graphs for your evaluation results. Use them to visualise Precision, Recall and MRR comparisons between your system and the baseline.", link: "pip install matplotlib seaborn", difficulty: "Easy" },
    ],
  },
  {
    category: "Version Control",
    color: "#94a3b8",
    icon: "🔧",
    tools: [
      { name: "Git", purpose: "Tracks every change you make to your code. If something breaks, you can go back to an earlier working version. A must-have safety net for a two-person project.", link: "git-scm.com", difficulty: "Medium" },
      { name: "GitHub", purpose: "An online platform where your Git repository is stored. Both developers push code here. Acts as your shared codebase, backup, and submission package.", link: "github.com", difficulty: "Easy" },
    ],
  },
];

const difficultyColor = { Easy: "#a3e635", Medium: "#fb923c", Hard: "#f87171" };

// ── COMPONENT ───────────────────────────────────────────────────────────────
export default function ProjectDocs() {
  const [activeTab, setActiveTab] = useState("sdlc");
  const [expandedPhase, setExpandedPhase] = useState(0);
  const [expandedStakeholder, setExpandedStakeholder] = useState(null);
  const [expandedElicitation, setExpandedElicitation] = useState(null);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080f0a",
      fontFamily: "'Palatino Linotype', 'Book Antiqua', Georgia, serif",
      color: "#cbd5e1",
    }}>
      {/* Top Header */}
      <div style={{
        background: "linear-gradient(180deg, #0a1f12 0%, #080f0a 100%)",
        borderBottom: "1px solid #1e3a2a",
        padding: "28px 32px 0",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ fontSize: 10, letterSpacing: 4, color: ACCENT, fontFamily: "monospace", marginBottom: 4 }}>
            KB-CB-RS · ZAMBIA · PROJECT DOCUMENTATION
          </div>
          <h1 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 700, color: "#fff" }}>
            Complete Project Guide
          </h1>
          <p style={{ margin: "0 0 20px", fontSize: 12, color: "#475569" }}>
            SDLC Phases · Requirements Engineering · Technology Stack
          </p>
          {/* Tabs */}
          <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #1e3a2a" }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
                padding: "10px 20px", border: "none", cursor: "pointer",
                background: "transparent",
                borderBottom: activeTab === t.id ? `2px solid ${ACCENT}` : "2px solid transparent",
                color: activeTab === t.id ? ACCENT : "#475569",
                fontSize: 11, fontFamily: "monospace", letterSpacing: 1,
                transition: "all 0.2s", whiteSpace: "nowrap",
              }}>
                {t.icon} {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "32px 32px 80px" }}>

        {/* ── TAB 1: SDLC ── */}
        {activeTab === "sdlc" && (
          <div>
            <div style={{ marginBottom: 28 }}>
              <h2 style={{ color: "#fff", fontSize: 18, margin: "0 0 8px" }}>SDLC with Scrum Methodology</h2>
              <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.8, maxWidth: 700 }}>
                The project follows the Software Development Life Cycle (SDLC) structured into 6 phases.
                Each phase maps to one or more Scrum sprints, giving you both a clear academic framework and
                an agile delivery structure. Click each phase to expand its detailed tasks.
              </p>
            </div>

            {/* Phase timeline line */}
            <div style={{ display: "flex", gap: 0, marginBottom: 28, overflowX: "auto", paddingBottom: 4 }}>
              {phases.map((p, i) => (
                <div key={p.num} style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                  <div
                    onClick={() => setExpandedPhase(expandedPhase === i ? -1 : i)}
                    style={{
                      padding: "6px 14px", borderRadius: 20, fontSize: 11,
                      background: expandedPhase === i ? p.color + "33" : "#0f1a14",
                      color: expandedPhase === i ? p.color : "#475569",
                      border: `1px solid ${expandedPhase === i ? p.color : "#1e3a2a"}`,
                      cursor: "pointer", fontFamily: "monospace", transition: "all 0.2s", whiteSpace: "nowrap",
                    }}>{p.num} {p.title}</div>
                  {i < phases.length - 1 && <div style={{ width: 16, height: 1, background: "#1e3a2a", flexShrink: 0 }} />}
                </div>
              ))}
            </div>

            {phases.map((phase, i) => (
              <div key={phase.num} style={{ marginBottom: 12 }}>
                {/* Phase header */}
                <div
                  onClick={() => setExpandedPhase(expandedPhase === i ? -1 : i)}
                  style={{
                    padding: "18px 22px", borderRadius: expandedPhase === i ? "10px 10px 0 0" : 10,
                    background: expandedPhase === i ? `linear-gradient(90deg, ${phase.color}18, #0a1628)` : "#0d1a10",
                    border: `1px solid ${expandedPhase === i ? phase.color + "55" : "#1e3a2a"}`,
                    borderBottom: expandedPhase === i ? "none" : undefined,
                    cursor: "pointer", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap",
                    transition: "all 0.2s",
                  }}
                >
                  <span style={{ fontSize: 24 }}>{phase.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 16, fontWeight: 700, color: phase.color }}>
                        Phase {phase.num}: {phase.title}
                      </span>
                      <span style={{ fontSize: 11, color: "#475569", fontFamily: "monospace" }}>
                        {phase.duration}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: "#64748b", marginTop: 2, fontFamily: "monospace" }}>
                      Scrum: {phase.scrum} · {phase.tasks.length} tasks
                    </div>
                  </div>
                  <span style={{ color: "#475569", fontSize: 18, transition: "transform 0.3s", transform: expandedPhase === i ? "rotate(90deg)" : "none" }}>›</span>
                </div>

                {expandedPhase === i && (
                  <div style={{
                    border: `1px solid ${phase.color}55`, borderTop: "none",
                    borderRadius: "0 0 10px 10px", overflow: "hidden",
                    background: "#090f0b",
                  }}>
                    <div style={{ padding: "16px 22px", background: phase.color + "11", borderBottom: "1px solid #1e3a2a" }}>
                      <p style={{ margin: 0, fontSize: 13, color: "#94a3b8", lineHeight: 1.7 }}>{phase.description}</p>
                    </div>
                    {phase.tasks.map((task, ti) => (
                      <div key={ti} style={{
                        padding: "16px 22px", borderBottom: ti < phase.tasks.length - 1 ? "1px solid #0f1f14" : "none",
                        display: "flex", gap: 16, alignItems: "flex-start",
                      }}>
                        <div style={{
                          width: 24, height: 24, borderRadius: 6, background: phase.color + "22",
                          border: `1px solid ${phase.color}44`, display: "flex", alignItems: "center",
                          justifyContent: "center", fontSize: 10, color: phase.color, fontFamily: "monospace",
                          flexShrink: 0, marginTop: 2, fontWeight: 700,
                        }}>{String(ti + 1).padStart(2, "0")}</div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 700, color: "#e2e8f0", marginBottom: 4 }}>{task.title}</div>
                          <div style={{ fontSize: 12, color: "#64748b", lineHeight: 1.7 }}>{task.detail}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── TAB 2: REQUIREMENTS ── */}
        {activeTab === "requirements" && (
          <div>
            <h2 style={{ color: "#fff", fontSize: 18, margin: "0 0 8px" }}>Requirements Engineering</h2>
            <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.8, marginBottom: 28, maxWidth: 700 }}>
              Requirements engineering defines what your system must do before you build it.
              It involves identifying who provides requirements (stakeholders), how to collect them (elicitation),
              how to analyse them, and how to document them formally (specification).
            </p>

            {/* Stakeholders */}
            <div style={{ marginBottom: 36 }}>
              <div style={{ fontSize: 11, letterSpacing: 3, color: ACCENT, fontFamily: "monospace", marginBottom: 16 }}>
                2.1 · STAKEHOLDERS
              </div>
              {stakeholders.map((s, i) => (
                <div key={i} style={{ marginBottom: 10 }}>
                  <div
                    onClick={() => setExpandedStakeholder(expandedStakeholder === i ? null : i)}
                    style={{
                      padding: "16px 20px", borderRadius: expandedStakeholder === i ? "8px 8px 0 0" : 8,
                      background: "#0d1a10", border: `1px solid ${expandedStakeholder === i ? s.color + "55" : "#1e3a2a"}`,
                      borderBottom: expandedStakeholder === i ? "none" : undefined,
                      cursor: "pointer", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap",
                      transition: "all 0.2s",
                    }}
                  >
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: s.color, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: s.color }}>{s.name}</span>
                      <span style={{ fontSize: 11, color: "#475569", marginLeft: 12, fontFamily: "monospace" }}>{s.role}</span>
                    </div>
                    <span style={{ color: "#475569", transition: "transform 0.3s", transform: expandedStakeholder === i ? "rotate(90deg)" : "none" }}>›</span>
                  </div>
                  {expandedStakeholder === i && (
                    <div style={{ border: `1px solid ${s.color}44`, borderTop: "none", borderRadius: "0 0 8px 8px", background: "#090f0b", padding: "16px 20px" }}>
                      <div style={{ marginBottom: 12 }}>
                        <div style={{ fontSize: 10, color: s.color, fontFamily: "monospace", letterSpacing: 2, marginBottom: 4 }}>THEIR INTEREST</div>
                        <p style={{ margin: 0, fontSize: 13, color: "#94a3b8", lineHeight: 1.7 }}>{s.interest}</p>
                      </div>
                      <div style={{ marginBottom: 12 }}>
                        <div style={{ fontSize: 10, color: s.color, fontFamily: "monospace", letterSpacing: 2, marginBottom: 4 }}>WHAT THEY CONTRIBUTE</div>
                        <p style={{ margin: 0, fontSize: 13, color: "#94a3b8", lineHeight: 1.7 }}>{s.contribution}</p>
                      </div>
                      <div>
                        <div style={{ fontSize: 10, color: s.color, fontFamily: "monospace", letterSpacing: 2, marginBottom: 8 }}>ELICITATION METHODS TO USE WITH THEM</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                          {s.methods.map((m, mi) => (
                            <span key={mi} style={{
                              padding: "4px 12px", borderRadius: 12, fontSize: 11,
                              background: s.color + "18", color: s.color, border: `1px solid ${s.color}33`,
                            }}>{m}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Elicitation Methods */}
            <div style={{ marginBottom: 36 }}>
              <div style={{ fontSize: 11, letterSpacing: 3, color: BLUE, fontFamily: "monospace", marginBottom: 16 }}>
                2.2 · ELICITATION METHODS
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
                {elicitationMethods.map((e, i) => (
                  <div key={i}
                    onClick={() => setExpandedElicitation(expandedElicitation === i ? null : i)}
                    style={{
                      padding: "18px", borderRadius: 10,
                      background: "#0d1a10", border: `1px solid ${expandedElicitation === i ? e.color + "66" : "#1e3a2a"}`,
                      cursor: "pointer", transition: "all 0.2s",
                    }}>
                    <div style={{ fontSize: 24, marginBottom: 8 }}>{e.icon}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: e.color, marginBottom: 4 }}>{e.method}</div>
                    <div style={{ fontSize: 11, color: "#475569", fontFamily: "monospace", marginBottom: expandedElicitation === i ? 12 : 0 }}>
                      Use: {e.when}
                    </div>
                    {expandedElicitation === i && (
                      <>
                        <div style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.8, marginBottom: 12, borderTop: `1px solid ${e.color}22`, paddingTop: 12 }}>
                          <strong style={{ color: e.color, fontSize: 10, fontFamily: "monospace", letterSpacing: 1 }}>HOW TO DO IT · </strong>
                          {e.howTo}
                        </div>
                        <div style={{ fontSize: 11, color: e.color, fontFamily: "monospace", background: e.color + "11", padding: "8px 12px", borderRadius: 6 }}>
                          OUTPUT: {e.output}
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Analysis Method */}
            <div style={{ marginBottom: 36 }}>
              <div style={{ fontSize: 11, letterSpacing: 3, color: ORANGE, fontFamily: "monospace", marginBottom: 16 }}>
                2.3 · REQUIREMENTS ANALYSIS METHOD
              </div>
              <div style={{ padding: "22px", borderRadius: 10, background: "#0d1a10", border: `1px solid ${ORANGE}44` }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: ORANGE, marginBottom: 8 }}>{analysisMethod.name}</div>
                <p style={{ fontSize: 13, color: "#64748b", marginBottom: 20, lineHeight: 1.7 }}>
                  After collecting raw requirements from all stakeholders, follow these 6 steps to turn them into a clean, prioritised, conflict-free requirements list.
                </p>
                {analysisMethod.steps.map((s, i) => (
                  <div key={i} style={{ display: "flex", gap: 16, marginBottom: 16, alignItems: "flex-start" }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: 6, background: ORANGE + "22",
                      border: `1px solid ${ORANGE}44`, display: "flex", alignItems: "center",
                      justifyContent: "center", fontSize: 11, color: ORANGE, fontFamily: "monospace",
                      flexShrink: 0, fontWeight: 700,
                    }}>{i + 1}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#e2e8f0", marginBottom: 4 }}>{s.step}</div>
                      <div style={{ fontSize: 12, color: "#64748b", lineHeight: 1.7 }}>{s.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Specification */}
            <div>
              <div style={{ fontSize: 11, letterSpacing: 3, color: PURPLE, fontFamily: "monospace", marginBottom: 16 }}>
                2.4 · REQUIREMENTS SPECIFICATION (SRS DOCUMENT STRUCTURE)
              </div>
              <p style={{ fontSize: 13, color: "#64748b", marginBottom: 16, lineHeight: 1.7 }}>
                The Software Requirements Specification (SRS) is the formal document that records all requirements.
                Structure it as follows. Write it in a Google Doc or Word document and share it with your supervisor for approval before Sprint 1.
              </p>
              <div style={{ display: "grid", gap: 10 }}>
                {specFormat.map((s, i) => (
                  <div key={i} style={{
                    padding: "14px 18px", borderRadius: 8, background: "#0d1a10",
                    border: "1px solid #1e3a2a", display: "flex", gap: 16, alignItems: "flex-start",
                  }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: 6, background: PURPLE + "22",
                      border: `1px solid ${PURPLE}44`, display: "flex", alignItems: "center",
                      justifyContent: "center", fontSize: 11, color: PURPLE, fontFamily: "monospace",
                      flexShrink: 0, fontWeight: 700,
                    }}>§{i + 1}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: PURPLE, marginBottom: 4 }}>{s.section}</div>
                      <div style={{ fontSize: 12, color: "#64748b", lineHeight: 1.7 }}>{s.content}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 3: TECH STACK ── */}
        {activeTab === "tech" && (
          <div>
            <h2 style={{ color: "#fff", fontSize: 18, margin: "0 0 8px" }}>Technology & Tools — Plain English Guide</h2>
            <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.8, marginBottom: 8, maxWidth: 700 }}>
              Every tool is explained in plain terms — what it is, why you need it, and how hard it is to learn.
              Install difficulty: <span style={{ color: "#a3e635" }}>Easy</span> = up and running in minutes,{" "}
              <span style={{ color: "#fb923c" }}>Medium</span> = takes an afternoon to learn,{" "}
              <span style={{ color: "#f87171" }}>Hard</span> = needs dedicated study time.
            </p>

            {/* Installation order tip */}
            <div style={{ padding: "14px 18px", borderRadius: 8, background: "#0d2b1a", border: "1px solid #a3e63533", marginBottom: 28, fontSize: 12, color: "#94a3b8", lineHeight: 1.8 }}>
              <span style={{ color: ACCENT, fontFamily: "monospace", letterSpacing: 1 }}>INSTALLATION ORDER · </span>
              Python 3 → pip → Flask → scikit-learn → sentence-transformers → owlready2 → numpy/scipy/pandas → pytest → VS Code or PyCharm → Git → GitHub account.
              Install everything into a virtual environment: <code style={{ color: ACCENT, background: "#0a1a0a", padding: "2px 6px", borderRadius: 4 }}>python -m venv venv</code> then{" "}
              <code style={{ color: ACCENT, background: "#0a1a0a", padding: "2px 6px", borderRadius: 4 }}>pip install flask scikit-learn sentence-transformers owlready2 numpy scipy pandas matplotlib seaborn pytest</code>
            </div>

            {techCategories.map((cat, ci) => (
              <div key={ci} style={{ marginBottom: 28 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                  <span style={{ fontSize: 20 }}>{cat.icon}</span>
                  <div style={{ fontSize: 11, letterSpacing: 3, color: cat.color, fontFamily: "monospace" }}>
                    {String(ci + 1).padStart(2, "0")} · {cat.category.toUpperCase()}
                  </div>
                  <div style={{ flex: 1, height: 1, background: cat.color + "22" }} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 12 }}>
                  {cat.tools.map((tool, ti) => (
                    <div key={ti} style={{
                      padding: "18px", borderRadius: 10,
                      background: "#0d1a10", border: `1px solid ${cat.color}33`,
                    }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                        <div style={{ fontSize: 14, fontWeight: 700, color: cat.color, lineHeight: 1.3, flex: 1 }}>{tool.name}</div>
                        <span style={{
                          padding: "2px 8px", borderRadius: 8, fontSize: 9,
                          background: difficultyColor[tool.difficulty] + "22",
                          color: difficultyColor[tool.difficulty],
                          fontFamily: "monospace", marginLeft: 8, flexShrink: 0,
                        }}>{tool.difficulty}</span>
                      </div>
                      <p style={{ margin: "0 0 10px", fontSize: 12, color: "#64748b", lineHeight: 1.7 }}>{tool.purpose}</p>
                      <div style={{ fontSize: 10, color: cat.color + "88", fontFamily: "monospace", background: cat.color + "0f", padding: "5px 10px", borderRadius: 5 }}>
                        {tool.link}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Architecture summary */}
            <div style={{ marginTop: 32, padding: "24px", borderRadius: 12, background: "#0a160f", border: "1px solid #1e3a2a" }}>
              <div style={{ fontSize: 11, letterSpacing: 3, color: ACCENT, fontFamily: "monospace", marginBottom: 16 }}>HOW EVERYTHING CONNECTS</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
                {[
                  { label: "Student fills HTML form", arrow: "→", color: BLUE },
                  { label: "JavaScript sends data to Flask API", arrow: "→", color: BLUE },
                  { label: "Flask calls Owlready2 to filter programmes", arrow: "→", color: ORANGE },
                  { label: "scikit-learn computes TF-IDF similarity", arrow: "→", color: TEAL },
                  { label: "NumPy runs TOPSIS ranking", arrow: "→", color: PURPLE },
                  { label: "Flask returns ranked JSON to browser", arrow: "→", color: ACCENT },
                  { label: "JavaScript renders recommendation cards", arrow: "✓", color: ACCENT },
                ].map((step, i) => (
                  <div key={i} style={{
                    padding: "12px 14px", borderRadius: 8, background: "#090f0b",
                    border: `1px solid ${step.color}33`, position: "relative",
                  }}>
                    <div style={{ fontSize: 10, color: step.color, fontFamily: "monospace", marginBottom: 4 }}>STEP {i + 1}</div>
                    <div style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.6 }}>{step.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}