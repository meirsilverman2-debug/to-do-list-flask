import { Outlet } from "react-router";
import ThemeCss from "../components/ThemeCss/ThemeCss";
import ImageMask from "../components/ImageMask/ImageMask";

export default function Layout() {
  return (
    <div>
        <ImageMask/>
        <ThemeCss/>
        <Outlet />
    </div>
  )
}
