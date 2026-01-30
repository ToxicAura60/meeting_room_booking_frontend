import { Outlet } from "react-router";
import Clock from "~/components/clock/clock";

export default function Layout() {
  return (
    <div className="animate-in fade-in duration-800 flex h-screen">
      <div className="w-full flex items-center bg-white dark:bg-black justify-center p-5 sm:p-0">
        <div className="w-full max-w-md">
          <Outlet/>
        </div>
      </div>
      <div className="hidden lg:flex w-full bg-blue-700 dark:bg-blue-950 items-center justify-center">
        <Clock/>
      </div>
    </div>
  )
}