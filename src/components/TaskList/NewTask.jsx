import React, { useContext } from "react"
import { AuthContext } from "../../context/AuthProvider"

const NewTask = ({ data }) => {
  const { userData, setUserData } = useContext(AuthContext)

  const acceptTask = () => {
    const updatedEmployees = userData.employees.map(emp => ({
      ...emp,
      tasks: emp.tasks.map(task =>
        task.id === data.id
          ? { ...task, newTask: false, active: true }
          : task
      )
    }))

    setUserData({ ...userData, employees: updatedEmployees })
    localStorage.setItem("employees", JSON.stringify(updatedEmployees))
  }

  return (
    <div className="min-w-[300px] bg-red-400 p-5 rounded-xl">
      <h3 className="bg-red-600 inline-block px-2 py-1 rounded text-sm">
        {data.category}
      </h3>

      <h2 className="mt-4 text-xl font-bold">{data.title}</h2>
      <p className="mt-2 text-sm">{data.description}</p>

      <button
        onClick={acceptTask}
        className="mt-4 bg-green-600 px-3 py-1 rounded text-white"
      >
        Accept Task
      </button>
    </div>
  )
}

export default NewTask

