import { createContext } from "react-router";

export const authContext = createContext<{ 
  accessToken: string
  userId: string
  email: string
  firstName: string
  lastName: string
 } | null>(null);
