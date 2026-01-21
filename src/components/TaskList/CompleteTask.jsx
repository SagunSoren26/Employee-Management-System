const CompleteTask = ({ data }) => (
  <div className="min-w-[300px] bg-green-400 p-5 rounded-xl">
    <h3 className="bg-green-600 inline-block px-2 py-1 rounded text-sm">
      {data.category}
    </h3>
    <h2 className="mt-4 text-xl font-bold">{data.title}</h2>
    <p className="mt-2 text-sm">{data.description}</p>
  </div>
)

export default CompleteTask
