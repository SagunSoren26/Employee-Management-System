import React, { useContext } from "react"
import { AuthContext } from "../../context/AuthProvider"

const getTaskCount = (tasks = []) => ({
  newTask: tasks.filter(t => t.newTask).length,
  active: tasks.filter(t => t.active).length,
  completed: tasks.filter(t => t.completed).length,
  failed: tasks.filter(t => t.failed).length
})

const AllTask = () => {
  const { userData } = useContext(AuthContext)

  return (
    <div className="bg-[#1C1C1C] p-5 mt-6 rounded">
      <div className="hidden md:grid grid-cols-5 bg-gray-700 p-3 rounded text-sm font-semibold">
        <span>Employee</span>
        <span>New</span>
        <span>Active</span>
        <span>Completed</span>
        <span>Failed</span>
      </div>

      <div className="mt-3 space-y-2 max-h-64 overflow-auto">
        {userData.employees.map(emp => {
          const count = getTaskCount(emp.tasks)
          return (
            <div
              key={emp.id}
              className="grid grid-cols-2 md:grid-cols-5 gap-2 bg-emerald-700 p-3 rounded text-sm"
            >
              <span className="font-medium">{emp.firstName}</span>
              <span className="text-blue-300">{count.newTask}</span>
              <span className="text-yellow-300">{count.active}</span>
              <span className="text-green-300">{count.completed}</span>
              <span className="text-red-300">{count.failed}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default AllTask
