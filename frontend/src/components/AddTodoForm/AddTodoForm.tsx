import { useAtom } from "jotai";
import { createPortal } from "react-dom";
import { addTodo } from "../../services/todoService";
import {
  editingTodoAtom,
  isAddingTodoAtom,
  todoDescriptionAtoms,
  todosAtom,
  todoTitleAtom,
} from "../../atoms/todoAtom";

export default function AddTodoForm() {
  const [todos, setTodos] = useAtom(todosAtom);
  const [newTodoTitle, setNewTodoTitle] = useAtom(todoTitleAtom);
  const [newTodoDescription, setNewTodoDescription] =
    useAtom(todoDescriptionAtoms);
  const [isAddTodo, setIsAddTodo] = useAtom(isAddingTodoAtom);
  const [editingTodoId, setEditingTodoId] = useAtom(editingTodoAtom);

  async function handleAddTodo() {
    try {
      const newTodo = await addTodo({
        title: newTodoTitle,
        description: newTodoDescription,
        completed: false,
      });

      setTodos((currentTodos) => [...currentTodos, newTodo]);

      setNewTodoTitle("");
      setNewTodoDescription("");
      setIsAddTodo(false);
    } catch (error) {
      console.error("Failed to add todo:", error);
    }
  }

  return (
    <div>
      <div className="app-container">
        <header className="todo-header">
          <button
            className="btn btn-primary"
            onClick={() => {
              setEditingTodoId(null);
              setIsAddTodo(true);
            }}
          >
            ADD TODO
          </button>
        </header>

        {isAddTodo && (
          createPortal(
           <div
           onClick={() => {
               setIsAddTodo(false);
               setNewTodoTitle("");
               setNewTodoDescription("");
             }}
             className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
          >
             <div
               onClick={(e) => e.stopPropagation()}
               className="todo-add-form flex h-[85vh] w-[92vw] max-w-4xl flex-col justify-between rounded-2xl bg-white p-6 text-gray-900 shadow-2xl dark:bg-gray-900 dark:text-white"
             >
              <h2>Add New Todo</h2>

              <label>
                Title:
                <input
                  type="text"
                  value={newTodoTitle}
                  onChange={(e) => setNewTodoTitle(e.target.value)}
                  placeholder="Enter a title"
                />
              </label>

              <label>
                Description:
                <input
                  type="text"
                  value={newTodoDescription}
                  onChange={(e) => setNewTodoDescription(e.target.value)}
                  placeholder="Enter a description"
                />
              </label>

              <button className="btn btn-primary" onClick={handleAddTodo}>
                ADD
              </button>

              <button
                className="btn btn-secondary"
                onClick={() => {
                  setIsAddTodo(false);
                  setNewTodoTitle("");
                  setNewTodoDescription("");
                }}
              >
                CANCEL
              </button>
            </div>
          </div>,
            document.body)
        )}
      </div>
    </div>
)}
