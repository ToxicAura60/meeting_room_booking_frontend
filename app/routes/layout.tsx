import { Link, Outlet, redirect } from "react-router";
import { LuBookOpenText } from "react-icons/lu";
import type { Route } from "./+types/layout";
import { authContext } from "~/context/auth-context";
import { refreshTokenCookie } from "~/sessions.server";
import { refreshAccessToken } from "~/services/auth";
import { jwtDecode } from "jwt-decode";

const authMiddleware: Route.MiddlewareFunction = async ({ request, context }) => {
  const refreshToken = await refreshTokenCookie.parse(request.headers.get("Cookie"))

  if (!refreshToken) {
    return redirect("/signin")
  }

  type JwtPayload = {
    userId: string
    firstName: string
    email: string
    lastName: string
  }

  const response = await refreshAccessToken({ refreshToken });

  const payload = jwtDecode<JwtPayload>(response.accessToken!)


  context.set(authContext, {
    accessToken: response.accessToken!, 
    userId: payload.userId,
    email: payload.email,
    firstName: payload.firstName,
    lastName: payload.lastName
  });
  
};

export const middleware: Route.MiddlewareFunction[] = [
  authMiddleware,
];

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="h-[80px] bg-white dark:bg-gray-800 border-b border-gray-300 dark:border-gray-900"></div>

      <div className="flex flex-1 dark:bg-black bg-gray-100">
        <div className="w-[250px] border-r bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-900 p-4 space-y-4">
          <Link to="/" className="flex items-center gap-x-4 px-4 py-3 bg-blue-50 dark:bg-gray-700 rounded-lg">
            <LuBookOpenText className="text-blue-500 dark:text-white"/>
            <div className="text-blue-500 dark:text-white text-sm font-semibold">Book Meeting Room</div>
          </Link>
    
        </div>
        
        <div className="flex-1 p-6">
          <Outlet/>
        </div>
      </div>
    </div>
  )
  
}