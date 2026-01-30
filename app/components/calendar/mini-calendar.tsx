import { useEffect, useState } from "react";
import { FiChevronsLeft,  FiChevronLeft, FiChevronsRight, FiChevronRight } from "react-icons/fi";

export default function MiniCalendar({
  date,
  onSelect
}: {
  date: Date,
  onSelect: (date: Date) => void
}) {
  const [viewDate, setViewDate] = useState(new Date(date.getFullYear(), date.getMonth()));

  useEffect(() => {
    setViewDate(date);
  }, [date]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const cells: (number | null)[] = [];

  while (cells.length < firstDay) {
    cells.push(null);
  }

  for (let i = 1; i <= daysInMonth; i++) {
    cells.push(i);
  }

  const totalCells = Math.ceil(cells.length / 7) * 7;

  while (cells.length < totalCells) {
    cells.push(null);
  }

  const isSelectedDate = (day: number) =>
    day === date.getDate() &&
    month === date.getMonth() &&
    year === date.getFullYear();


  const prevMonth = () => {
    setViewDate(date => new Date(date.getFullYear(), date.getMonth() - 1));
  };

  const nextMonth = () => {
    setViewDate(date => new Date(date.getFullYear(), date.getMonth() + 1));
  };

  const nextYear = () => {
    setViewDate(date => new Date(date.getFullYear() + 1, date.getMonth()));
  };

  const prevYear = () => {
    setViewDate(date => new Date(date.getFullYear() - 1, date.getMonth()));
  };


  return (
    <div>          
      <div className="h-10 flex items-center justify-between">
        <div className="flex items-center gap-x-2">
          <button onClick={prevYear}><FiChevronsLeft/></button>
          <button onClick={prevMonth}><FiChevronLeft/></button>
        </div>
        <div className="text-sm">{months[month]} {year}</div>
        <div className="flex items-center gap-x-2">
          <button onClick={nextMonth}><FiChevronRight/></button>
          <button onClick={nextYear}><FiChevronsRight/></button>
        </div>
      </div>
       
      <div className="grid grid-cols-7">
        {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
          <div key={index} className="flex text-sm items-center justify-center h-10 text-gray-500">
            {day}
          </div>
        ))}
        {cells.map((day, index) => (
          <button onClick={() => day != null && onSelect(new Date(year, month, day))} key={index} className="flex text-sm items-center justify-center h-10">{day != null && <div className={`${isSelectedDate(day) ? "bg-blue-500 text-white" : "hover:bg-gray-300"} h-8 w-8 rounded-full flex items-center justify-center`}>{day}</div>}</button>
        ))}
      </div>
    </div>
  );
}