import { useState, useEffect } from "react";

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

function fmt(d) {
  if (!d) return "";
  return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`;
}

function noteKey(start, end) {
  if (!start) return null;
  const s = `${start.getFullYear()}-${start.getMonth()}-${start.getDate()}`;
  const e = end ? `${end.getFullYear()}-${end.getMonth()}-${end.getDate()}` : s;
  return `${s}__${e}`;
}

export default function NotesPanel({ startDate, endDate, onClear }) {
  const [notes, setNotes] = useState({});
  const [text, setText] = useState("");

  const nk = noteKey(startDate, endDate);

  useEffect(() => {
    setText(nk && notes[nk] ? notes[nk] : "");
  }, [nk]);

  function handleChange(e) {
    const val = e.target.value;
    setText(val);
    if (nk) setNotes((prev) => ({ ...prev, [nk]: val }));
  }

  const diff =
    startDate && endDate
      ? Math.round(Math.abs(endDate - startDate) / 86400000) + 1
      : null;

  return (
    <div className="notes-panel">
      <div className="notes-label">NOTES</div>

      <div className="range-info">
        {!startDate && (
          <span className="range-hint">Click a date to start</span>
        )}
        {startDate && !endDate && (
          <span className="range-badge">From: {fmt(startDate)}</span>
        )}
        {startDate && endDate && (
          <span className="range-badge">
            {fmt(startDate)} → {fmt(endDate)} · {diff}d
          </span>
        )}
      </div>

      <div className="notes-lines-wrapper">
        <div className="lines-bg">
          {Array(8).fill(0).map((_, i) => (
            <div key={i} className="note-line" />
          ))}
        </div>
        <textarea
          className="notes-area"
          value={text}
          onChange={handleChange}
          placeholder="Write your notes here..."
        />
      </div>

      <button className="clear-btn" onClick={() => { onClear(); setText(""); }}>
        Clear selection
      </button>
    </div>
  );
}