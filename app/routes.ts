import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
    
  layout("routes/auth/layout.tsx", [
    route("signin", "routes/auth/signin/index.tsx"),
    route("signup", "routes/auth/signup/index.tsx"),
  ]),
 
  
  layout("routes/layout.tsx", [
    index("routes/index.tsx"),
    route("booking", "routes/booking/booking.tsx")
  ])

] satisfies RouteConfig;
