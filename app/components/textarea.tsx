import { useState } from "react"


interface TextareaProps {
  errorMessage?: string
  leading?: React.ReactNode
}


export default function Textarea({errorMessage, leading, rows = 5, onClick, ...props}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & TextareaProps) {
  const [rowCount, setRowCount] = useState(1)

  return (
    <div className={`flex ${rows === 1 ? "items-center" : "items-start"} gap-x-2`}>
      <div className="py-2">{leading}</div>
      <div className="w-full">
        <textarea {...props} onClick={(e) => {setRowCount(rows); onClick?.(e)}} name="purpose" className="dark:border-gray-950 outline-none resize-none border-gray-100 border rounded-lg w-full block p-2 text-sm" rows={rowCount}/>
        {errorMessage && <div className="mt-1 dark:text-red-400 text-red-500 text-sm">{errorMessage}</div>}
      </div>
    </div>
  )
}