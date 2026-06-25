import { useState, useEffect } from "react";

const team = {
  A: { name: "Dev A", role: "Backend & ML Engineer", color: "#a3e635", bg: "#1a2e1a" },
  B: { name: "Dev B", role: "Frontend & Design Lead", color: "#38bdf8", bg: "#0f1f2e" },
  BOTH: { name: "Both", role: "Shared", color: "#f97316", bg: "#2e1f0f" },
};

const sprints = [
  {
    id: 0,
    title: "Sprint 0",
    subtitle: "Project Setup & Requirements",
    duration: "Week 1–2",
    goal: "Align on architecture, set up environments, finalise scope documentation",
    tasks: [
      { id: "S0-1", title: "Finalise project scope & constraints document", owner: "BOTH", type: "Planning", status: "todo" },
      { id: "S0-2", title: "Research Zambian HEA/TEVETA programme catalogue", owner: "A", type: "Research", status: "todo" },
      { id: "S0-3", title: "Design Holland Code psychometric survey instrument", owner: "B", type: "Design", status: "todo" },
      { id: "S0-4", title: "Set up GitHub repo, Jira/Trello board, folder structure", owner: "BOTH", type: "DevOps", status: "todo" },
      { id: "S0-5", title: "Set up Python venv, install Flask, scikit-learn, Owlready2", owner: "A", type: "DevOps", status: "todo" },
      { id: "S0-6", title: "Bootstrap HTML/CSS scaffolding + responsive layout skeleton", owner: "B", type: "Frontend", status: "todo" },
    ],
  },
  {
    id: 1,
    title: "Sprint 1",
    subtitle: "Student Profiling & Ontology Schema",
    duration: "Week 3–4",
    goal: "Build the student data model and define the OWL ontology class-property-instance schema",
    tasks: [
      { id: "S1-1", title: "Build OWL/RDF ontology schema (classes: Programme, Institution, Skill, EntryReq)", owner: "A", type: "Ontology", status: "todo" },
      { id: "S1-2", title: "Map ≥30 Zambian programmes to entry requirements in ontology", owner: "A", type: "Ontology", status: "todo" },
      { id: "S1-3", title: "Implement student profiling form UI (grades, Holland Code, aptitude)", owner: "B", type: "Frontend", status: "todo" },
      { id: "S1-4", title: "Define student profile JSON schema & validation rules", owner: "B", type: "Backend", status: "todo" },
      { id: "S1-5", title: "Draw UML Use Case & Activity diagrams", owner: "BOTH", type: "Design", status: "todo" },
    ],
  },
  {
    id: 2,
    title: "Sprint 2",
    subtitle: "Knowledge Base & Constraint Engine",
    duration: "Week 5–6",
    goal: "Populate the knowledge base and implement hard-constraint satisfaction filtering",
    tasks: [
      { id: "S2-1", title: "Populate ontology instances: skill alignments & graduate employment outcomes", owner: "A", type: "Ontology", status: "todo" },
      { id: "S2-2", title: "Implement Owlready2 SPARQL constraint satisfaction filter", owner: "A", type: "Backend", status: "todo" },
      { id: "S2-3", title: "Flask REST API: POST /profile endpoint (receives student JSON)", owner: "A", type: "Backend", status: "todo" },
      { id: "S2-4", title: "Build programme listing & detail pages (UI)", owner: "B", type: "Frontend", status: "todo" },
      { id: "S2-5", title: "UML Component & Class diagrams", owner: "B", type: "Design", status: "todo" },
      { id: "S2-6", title: "Sprint 1 retrospective & backlog refinement", owner: "BOTH", type: "Scrum", status: "todo" },
    ],
  },
  {
    id: 3,
    title: "Sprint 3",
    subtitle: "Semantic Matching & TOPSIS Ranking",
    duration: "Week 7–8",
    goal: "Implement TF-IDF cosine similarity, Sentence-BERT comparison and TOPSIS multi-criteria ranking",
    tasks: [
      { id: "S3-1", title: "Implement TF-IDF cosine similarity engine (scikit-learn)", owner: "A", type: "ML", status: "todo" },
      { id: "S3-2", title: "Integrate Sentence-BERT (comparative evaluation branch)", owner: "A", type: "ML", status: "todo" },
      { id: "S3-3", title: "Implement TOPSIS ranking with NumPy/SciPy (multi-criteria weights)", owner: "A", type: "ML", status: "todo" },
      { id: "S3-4", title: "Flask API: GET /recommend endpoint (returns ranked list)", owner: "A", type: "Backend", status: "todo" },
      { id: "S3-5", title: "Build recommendation results page with ranked cards & score display", owner: "B", type: "Frontend", status: "todo" },
      { id: "S3-6", title: "Add explainability panel (why this programme was recommended)", owner: "B", type: "Frontend", status: "todo" },
    ],
  },
  {
    id: 4,
    title: "Sprint 4",
    subtitle: "Full Integration & Prototype Polish",
    duration: "Week 9–10",
    goal: "Wire frontend to Flask API end-to-end and deliver a complete working prototype",
    tasks: [
      { id: "S4-1", title: "Connect frontend form submission to /profile API via fetch/AJAX", owner: "B", type: "Integration", status: "todo" },
      { id: "S4-2", title: "Render ranked recommendations dynamically from API response", owner: "B", type: "Integration", status: "todo" },
      { id: "S4-3", title: "Error handling, loading states, input validation (frontend)", owner: "B", type: "Frontend", status: "todo" },
      { id: "S4-4", title: "API error handling, CORS config, logging", owner: "A", type: "Backend", status: "todo" },
      { id: "S4-5", title: "End-to-end walkthrough test with 5 manual student profiles", owner: "BOTH", type: "Testing", status: "todo" },
      { id: "S4-6", title: "UI polish, responsive fixes, accessibility checks", owner: "B", type: "Frontend", status: "todo" },
    ],
  },
  {
    id: 5,
    title: "Sprint 5",
    subtitle: "Evaluation & Baseline Benchmarking",
    duration: "Week 11–12",
    goal: "Evaluate KB-CB-RS against decision-tree baseline using Precision, Recall and MRR on synthetic dataset",
    tasks: [
      { id: "S5-1", title: "Generate synthetic student profile dataset (≥50 profiles)", owner: "A", type: "Evaluation", status: "todo" },
      { id: "S5-2", title: "Train Decision-Tree baseline classifier (scikit-learn)", owner: "A", type: "ML", status: "todo" },
      { id: "S5-3", title: "Compute Precision, Recall, MRR for KB-CB-RS vs baseline", owner: "A", type: "Evaluation", status: "todo" },
      { id: "S5-4", title: "TF-IDF vs Sentence-BERT comparative analysis report", owner: "A", type: "Evaluation", status: "todo" },
      { id: "S5-5", title: "Build evaluation results summary page / dashboard in UI", owner: "B", type: "Frontend", status: "todo" },
      { id: "S5-6", title: "Final documentation, README, submission package", owner: "BOTH", type: "Docs", status: "todo" },
    ],
  },
];

const typeColors = {
  Planning: "#8b5cf6",
  Research: "#06b6d4",
  Design: "#ec4899",
  DevOps: "#64748b",
  Frontend: "#38bdf8",
  Backend: "#a3e635",
  Ontology: "#f59e0b",
  ML: "#ef4444",
  Integration: "#14b8a6",
  Testing: "#f97316",
  Evaluation: "#a78bfa",
  Scrum: "#6b7280",
  Docs: "#84cc16",
};

export default function ScrumRoadmap() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [expandedSprint, setExpandedSprint] = useState(0);
  const [taskStates, setTaskStates] = useState(() => {
    try {
      const saved = localStorage.getItem("scrumTaskStates");
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    const s = {};
    sprints.forEach(sp => sp.tasks.forEach(t => { s[t.id] = "todo"; }));
    return s;
  });

  useEffect(() => {
    localStorage.setItem("scrumTaskStates", JSON.stringify(taskStates));
  }, [taskStates]);

  const statuses = ["todo", "in-progress", "done"];
  const statusLabels = { todo: "To Do", "in-progress": "In Progress", done: "Done ✓" };
  const statusColors = { todo: "#475569", "in-progress": "#f59e0b", done: "#a3e635" };

  const cycleStatus = (id) => {
    setTaskStates(prev => {
      const cur = prev[id];
      const next = statuses[(statuses.indexOf(cur) + 1) % statuses.length];
      return { ...prev, [id]: next };
    });
  };

  const filtered = activeFilter === "ALL"
    ? sprints
    : sprints.map(sp => ({ ...sp, tasks: sp.tasks.filter(t => t.owner === activeFilter) }));

  const totalTasks = Object.keys(taskStates).length;
  const doneTasks = Object.values(taskStates).filter(s => s === "done").length;
  const inProgressTasks = Object.values(taskStates).filter(s => s === "in-progress").length;
  const progress = Math.round((doneTasks / totalTasks) * 100);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0d1f17 0%, #0f1a2e 50%, #0d1f17 100%)",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#e2e8f0",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(90deg, #0d2b1a 0%, #0a1628 100%)",
        borderBottom: "2px solid #a3e635",
        padding: "32px 40px 24px",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ fontSize: 11, letterSpacing: 4, color: "#a3e635", textTransform: "uppercase", marginBottom: 6, fontFamily: "monospace" }}>
                KB-CB-RS · ZAMBIA · SCRUM PLAN
              </div>
              <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, color: "#fff", letterSpacing: -0.5 }}>
                Development Pathway
              </h1>
              <p style={{ margin: "4px 0 0", fontSize: 13, color: "#94a3b8" }}>
                Requirements Gathering → Working Prototype · 12 Weeks · 2 Developers
              </p>
            </div>
            {/* Progress */}
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: "#64748b", fontFamily: "monospace", letterSpacing: 2, marginBottom: 8 }}>OVERALL PROGRESS</div>
              <div style={{ display: "flex", gap: 16, alignItems: "center", justifyContent: "flex-end" }}>
                {[{ label: "Done", val: doneTasks, color: "#a3e635" }, { label: "Active", val: inProgressTasks, color: "#f59e0b" }, { label: "Total", val: totalTasks, color: "#64748b" }].map(s => (
                  <div key={s.label} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color: s.color }}>{s.val}</div>
                    <div style={{ fontSize: 10, color: "#64748b", letterSpacing: 1 }}>{s.label.toUpperCase()}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 10, height: 6, width: 200, background: "#1e3a2a", borderRadius: 3, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, #a3e635, #38bdf8)", borderRadius: 3, transition: "width 0.5s" }} />
              </div>
              <div style={{ fontSize: 10, color: "#a3e635", marginTop: 4, fontFamily: "monospace" }}>{progress}% complete · click tasks to advance status</div>
            </div>
          </div>

          {/* Team Filters */}
          <div style={{ display: "flex", gap: 10, marginTop: 20, flexWrap: "wrap" }}>
            {["ALL", "A", "B", "BOTH"].map(f => (
              <button key={f} onClick={() => setActiveFilter(f)} style={{
                padding: "6px 18px", borderRadius: 20, border: "1px solid",
                borderColor: activeFilter === f ? (f === "ALL" ? "#a3e635" : team[f]?.color || "#a3e635") : "#2d3748",
                background: activeFilter === f ? (f === "ALL" ? "#1a3a1a" : team[f]?.bg || "#1a3a1a") : "transparent",
                color: activeFilter === f ? (f === "ALL" ? "#a3e635" : team[f]?.color || "#a3e635") : "#64748b",
                cursor: "pointer", fontSize: 12, fontFamily: "monospace", letterSpacing: 1, transition: "all 0.2s",
              }}>
                {f === "ALL" ? "ALL TASKS" : f === "BOTH" ? "⚡ SHARED" : `${team[f].name} · ${team[f].role}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "16px 40px 0" }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {Object.entries(typeColors).map(([type, color]) => (
            <span key={type} style={{
              padding: "2px 10px", borderRadius: 10, fontSize: 10,
              background: color + "22", color: color, border: `1px solid ${color}44`,
              fontFamily: "monospace", letterSpacing: 0.5,
            }}>{type}</span>
          ))}
        </div>
      </div>

      {/* Sprints */}
      <div style={{ maxWidth: 1100, margin: "20px auto", padding: "0 40px 60px" }}>
        {filtered.map((sprint) => {
          const isOpen = expandedSprint === sprint.id;
          const sprintDone = sprint.tasks.filter(t => taskStates[t.id] === "done").length;
          const sprintPct = sprint.tasks.length > 0 ? Math.round((sprintDone / sprint.tasks.length) * 100) : 0;

          return (
            <div key={sprint.id} style={{
              marginBottom: 16,
              border: "1px solid",
              borderColor: isOpen ? "#a3e63544" : "#1e3a2a",
              borderRadius: 12,
              overflow: "hidden",
              transition: "border-color 0.3s",
            }}>
              {/* Sprint Header */}
              <div
                onClick={() => setExpandedSprint(isOpen ? -1 : sprint.id)}
                style={{
                  padding: "18px 24px",
                  background: isOpen
                    ? "linear-gradient(90deg, #0d2b1a 0%, #0a1628 100%)"
                    : "#0d1a12",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  flexWrap: "wrap",
                }}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 8,
                  background: isOpen ? "#a3e635" : "#1e3a2a",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18, fontWeight: 700,
                  color: isOpen ? "#0d1f17" : "#a3e635",
                  flexShrink: 0, transition: "all 0.3s",
                }}>
                  {sprint.id}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                    <span style={{ fontSize: 16, fontWeight: 700, color: isOpen ? "#a3e635" : "#e2e8f0" }}>
                      {sprint.title}
                    </span>
                    <span style={{ fontSize: 13, color: "#94a3b8" }}>{sprint.subtitle}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "#475569", marginTop: 2, fontFamily: "monospace" }}>
                    {sprint.duration} · {sprint.tasks.length} tasks · {sprintPct}% done
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <div style={{ width: 80, height: 4, background: "#1e3a2a", borderRadius: 2 }}>
                    <div style={{ width: `${sprintPct}%`, height: "100%", background: "#a3e635", borderRadius: 2, transition: "width 0.4s" }} />
                  </div>
                  <span style={{ fontSize: 20, color: "#475569", transition: "transform 0.3s", transform: isOpen ? "rotate(90deg)" : "rotate(0)" }}>›</span>
                </div>
              </div>

              {/* Sprint Goal */}
              {isOpen && (
                <div style={{ padding: "12px 24px", background: "#091408", borderBottom: "1px solid #1e3a2a" }}>
                  <span style={{ fontSize: 11, color: "#a3e635", fontFamily: "monospace", letterSpacing: 2 }}>SPRINT GOAL · </span>
                  <span style={{ fontSize: 13, color: "#94a3b8" }}>{sprint.goal}</span>
                </div>
              )}

              {/* Tasks */}
              {isOpen && (
                <div style={{ padding: "16px 24px", background: "#0a160f", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
                  {sprint.tasks.map(task => {
                    const owner = team[task.owner];
                    const status = taskStates[task.id];
                    return (
                      <div
                        key={task.id}
                        onClick={() => cycleStatus(task.id)}
                        style={{
                          padding: "14px 16px",
                          borderRadius: 8,
                          background: status === "done" ? "#0d2b1a" : status === "in-progress" ? "#1a1a0a" : "#0f1a14",
                          border: "1px solid",
                          borderColor: status === "done" ? "#a3e63544" : status === "in-progress" ? "#f59e0b44" : "#1e3a2a",
                          cursor: "pointer",
                          transition: "all 0.2s",
                          opacity: status === "done" ? 0.8 : 1,
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                          <span style={{
                            padding: "2px 8px", borderRadius: 6, fontSize: 10,
                            background: typeColors[task.type] + "22",
                            color: typeColors[task.type],
                            border: `1px solid ${typeColors[task.type]}33`,
                            fontFamily: "monospace",
                          }}>{task.type}</span>
                          <span style={{
                            padding: "2px 8px", borderRadius: 6, fontSize: 10,
                            background: statusColors[status] + "22",
                            color: statusColors[status],
                            border: `1px solid ${statusColors[status]}44`,
                            fontFamily: "monospace",
                          }}>{statusLabels[status]}</span>
                        </div>
                        <p style={{
                          margin: "0 0 10px", fontSize: 13, lineHeight: 1.5,
                          color: status === "done" ? "#64748b" : "#cbd5e1",
                          textDecoration: status === "done" ? "line-through" : "none",
                        }}>
                          {task.title}
                        </p>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{
                            width: 8, height: 8, borderRadius: "50%",
                            background: owner.color, flexShrink: 0,
                          }} />
                          <span style={{ fontSize: 11, color: owner.color, fontFamily: "monospace" }}>
                            {owner.name}
                          </span>
                          <span style={{ fontSize: 10, color: "#475569" }}>· {owner.role}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* Summary Table */}
        <div style={{
          marginTop: 32, padding: "24px", borderRadius: 12,
          background: "#0a160f", border: "1px solid #1e3a2a",
        }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: "#a3e635", fontFamily: "monospace", marginBottom: 16 }}>TASK SPLIT SUMMARY</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {["A", "B", "BOTH"].map(owner => {
              const t = team[owner];
              const count = sprints.flatMap(s => s.tasks).filter(tk => tk.owner === owner).length;
              return (
                <div key={owner} style={{
                  padding: "16px", borderRadius: 8,
                  background: t.bg, border: `1px solid ${t.color}33`,
                }}>
                  <div style={{ fontSize: 13, color: t.color, fontWeight: 700, marginBottom: 4 }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: "#64748b", marginBottom: 12 }}>{t.role}</div>
                  <div style={{ fontSize: 28, fontWeight: 700, color: t.color }}>{count}</div>
                  <div style={{ fontSize: 11, color: "#64748b" }}>tasks assigned</div>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 16, padding: 16, background: "#0d1f17", borderRadius: 8, fontSize: 12, color: "#64748b", lineHeight: 1.8, fontFamily: "monospace" }}>
            <span style={{ color: "#a3e635" }}>Dev A</span> owns the full ML/backend stack — ontology, TF-IDF, TOPSIS, Flask APIs, evaluation.{" "}
            <span style={{ color: "#38bdf8" }}>Dev B</span> owns the frontend, UI/UX, student profiling form, and UML diagrams.{" "}
            <span style={{ color: "#f97316" }}>Shared tasks</span> include planning, integration testing, and final documentation.
            <br /><br />
            <span style={{ color: "#475569" }}>Sprint cadence: 2 weeks · Daily standups recommended · Click any task card to cycle its status.</span>
          </div>
        </div>
      </div>
    </div>
  );
}