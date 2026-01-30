interface calendarItemProps {
  children?: React.ReactNode
  onClick?: () => void
}

export default function CalendarItem({children, onClick}: calendarItemProps) {

  return (
    <button onClick={onClick} className={`px-4 py-3 text-sm ${children ? "hover:bg-gray-200 dark:hover:bg-gray-950 dark:bg-gray-800 bg-white" : "dark:bg-gray-900 bg-gray-100"} flex items-center justify-center`}> 
      {children}
    </button>
  );
}
