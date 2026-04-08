import useCalendar from "../hooks/useCalendar";
import useDateRange from "../hooks/useDateRange";
import HeroImage from "./HeroImage";
import MonthNav from "./MonthNav";
import CalendarGrid from "./CalendarGrid";
import NotesPanel from "./NotesPanel";
import "../styles/Calendar.css";

export default function Calendar() {
  const { currentMonth, currentYear, goNext, goPrev, today } = useCalendar();
  const { startDate, endDate, onDayClick, clearSelection } = useDateRange();

  return (
    <div className="cal-wrap">
      <HeroImage month={currentMonth} year={currentYear} />
      <MonthNav
        month={currentMonth}
        year={currentYear}
        onPrev={goPrev}
        onNext={goNext}
      />
      <div className="cal-body">
        <CalendarGrid
          month={currentMonth}
          year={currentYear}
          today={today}
          startDate={startDate}
          endDate={endDate}
          onDayClick={onDayClick}
        />
        <NotesPanel
          startDate={startDate}
          endDate={endDate}
          onClear={clearSelection}
        />
      </div>
    </div>
  );
}