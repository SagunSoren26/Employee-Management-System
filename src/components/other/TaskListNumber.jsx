const TaskListNumber = ({ data }) => {
  const counts = {
    newTask: data.tasks.filter(t => t.newTask).length,
    active: data.tasks.filter(t => t.active).length,
    completed: data.tasks.filter(t => t.completed).length,
    failed: data.tasks.filter(t => t.failed).length
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
      {Object.entries(counts).map(([key, value]) => (
        <div key={key} className="p-6 bg-gray-700 rounded-xl">
          <h2 className="text-3xl font-bold">{value}</h2>
          <p className="capitalize">{key}</p>
        </div>
      ))}
    </div>
  )
}

export default TaskListNumber

