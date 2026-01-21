import React from "react"
import NewTask from "./NewTask"
import AcceptTask from "./AcceptTask"
import CompleteTask from "./CompleteTask"
import FailedTask from "./FailedTask"

const TaskList = ({ data }) => {
  if (!data?.tasks?.length) {
    return <p className="text-gray-400 mt-6">No tasks assigned</p>
  }

  return (
    <div className="flex gap-5 overflow-x-auto mt-8 pb-4">
     {data.tasks.map(task => {
  if (task.newTask) return <NewTask key={task.id} data={task} />
  if (task.active) return <AcceptTask key={task.id} data={task} />
  if (task.completed) return <CompleteTask key={task.id} data={task} />
  if (task.failed) return <FailedTask key={task.id} data={task} />
  return null
})}

    </div>
  )
}

export default TaskList
