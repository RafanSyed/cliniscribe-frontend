"use client";

import { useState } from "react";

type GenerateNoteResponse = {
  note?: string;
  error?: string;
};

const API_BASE_URL = "http://localhost:5000";

export default function HomePage() {
  const [transcript, setTranscript] = useState<string>("");
  const [note, setNote] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleGenerate = async () => {
    if (!transcript.trim()) return;

    setLoading(true);
    setError("");
    setNote("");

    try {
      const res = await fetch(`${API_BASE_URL}/api/generate-note`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ transcript }),
      });

      const data: GenerateNoteResponse = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      if (data.note) {
        setNote(data.note);
      } else {
        setError("No note returned from server.");
      }
    } catch (err) {
      console.error(err);
      setError("Could not reach the server.");
    } finally {
      setLoading(false);
    }
  };

  const handleFillExample = () => {
    setTranscript(
      [
        "Doctor: Hi, what brings you in today?",
        "Patient: I've been having chest pain when I walk up the stairs.",
        "Doctor: When did that start?",
        "Patient: About three days ago. It comes and goes.",
        "Doctor: Any shortness of breath, dizziness, or nausea?",
        "Patient: A bit of shortness of breath but no dizziness or nausea."
      ].join("\n")
    );
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-slate-800 bg-slate-950/90">
        <div className="px-5 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-sky-500 flex items-center justify-center text-xs font-bold">
              CS
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight">
                CliniScribe AI
              </p>
              <p className="text-[11px] text-slate-400">
                Clinical note assistant
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 text-sm space-y-1">
          <button className="w-full text-left px-3 py-2 rounded-xl bg-slate-900 text-slate-100 font-medium">
            Notes
          </button>
          <button className="w-full text-left px-3 py-2 rounded-xl text-slate-400 hover:bg-slate-900/60 transition">
            Patients (soon)
          </button>
          <button className="w-full text-left px-3 py-2 rounded-xl text-slate-400 hover:bg-slate-900/60 transition">
            Wound images (soon)
          </button>
        </nav>

        <div className="px-4 pb-4 text-[11px] text-slate-500">
          Prototype • Local only
        </div>
      </aside>

      {/* Main content */}
      <section className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur flex items-center justify-between px-4 md:px-6 py-3">
          <div>
            <h1 className="text-base md:text-lg font-semibold tracking-tight">
              Clinical Note Workspace
            </h1>
            <p className="text-xs md:text-sm text-slate-400">
              Paste a transcript, generate a structured note using AI.
            </p>
          </div>
        </header>

        {/* Body */}
        <div className="flex-1 p-4 md:p-6">
          <div className="grid gap-4 lg:gap-6 lg:grid-cols-2 items-start">
            {/* Transcript input */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl shadow-lg p-4 md:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-slate-100">
                    Consultation Transcript
                  </h2>
                  <p className="text-xs text-slate-400">
                    Paste or type the doctor–patient conversation.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleFillExample}
                  className="text-xs px-3 py-1.5 rounded-full border border-slate-700 hover:border-sky-500 hover:text-sky-300 transition"
                >
                  Use example
                </button>
              </div>

              <textarea
                className="mt-1 w-full h-64 md:h-72 text-sm bg-slate-950/70 border border-slate-700 rounded-xl p-3 outline-none resize-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                placeholder="Doctor: Good afternoon, what brings you in today?&#10;Patient: ..."
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
              />

              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] text-slate-500">
                  Text is sent to your local backend, which calls Gemini.
                </p>

                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={loading || !transcript.trim()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:bg-sky-700/40 disabled:cursor-not-allowed text-xs md:text-sm font-medium transition"
                >
                  {loading && (
                    <span className="h-3 w-3 rounded-full border-2 border-slate-900 border-t-transparent animate-spin" />
                  )}
                  {loading ? "Generating..." : "Generate Clinical Note"}
                </button>
              </div>
            </div>

            {/* Note output */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl shadow-lg p-4 md:p-5 space-y-3">
              <h2 className="text-sm font-semibold text-slate-100">
                AI-Generated Clinical Note
              </h2>
              <p className="text-xs text-slate-400">
                The model should structure this into sections like Subjective,
                Objective, Assessment, and Plan.
              </p>

              {error && (
                <p className="text-xs text-red-400 bg-red-900/30 border border-red-800 rounded-xl px-3 py-2">
                  {error}
                </p>
              )}

              <div className="min-h-[180px] md:min-h-[220px] whitespace-pre-wrap text-sm bg-slate-950/70 border border-slate-700 rounded-xl p-3">
                {note || (
                  <span className="text-slate-500">
                    Generated notes will appear here after you click{" "}
                    <span className="font-semibold">Generate Clinical Note</span>.
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
