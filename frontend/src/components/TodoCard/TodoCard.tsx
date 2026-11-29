import type { Todo } from '../../types/todo'
import Card from '../Card/Card'
import TodoEditForm from '../TodoEditForm/TodoEditForm'

interface TodoCardProps {
    todo: Todo
}

export default function TodoCard({todo}: TodoCardProps) {
  return (
    <Card>
        <h1>{todo.title}</h1>
        <p>{todo.description}</p>
        <p>{todo.completed ? "Yes": "No"}</p>
        <TodoEditForm todo={todo}/>
    </Card>
  )
}
