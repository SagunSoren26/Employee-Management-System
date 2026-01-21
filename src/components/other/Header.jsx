import React from "react"

const Header = ({ data, changeUser }) => {
  const logout = () => {
    localStorage.removeItem("loggedInUser")
    changeUser(null)
  }

  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <h1 className="text-2xl">
        Hello 👋 <br />
        <span className="text-3xl font-semibold">{data.firstName}</span>
      </h1>

      <button
        onClick={logout}
        className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded text-white"
      >
        Logout
      </button>
    </header>
  )
}

export default Header
