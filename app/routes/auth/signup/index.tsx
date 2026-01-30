import { Form, Link, redirect } from "react-router";
import type { Route } from "./+types/index";
import { MdErrorOutline } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import Input from "~/components/input";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Sign Up" },
  ];
}

export default function Index({actionData}: Route.ComponentProps) {
  return (
    <>
      <div className="text-4xl font-bold mb-2">Sign Up</div>
      <div className="text-sm text-gray-500 mb-6">Enter your email and password to sign up!</div>

      <Form method="post" className="space-y-5">
        <div className="grid grid-cols-2 gap-5">
          <div>
            <label htmlFor="first-name" className="text-sm font-medium mb-1 block">First Name<span className="text-red-500">*</span></label>
            <Input name="first_name" id="first-name" placeholder="Enter your first name" errorMessage={actionData?.errors?.["first_name"]?.[0]}/>
          </div>
          <div>
            <label htmlFor="last-name" className="text-sm font-medium mb-1 block">Last Name<span className="text-red-500">*</span></label>
            <Input name="last_name" id="last-name" placeholder="Enter your last name" errorMessage={actionData?.errors?.["last_name"]?.[0]}/>
          </div>
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium mb-1 block">Email<span className="text-red-500">*</span></label>
          <Input name="email" id="email" placeholder="Enter your email" errorMessage={actionData?.errors?.["email"]?.[0]}/>
        </div>
        <div>
          <label htmlFor="password" className="text-sm font-medium mb-1 block">Password<span className="text-red-500">*</span></label>
          <Input name="password" id="password" type="password" placeholder="Enter your password" errorMessage={actionData?.errors?.["password"]?.[0]}/>
        </div>
        <button className="bg-blue-600 text-white p-2 rounded-lg text-sm font-semibold block w-full py-3 dark:bg-blue-900">Sign Up</button>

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
        <div className="text-sm">Already have an account? <Link to="/signin" className="text-blue-600">Sign In</Link></div>
      </Form>
    </>
  )
}

interface SignupResponse {
  status: "success" | "error";
  message?: string;
  errors?: {[key: string]: string[]}
}

export async function action({request}: Route.ActionArgs): Promise<SignupResponse | Response> {
  const formData = await request.formData()

  const firstName = formData.get("first_name") as string
  const lastName = formData.get("last_name") as string
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  let response: Response

  try {
    response = await fetch(`${process.env.API_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        first_name: firstName,
        last_name: lastName,
        email, 
        password
      })
    })
  } catch (error) {
    return {
      status: "error",
      message: "unknown error occured"
    }
  }

  const data: SignupResponse = await response.json()

  if(!response.ok) {
    return data
  }

  return redirect("/signin")
  
}