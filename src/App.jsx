import { useEffect, useState } from "react";
import "./App.css";
import supabase from "./supabase-client";
function App() {
  const [todoList, setTodoList] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  const fetchTodos = async () => {
    const { data, error } = await supabase.from("MyTodoApp").select("*");
    if (error) {
      console.log("Error fetching todos:", error);
    } else {
      setTodoList(data);
      console.log("Todos fetched:", data);
    }
  };
  useEffect(() => {
    fetchTodos();
  }, []);
  const addTodo = async () => {
    const { data, error } = await supabase
      .from("MyTodoApp")
      .insert([{ name: newTodo, isCompleted: false }])
      .select()
      .single();
    if (error) {
      console.log("Error inserting todo:", error);
    } else {
      setTodoList([...todoList, data]);
      setNewTodo("");
      console.log("Todo added:", data);
    }
  };
  const completeTask = async (id, isCompleted) => {
    const { data, error } = await supabase
      .from("MyTodoApp")
      .update({ isCompleted: !isCompleted })
      .eq("id", id)
      .select()
      .single();
    if (error) {
      console.log("Error updating todo:", error);
    } else {
      setTodoList(
        todoList.map((todo) =>
          todo.id === id ? { ...todo, isCompleted: !isCompleted } : todo
        )
      );
      console.log("Todo updated:", data);
    }
  }
  const deleteTask = async (id) => {
    const { data, error } = await supabase
      .from("MyTodoApp")
      .delete()
      .eq("id", id)
      .select()
      .single();
    if (error) {
      console.log("Error deleting todo:", error);
    } else {
      setTodoList(todoList.filter((todo) => todo.id !== id));
      console.log("Todo deleted:", data);
    }
  }
  return (
    <>
      <div>
        <h1>Todo List</h1>
        <div>
          <input
            type="text"
            value={newTodo}
            placeholder="Enter Todo"
            onChange={(e) => setNewTodo(e.target.value)}
          />
          <button onClick={addTodo}>Add Todo</button>
          <ul>
            {todoList.map((todo) => (
              <>
                <li key={todo.id}>
                  {todo.name} -{" "}
                  {todo.isCompleted ? "Completed" : "Not Completed"}
                </li>
                <button style={{backgroundColor: 'red'}} onClick={()=>completeTask(todo.id, todo.isCompleted)}>{todo.isCompleted ? 'Completed' : "Not Done Yet"}</button>
               <button onClick={()=> deleteTask(todo.id)}>Delete Task</button>
              </>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;
