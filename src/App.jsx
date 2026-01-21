import Login from "./components/Auth/Login"
import { useContext, useEffect, useState } from "react"
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard"
import AdminDashboard from "./components/Dashboard/AdminDashboard"
import { AuthContext } from "./context/AuthProvider"

const App = () => {
  const { userData } = useContext(AuthContext)
  const [userRole, setUserRole] = useState(null)

  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"))

  const loggedInUserData =
    userRole === "employee"
      ? userData.employees.find(e => e.email === loggedInUser?.data?.email)
      : userData.admin.find(a => a.email === loggedInUser?.data?.email)

  useEffect(() => {
    if (loggedInUser) {
      setUserRole(loggedInUser.role)
    }
  }, [])

  const handleLogin = (email, password) => {
  const adminUser = userData.admin.find(
    a => a.email === email && a.password === password
  )

  if (adminUser) {
    localStorage.setItem(
      "loggedInUser",
      JSON.stringify({ role: "admin", data: adminUser })
    )
    setUserRole("admin")
    return
  }

  const employeeUser = userData.employees.find(
    e => e.email === email && e.password === password
  )

  if (employeeUser) {
    localStorage.setItem(
      "loggedInUser",
      JSON.stringify({ role: "employee", data: employeeUser })
    )
    setUserRole("employee")
    return
  }

  alert("Invalid credentials")
}


  return (
    <>
      {!userRole && <Login handleLogin={handleLogin} />}
      {userRole === "admin" && (
        <AdminDashboard data={loggedInUserData} changeUser={setUserRole} />
      )}
      {userRole === "employee" && (
        <EmployeeDashboard data={loggedInUserData} changeUser={setUserRole} />
      )}
    </>
  )
}

export default App
