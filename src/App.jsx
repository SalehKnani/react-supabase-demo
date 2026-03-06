import { useEffect, useRef, useState } from 'react'
import { supabase } from './supabaseClient'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const fileInputRef = useRef(null)

  useEffect(() => {
    fetchTasks()
  }, [])

  async function fetchTasks() {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('id', { ascending: true })

    console.log('FETCH DATA:', data)
    console.log('FETCH ERROR:', error)

    if (error) {
      alert('Fetch failed: ' + error.message)
      return
    }

    setTasks(data || [])
  }

  async function addTask() {
    if (!newTask.trim()) {
      alert('Please enter a task title')
      return
    }

    let imageUrl = null

    if (imageFile) {
      const safeName = imageFile.name
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9.-]/g, '_')
        .toLowerCase()

      const fileName = `${Date.now()}-${safeName}`

      const { data: uploadData, error: uploadError } = await supabase
        .storage
        .from('images')
        .upload(fileName, imageFile)

      console.log('UPLOAD DATA:', uploadData)
      console.log('UPLOAD ERROR:', uploadError)

      if (uploadError) {
        alert('Upload failed: ' + uploadError.message)
        return
      }

      const { data: publicUrlData } = supabase
        .storage
        .from('images')
        .getPublicUrl(fileName)

      console.log('PUBLIC URL:', publicUrlData)

      imageUrl = publicUrlData.publicUrl
    }

    const { data: insertData, error: insertError } = await supabase
      .from('tasks')
      .insert([
        {
          title: newTask.trim(),
          image_url: imageUrl,
        },
      ])
      .select()

    console.log('INSERT DATA:', insertData)
    console.log('INSERT ERROR:', insertError)

    if (insertError) {
      alert('Insert failed: ' + insertError.message)
      return
    }

    setNewTask('')
    setImageFile(null)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }

    fetchTasks()
  }

  return (
    <div style={{ padding: '40px' }}>
      <h1>Tasks</h1>

      <input
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="New task"
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => setImageFile(e.target.files?.[0] || null)}
      />

      <button onClick={addTask}>Add</button>

      <hr />

      {tasks.map((task) => (
        <div key={task.id} style={{ marginBottom: '24px' }}>
          <p>{task.title}</p>

          {task.image_url && (
            <img
              src={task.image_url}
              alt={task.title}
              style={{
                width: '220px',
                height: 'auto',
                borderRadius: '12px',
                display: 'block',
                marginTop: '8px',
              }}
            />
          )}
        </div>
      ))}
    </div>
  )
}

export default App