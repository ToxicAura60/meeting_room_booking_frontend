import { cn } from "~/utils/utils";

export default function Checkbox({className, ...props}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <input type="checkbox" {...props} className={cn(className, "block w-4 h-4 bg-red-100 border-gray-300 dark:border-gray-600`")}/>
    </div>
  )
}