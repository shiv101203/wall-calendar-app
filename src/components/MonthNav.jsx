const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export default function MonthNav({ month, year, onPrev, onNext }) {
  return (
    <div className="month-nav">
      <button className="nav-btn" onClick={onPrev}>&#8592;</button>
      <span className="nav-title">{MONTHS[month]} {year}</span>
      <button className="nav-btn" onClick={onNext}>&#8594;</button>
    </div>
  );
}