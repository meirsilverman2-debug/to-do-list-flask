
import TodoListDisplay from "../components/TodoListDisplay/TodoListDisplay";
import AddTodoForm from "../components/AddTodoForm/AddTodoForm";

export default function todoListPage() {
  return (
    <div>
      <AddTodoForm />
      <TodoListDisplay />
    </div>
  );
}

