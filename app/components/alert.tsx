import { useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import { MdErrorOutline, MdCheckCircleOutline } from "react-icons/md";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "~/utils/utils";

const alertVariants = cva(
  "fixed top-10 transition-all duration-500 min-w-sm p-3 border rounded-lg",
  {
    variants: {
      color: {
        error: "bg-red-50 border-red-500",
        success: "bg-green-50 border-green-500",
      },
    },
    defaultVariants: {
      color: "success",
    },
  }
);

const alertContent = {
  error: {
    icon: MdErrorOutline,
    iconClass: "text-red-500",
    title: "Error",
    titleClass: "text-red-600",
  },
  success: {
    icon: MdCheckCircleOutline,
    iconClass: "text-green-500",
    title: "Success",
    titleClass: "text-green-600",
  },
};

export default function Alert({
  children,
  color = "success",
  className,
  onClose,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants> & { onClose?: () => void }) {
  const [visible, setVisible] = useState(true);
  const content = alertContent[color];
  const Icon = content.icon;

   const closeAlert = () => {
    setVisible(false);

    setTimeout(() => {
      onClose?.();
    }, 500);
  };

  useEffect(() => {
    const hideTimer = setTimeout(() => {
      closeAlert();
    }, 3000);

    return () => clearTimeout(hideTimer);
  });

  return (
    <div className={cn(alertVariants({ color }), visible ? "right-10" : "-right-full", className)} {...props}>
      <button className="absolute top-3 right-3 text-gray-500 hover:text-gray-700" onClick={() => closeAlert()}>
        <IoClose className="text-lg" />
      </button>

      <div className="flex gap-x-2">
        <Icon className={cn("text-2xl", content.iconClass)} />
        <div>
          <div className={cn("font-semibold", content.titleClass)}>
            {content.title}
          </div>
          <div className="text-sm text-black">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
