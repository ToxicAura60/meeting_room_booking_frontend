import { useState } from "react";
import MiniCalendar from "./mini-calendar";
import { LuCalendarDays } from "react-icons/lu";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import CalendarItem from "./calendar-item";
import { BsLayoutSidebarInsetReverse } from "react-icons/bs";

export default function Calendar({onSelect}: {onSelect: (date: string) => void}) {
   const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  
    const [selectedDate, setSelectedDate] = useState(new Date());
  
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
  
    const today = new Date();
  
    const isToday = (day: number) => {
      return (
        day === today.getDate() &&
        month === today.getMonth() &&
        year === today.getFullYear()
      );
    };
  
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
  
    const weeks = Math.ceil(cells.length / 7);
    const totalCells = weeks * 7;
  
    while (cells.length < totalCells) {
      cells.push(null);
    }
  
    const prevMonth = () => {
      setSelectedDate(date => {
        const year = date.getFullYear();
        const targetMonth = date.getMonth() - 1;
        const day = date.getDate();
  
        const daysInTargetMonth = new Date(year, targetMonth + 1, 0).getDate();
  
        return new Date(
          year,
          targetMonth,
          Math.min(day, daysInTargetMonth)
        );
      });
    };
  
  
   const nextMonth = () => {
      setSelectedDate(date => {
        const year = date.getFullYear();
        const targetMonth = date.getMonth() + 1;
        const day = date.getDate();
  
        const daysInTargetMonth = new Date(year, targetMonth + 1, 0).getDate();
  
        return new Date(
          year,
          targetMonth,
          Math.min(day, daysInTargetMonth)
        );
      });
    };
  
    const goToToday = () => {
      setSelectedDate(new Date());
    };
  
    return (
      <>
      <div className="border-gray-300 dark:border-gray-900 border dark:bg-gray-800 h-full rounded-xl overflow-hidden bg-white">
        <div className="flex h-full">
  
          <div className={`overflow-hidden duration-800 transition-all border-gray-300 dark:border-gray-900  ${isSidebarOpen ? "border-r w-70" : "w-0 border-r-0"}`}>
            <div className="w-70 px-4">
              <div className="h-[80px] flex items-center justify-end">
                <button onClick={(_) => setIsSidebarOpen(prev => !prev)}><BsLayoutSidebarInsetReverse/></button>
              </div>
            
              <MiniCalendar onSelect={setSelectedDate} date={selectedDate}/>
            </div>
          </div>
  
          <div className="flex-1 flex flex-col">
            <div className="flex items-center justify-between h-[80px] px-4">
              <div className="flex items-center gap-x-4">
                {!isSidebarOpen && <button onClick={(_) => setIsSidebarOpen(prev => !prev)}><BsLayoutSidebarInsetReverse/></button> }
                <button className="py-1 px-2 rounded-lg border border-gray-300 bg-gray-50 dark:bg-gray-700 dark:border-gray-900 flex items-center gap-x-1" onClick={goToToday}>
                  <LuCalendarDays/>
                  <div className="text-sm">Today</div>
                </button>
                <div className="flex gap-x-1">
                  <button onClick={prevMonth} className="w-7 h-7 flex items-center justify-center hover:bg-gray-100 rounded-lg">
                    <IoChevronBack className="text-gray-500"/>
                  </button>
                  <button onClick={nextMonth} className="w-7 h-7 flex items-center justify-center hover:bg-gray-100 rounded-lg">
                    <IoChevronForward className="text-gray-500"/>
                  </button>
                </div>
                <div className="text-xl font-semibold">{months[month]} {year}</div>
              </div>
  
              <div className="bg-gray-100 dark:bg-gray-700 p-1 grid grid-cols-3 rounded-lg">
                <div className="rounded-lg px-3 py-2 text-center text-sm font-medium">
                  Day
                </div>
                <div className="rounded-lg px-3 py-2 text-center text-sm font-medium">
                  Week
                </div>
                <div className="rounded-lg px-3 py-2 text-center text-sm font-medium bg-white dark:bg-gray-800">
                  Month
                </div>
              
              </div>
  
            </div>
  
            <div className="bg-gray-300 dark:bg-gray-900 flex flex-col flex-1 pt-px gap-px">
              <div className="grid grid-cols-7 gap-px">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                  <div key={day} className="h-10 flex items-center text-sm px-4 py-3 bg-white dark:bg-gray-800 text-gray-500 font-medium">
                    {day}
                  </div>
                ))}
              </div>
              <div className="flex-1 grid grid-cols-7 gap-px">
                {cells.map((day, index) => (
                  <CalendarItem key={index} onClick={() => day && onSelect(`${year}-${`${month +1}`.padStart(2, "0")}-${`${day}`.padStart(2, "0")}`)}>
                    {day != null && (<div className={`h-8 w-8 rounded-full flex items-center justify-center ${isToday(day) && "bg-blue-500 text-white"}`}>{day}</div>)}
                  </CalendarItem>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      </>
    );
}