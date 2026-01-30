import { Form, Link, redirect } from "react-router";
import type { Route } from "./+types/index";
import { MdErrorOutline } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import Input from "~/components/input";
import Checkbox from "~/components/checkbox";
import { refreshTokenCookie } from "~/sessions.server";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Sign In" },
  ];
}

export default function Index({actionData}: Route.ComponentProps) {
  return (
    <>
      <div className="sm:text-4xl font-bold mb-2 text-center lg:text-left text-3xl">Sign In</div>
      <div className="text-sm text-gray-500 mb-6 text-center lg:text-left">Enter your email and password to sign in!</div>

      <Form method="post" className="space-y-5">
        <div>
          <label htmlFor="email" className="text-sm font-medium mb-1 block">Email<span className="text-red-500">*</span></label>
          <Input name="email" id="email" placeholder="info@gmail.com" errorMessage={actionData?.errors?.["email"]?.[0]}/>
        </div>
        <div>
          <label htmlFor="password" className="text-sm font-medium mb-1 block">Password<span className="text-red-500">*</span></label>
          <Input name="password" id="password" type="password" placeholder="Enter your password" errorMessage={actionData?.errors?.["password"]?.[0]}/>
        </div>
        <div className="flex items-center gap-x-2">
          <Checkbox id="stay-signed-in" name="stay_signed_in"/>
          <label htmlFor="stay-signed-in" className="text-sm">Keep me logged in</label>
        </div>
        <button className="bg-blue-600 text-white p-2 rounded-lg text-sm font-semibold block w-full py-3 dark:bg-blue-900 dark:hover:bg-blue-950 transition-colors hover:bg-blue-700">Sign In</button>

        {actionData?.status === "error" && actionData.message !== undefined &&
          <div className="bg-red-50 p-3 border border-red-500 rounded-lg relative">
            <button className="absolute top-3 right-3"><IoClose className="text-lg"/></button>
            <div className="flex gap-x-2">
              <MdErrorOutline className="text-2xl text-red-500"/>
              <div>
                <div className="font-semibold text-red-500">Error</div>
                <div className="text-sm">{actionData.message}</div>
              </div>
            </div>
          </div>
        }
        <div className="text-sm">Don't have an account? <Link to="/signup" className="text-blue-600">Sign Up</Link></div>
      </Form>
    </>
     
  )
}

interface LoginResponse {
  status: "success" | "error";
  message?: string;
  errors?: {[key: string]: string[]}
  access_token?: string;
  refresh_token?: string;
}

export async function action({ request }: Route.ActionArgs): Promise<LoginResponse | Response> {
  const formData = await request.formData();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const staySignedIn = formData.get("stay_signed_in")


  let response: Response
  try {
    response = await fetch(`${process.env.API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ 
        email, 
        password,
        stay_signed_in: staySignedIn === "on"
      }),
    });
  } catch (error) {
    return {
      status: "error",
      message: "Unknown error occured"
    }
  }

  const data: LoginResponse = await response.json()

  if(!response.ok) {
    return data
  }

  return redirect("/", {
    headers: {
      "Set-Cookie": await refreshTokenCookie.serialize(data.refresh_token),
    },
  });
}