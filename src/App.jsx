import { useState } from "react";
import ScrumRoadmap from "./ScrumRoadmap";
import ProjectDocumentation from "./ProjectDocumentation";

export default function App() {
  const [page, setPage] = useState("docs");

  return (
    <div>
      <div style={{ display: "flex", gap: 12, padding: "12px 20px", background: "#060d08", borderBottom: "1px solid #1e3a2a" }}>
        <button
          onClick={() => setPage("docs")}
          style={{
            padding: "8px 20px", borderRadius: 20, border: "1px solid",
            borderColor: page === "docs" ? "#a3e635" : "#1e3a2a",
            background: page === "docs" ? "#1a3a1a" : "transparent",
            color: page === "docs" ? "#a3e635" : "#475569",
            cursor: "pointer", fontSize: 12, fontFamily: "monospace"
          }}>
          📋 Project Docs
        </button>
        <button
          onClick={() => setPage("scrum")}
          style={{
            padding: "8px 20px", borderRadius: 20, border: "1px solid",
            borderColor: page === "scrum" ? "#a3e635" : "#1e3a2a",
            background: page === "scrum" ? "#1a3a1a" : "transparent",
            color: page === "scrum" ? "#a3e635" : "#475569",
            cursor: "pointer", fontSize: 12, fontFamily: "monospace"
          }}>
          🗂 Scrum Board
        </button>
      </div>

      {page === "docs" && <ProjectDocumentation />}
      {page === "scrum" && <ScrumRoadmap />}
    </div>
  );
}