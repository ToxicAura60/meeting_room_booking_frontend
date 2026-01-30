import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "~/utils/utils"

const selectVariants = cva(
  "text-sm border border-gray-300 block rounded-lg outline-none w-full appearance-none dark:border-gray-950",
  {
    variants: {
      selectSize: {
        small: "py-2 px-3",
        default: "p-3"
      },
  
    },
    defaultVariants: {
      selectSize: "default"
    },
  }
)

interface SelectProps {
  errorMessage?: string
}

export default function Select({className, errorMessage, selectSize, children, ...props}: React.SelectHTMLAttributes<HTMLSelectElement> & VariantProps<typeof selectVariants> & SelectProps) {
  return (
    <div>
      <select {...props} className={cn(selectVariants({selectSize}))}>
        {children}
      </select>
      {errorMessage && <div className="mt-1 dark:text-red-400 text-red-500 text-sm">{errorMessage}</div>}
    </div>
  )
}