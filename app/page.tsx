"use client";
import { useState } from "react";

export default function Home() {
  const [output, setOutput] = useState<string>("API result will appear here.");
  const handleRun = async () => {
    const input = (document.getElementById("input") as HTMLTextAreaElement).value;
    const res = await fetch("/api/transform", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: input, style: "explain_like_5", targetLanguage: "hi" })
    });
    const data = await res.json();
    setOutput(JSON.stringify(data, null, 2));
  };

  return (
    <section>
      <h2 style={{ marginTop: 0 }}>Try NeuroBridge AI</h2>

      <textarea id="input" placeholder="Paste any text here..." rows={8} style={{ width: "100%", padding: 12, fontSize: 14 }} />

      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <select defaultValue="hi" id="lang" style={{ padding: 8 }}>
          <option value="hi">Hindi</option>
          <option value="en">English</option>
          <option value="es">Spanish</option>
        </select>

        <select defaultValue="explain_like_5" id="style" style={{ padding: 8 }}>
          <option value="explain_like_5">Explain like I'm 5</option>
          <option value="teacher">Teacher</option>
          <option value="interview_prep">Interview Prep</option>
        </select>

        <button onClick={handleRun} style={{ padding: "8px 12px", background: "#111827", color: "#fff", border: "none", borderRadius: 6 }}>
          Transform
        </button>
      </div>

      <pre style={{ whiteSpace: "pre-wrap", background: "#f3f4f6", padding: 12, borderRadius: 8, minHeight: 160, marginTop: 16 }}>{output}</pre>
    </section>
  );
}
