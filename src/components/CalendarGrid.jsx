import holidays from "../data/holidays";

const DOW = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

function isSameDay(a, b) {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function inRange(date, start, end) {
  if (!start || !end) return false;
  const t = date.getTime();
  const s = Math.min(start.getTime(), end.getTime());
  const e = Math.max(start.getTime(), end.getTime());
  return t > s && t < e;
}

export default function CalendarGrid({ month, year, today, startDate, endDate, onDayClick }) {
  const firstDay = new Date(year, month, 1);
  let startDow = firstDay.getDay();
  startDow = startDow === 0 ? 6 : startDow - 1;

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();
  const total = Math.ceil((startDow + daysInMonth) / 7) * 7;

  const cells = [];
  for (let i = 0; i < total; i++) {
    let cellDate;
    let isCurrentMonth = false;

    if (i < startDow) {
      cellDate = new Date(year, month - 1, prevMonthDays - startDow + i + 1);
    } else if (i < startDow + daysInMonth) {
      cellDate = new Date(year, month, i - startDow + 1);
      isCurrentMonth = true;
    } else {
      cellDate = new Date(year, month + 1, i - startDow - daysInMonth + 1);
    }

    const dow = cellDate.getDay(); // 0=Sun,6=Sat
    const isWeekend = dow === 0 || dow === 6;
    const isToday = isSameDay(cellDate, today);
    const isStart = isSameDay(cellDate, startDate);
    const isEnd = isSameDay(cellDate, endDate);
    const isInRange = inRange(cellDate, startDate, endDate);

    const hKey = `${cellDate.getMonth() + 1}-${cellDate.getDate()}`;
    const holiday = isCurrentMonth ? holidays[hKey] : null;

    let className = "day-cell";
    if (!isCurrentMonth) className += " other-month";
    if (isWeekend) className += " weekend-col";
    if (isToday) className += " today";
    if (isStart) className += " start";
    if (isEnd) className += " end";
    if (isInRange) className += " in-range";

    cells.push(
      <div
        key={i}
        className={className}
        onClick={() => onDayClick(cellDate)}
        title={holiday || ""}
      >
        {cellDate.getDate()}
        {isToday && <span className="today-dot" />}
        {holiday && <span className="holiday-dot" />}
      </div>
    );
  }

  return (
    <div className="grid-section">
      <div className="dow-row">
        {DOW.map((d) => (
          <div key={d} className={`dow-cell${d === "SAT" || d === "SUN" ? " weekend" : ""}`}>
            {d}
          </div>
        ))}
      </div>
      <div className="days-grid">{cells}</div>
    </div>
  );
}