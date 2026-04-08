import monthImages from "../data/monthImages";

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export default function HeroImage({ month, year }) {
  return (
    <div className="hero-container">
      <img
        src={monthImages[month]}
        alt={MONTHS[month]}
        className="hero-img"
      />
      <div className="hero-overlay">
        <span className="hero-year">{year}</span>
        <span className="hero-month">{MONTHS[month].toUpperCase()}</span>
      </div>
    </div>
  );
}