import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'

function App() {

  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState("")

  useEffect(() => {
    fetchTasks()
  }, [])

  async function fetchTasks() {
    const { data } = await supabase
      .from('tasks')
      .select('*')

    setTasks(data)
  }

  async function addTask() {
    if (!newTask) return

    await supabase
      .from('tasks')
      .insert([{ title: newTask }])

    setNewTask("")
    fetchTasks()
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Tasks</h1>

      <input
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="New task"
      />

      <button onClick={addTask}>
        Add
      </button>

      <hr />

      {tasks.map(task => (
        <p key={task.id}>{task.title}</p>
      ))}

    </div>
  )
}

export default App