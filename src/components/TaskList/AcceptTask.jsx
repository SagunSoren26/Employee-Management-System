import React, { useContext } from "react"
import { AuthContext } from "../../context/AuthProvider"

const AcceptTask = ({ data }) => {
  const { userData, setUserData } = useContext(AuthContext)

  const updateStatus = (status) => {
    const updatedEmployees = userData.employees.map(emp => ({
      ...emp,
      tasks: emp.tasks.map(task =>
        task.id === data.id
          ? {
              ...task,
              active: false,
              completed: status === "completed",
              failed: status === "failed"
            }
          : task
      )
    }))

    setUserData({ ...userData, employees: updatedEmployees })
    localStorage.setItem("employees", JSON.stringify(updatedEmployees))
  }

  return (
    <div className="min-w-[300px] bg-blue-400 p-5 rounded-xl">
      <h3 className="bg-blue-600 inline-block px-2 py-1 rounded text-sm">
        {data.category}
      </h3>

      <h2 className="mt-4 text-xl font-bold">{data.title}</h2>
      <p className="mt-2 text-sm">{data.description}</p>

      <div className="flex gap-3 mt-4">
        <button
          onClick={() => updateStatus("completed")}
          className="bg-green-600 px-3 py-1 rounded text-white"
        >
          Complete
        </button>

        <button
          onClick={() => updateStatus("failed")}
          className="bg-red-600 px-3 py-1 rounded text-white"
        >
          Failed
        </button>
      </div>
    </div>
  )
}

export default AcceptTask

