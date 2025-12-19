"use client";

import { useState } from "react";
import BlurText from "@/components/BlurText";
import MagnetLines from "@/components/MagnetLines";

export default function HomePage() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const askGemini = async () => {
    if (!input) return;

    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("/api/gemini", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: input }),
      });

      const data = await res.json();
      setResponse(data.result);
    } catch (err) {
      setResponse("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: "40px", maxWidth: "600px" }}>
      <h1>
        <BlurText text="Gemini 2.0 Flash Demo" />
      </h1>

      <textarea
        placeholder="Ask Gemini something..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          width: "100%",
          height: "100px",
          marginTop: "20px",
          padding: "10px",
        }}
      />

      <button
        onClick={askGemini}
        disabled={loading}
        style={{
          marginTop: "10px",
          padding: "10px 16px",
          cursor: "pointer",
        }}
      >
        {loading ? "Thinking..." : "Ask Gemini"}
      </button>

      {response && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            border: "1px solid #ddd",
            borderRadius: "6px",
          }}
        >
          <strong>Response:</strong>
          <p>{response}</p>
        </div>
      )}

      <section style={{ marginTop: "60px" }}>
        <MagnetLines />
      </section>
    </main>
  );
}
