"use client";
import { useState } from "react";
import rows from "@/data/archive.json";
const groups = [...new Set(rows.map((r) => r.group))].sort();
export function Archive() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const filtered = rows.filter(
    (r) =>
      (group === "all" || r.group === group) &&
      `${r.title} ${r.repo} ${r.type}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <>
      <div className="filter-bar">
        <label>
          Search the archive
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try ESLint, notes, or auth…"
          />
        </label>
        <label>
          Project
          <select value={group} onChange={(e) => setGroup(e.target.value)}>
            <option value="all">All work</option>
            {groups.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="result-count" role="status">
        {filtered.length} {filtered.length === 1 ? "entry" : "entries"}
      </p>
      <div className="archive-list">
        {filtered.length ? (
          filtered.map((r) => (
            <article key={r.url}>
              <div>
                <span className="eyebrow">{r.type}</span>
                <span className="muted">{r.date}</span>
              </div>
              <h2>
                <a href={r.url} target="_blank" rel="noreferrer">
                  {r.title}
                </a>
              </h2>
              <p>{r.repo}</p>
            </article>
          ))
        ) : (
          <div className="empty-state">
            <h2>No matching entries</h2>
            <p>Try another search or choose All work.</p>
            <button
              className="button secondary"
              onClick={() => {
                setGroup("all");
                setQuery("");
              }}
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}
