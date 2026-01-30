import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "~/utils/utils";


const inputVariants = cva(
  "text-sm border border-gray-300 block rounded-lg outline-none w-full dark:border-gray-950",
  {
    variants: {
      inputSize: {
        small: "py-2 px-3",
        default: "p-3"
      },
  
    },
    defaultVariants: {
      inputSize: "default"
    },
  }
)

interface InputProps {
  errorMessage?: string
}

export default function Input({errorMessage, className, inputSize, ...props}: React.InputHTMLAttributes<HTMLInputElement> & VariantProps<typeof inputVariants> & InputProps) {
  return (
    <div>
      <input {...props} className={cn(inputVariants({inputSize}), className)}/>
      {errorMessage && <div className="mt-1 dark:text-red-400 text-red-500 text-sm">{errorMessage}</div>}
    </div>
  )
}