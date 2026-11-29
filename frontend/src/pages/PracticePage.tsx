import {useQuery} from "@tanstack/react-query";
import {getAllTodos} from "../services/todoService";
import type { Todo } from "../types/todo";
import PracticeComponent from '../components/PracticeComponent/PracticeComponent'
import Spinner from "../components/Spinner/Spinner";

export default function PracticePage() {
    const {data: todos = [], isPending, isError, error } = useQuery<Todo[]>({
        queryKey: ["todos"],
        queryFn: getAllTodos,
    });

    if (isPending) return <Spinner/>
    // if (isPending) return <p>pending.....</p>
    if (isError) return <p>Error: {error.message}</p>
  return (
    <div>
        <PracticeComponent/>
        <ul>
            {todos.map((todo) => (
                <li key={todo.id}>{todo.title}</li>
            ))}
        </ul>
    </div>
  );
}
