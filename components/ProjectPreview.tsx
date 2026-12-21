"use client";

import { useState } from "react";

const courses = {
  Python: ["Values and types", "Loops and lists", "Build a quiz"],
  SQL: ["Select rows", "Group results", "Join two tables"],
  React: ["Components", "Props and state", "Build a counter"],
};
const picks = {
  Photography: ["Camera sling", "Compact tripod", "Lens cleaning kit"],
  Running: ["Trail shoes", "Running belt", "Lightweight socks"],
  Music: ["Studio headphones", "USB microphone", "Headphone stand"],
};

export default function ProjectPreview({ id }: { id: number }) {
  const [selection, setSelection] = useState(0);
  const [chapters, setChapters] = useState(3);
  const course = id === 2;
  const entries = Object.entries(course ? courses : picks);

  if (id === 1) {
    return (
      <div className="min-w-0 p-4 sm:p-7 bg-linear-to-br from-purple-600/20 to-cyan-500/10 flex flex-col justify-center">
        <p className="text-sm text-purple-200 mb-3">HealthMate interface · Illustrative exchange</p>
        <iframe title="HealthMate sample answer with a source link" src="/healthmate-preview.html"
          loading="lazy" className="w-full rounded-2xl h-[420px] sm:h-[330px] bg-[#eef4f7]" />
        <a href="https://github.com/Astinr/Agentic-AI-Medical-Chatbot/tree/HEAD/docs"
          target="_blank" rel="noopener noreferrer" className="mt-4 text-sm text-cyan-200 underline underline-offset-4">
          View architecture diagram on GitHub ↗
        </a>
      </div>
    );
  }

  return (
    <div className={course ? "bg-cyan-500/10 p-5 sm:p-7" : "bg-pink-500/10 p-5 sm:p-7"}>
      <p className="text-xs uppercase tracking-widest text-gray-300">Interactive example · Sample data</p>
      <fieldset className="mt-4">
        <legend className="font-semibold mb-3">{course ? "Choose a course topic" : "Choose a shopper’s interest"}</legend>
        <div className="flex flex-wrap gap-2">
          {entries.map(([label], index) => (
            <button type="button" key={label} aria-pressed={index === selection}
              onClick={() => setSelection(index)}
              className="rounded-lg border border-white/20 px-3 py-2 text-sm cursor-pointer aria-pressed:bg-white aria-pressed:text-slate-950">
              {label}
            </button>
          ))}
        </div>
      </fieldset>
      {course && <label className="flex gap-3 items-center mt-4 text-sm">
        Chapters
        <input type="range" min="1" max="3" value={chapters} onChange={e => setChapters(Number(e.target.value))} />
        {chapters}
      </label>}
      <div aria-live="polite" className="mt-5 rounded-xl bg-black/30 p-4">
        <h4 className="text-sm text-gray-300">{course ? "Course outline" : "Suggested products"}</h4>
        <ol className="mt-2 space-y-2">
          {entries[selection][1].slice(0, chapters).map((item, i) => (
            <li key={item} className="text-sm"><span className="mr-3 font-mono text-gray-400">0{i + 1}</span>{item}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
