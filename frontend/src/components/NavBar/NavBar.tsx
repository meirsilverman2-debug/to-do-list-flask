import AddTodoForm from "../AddTodoForm/AddTodoForm";
import Icon from "../Icon/Icon";
import ThemeCss from "../ThemeCss/ThemeCss";

export default function NavBar() {
  return (
     <div className="fixed inset-x-0 top-0 z-40 flex items-center justify-center gap-25 bg-white/70 px-6 py-2 shadow backdrop-blur-md dark:bg-white/15 dark:text-white">        <ThemeCss/>
        <Icon/>
        <AddTodoForm/>
    </div>
  )
}

