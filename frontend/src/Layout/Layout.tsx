import { Outlet } from "react-router";
import NavBar from "../components/NavBar/NavBar";

export default function Layout() {
  return (
    <div className="pt-70">
        <NavBar/>
        <Outlet />
    </div>
  )
}
