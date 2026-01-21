import React, { useState, useContext } from "react"
import { AuthContext } from "../../context/AuthProvider"

const CreateTask = () => {
  const { userData, setUserData } = useContext(AuthContext)

  const [taskTitle, setTitle] = useState("")
  const [taskDate, setDate] = useState("")
  const [assignTo, setAssign] = useState("")
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")

  const submitHandler = (e) => {
    e.preventDefault()

    if (!assignTo) {
      alert("Please select an employee")
      return
    }

    const newTask = {
      id: Date.now(),
      title: taskTitle,
      taskDate,
      category,
      description,
      newTask: true,
      active: false,
      completed: false,
      failed: false
    }

    const updatedEmployees = userData.employees.map(emp =>
      emp.firstName === assignTo
        ? { ...emp, tasks: [...emp.tasks, newTask] }
        : emp
    )

    setUserData({ ...userData, employees: updatedEmployees })
    localStorage.setItem(
  "employees",
  JSON.stringify(updatedEmployees)
)


    setTitle("")
    setDate("")
    setAssign("")
    setCategory("")
    setDescription("")
  }

  return (
    <form
      onSubmit={submitHandler}
      className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6"
    >
      
      <input
        type="text"
        placeholder="Task Title"
        className="p-3 rounded bg-gray-800 text-white outline-none"
        value={taskTitle}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

     
      <input
        type="date"
        className="p-3 rounded bg-gray-800 text-white outline-none"
        value={taskDate}
        onChange={(e) => setDate(e.target.value)}
        required
      />

     
      <select
        className="p-3 rounded bg-gray-800 text-white outline-none"
        value={assignTo}
        onChange={(e) => setAssign(e.target.value)}
        required
      >
        <option value="">Assign to Employee</option>
        {userData.employees.map(emp => (
          <option key={emp.email} value={emp.firstName}>
            {emp.firstName}
          </option>
        ))}
      </select>

     
      <input
        type="text"
        placeholder="Category"
        className="p-3 rounded bg-gray-800 text-white outline-none"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      />

     
      <textarea
        placeholder="Task Description"
        className="p-3 rounded bg-gray-800 text-white outline-none md:col-span-2"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows="4"
        required
      />

   
      <button className="bg-emerald-600 hover:bg-emerald-700 transition text-white p-3 rounded md:col-span-2">
        Create Task
      </button>
    </form>
  )
}

export default CreateTask
