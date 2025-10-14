
import Login from './components/Auth/Login'
import { useContext, useEffect, useState } from 'react'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {
 const [user, setuser] = useState(null);
 const authData=useContext(AuthContext)
 const [loggedInUserData, setloggedInUserData] = useState(null)
 useEffect(() => {
   if(authData){
    const loggedInUser=localStorage.getItem("loggedInUser");
    if(loggedInUser){
      setuser(JSON.parse(loggedInUser).role)//loggedInUser is string so we have to convert it to object 
      setloggedInUserData(JSON.parse(loggedInUser).data)
    }
   }
 
   
 }, [authData])
 
console.log("user",user);



 const handleLogin=(email,password)=>{
  if(authData){
    const admin=authData.admin.find((e)=>email==e.email && password==e.password);
    const employee=authData.employees.find((e)=>email==e.email && password==e.password)
    if(admin){
     
      setuser('admin');
      setloggedInUserData(admin)
      localStorage.setItem('loggedInUser',JSON.stringify({role:'admin',data:admin}))
    } else if(employee){
     
      if(employee){
         setuser('employee');
         setloggedInUserData(employee)
         localStorage.setItem('loggedInUser',JSON.stringify({role:'employee',data:employee}))
      }
     
     }else{
         alert("Invalid credintials");
      }
  }
}
console.log("app loggedinuserdata: ",loggedInUserData)
 console.log("user",user);
 
  return (
    <>
    {!user? <Login handleLogin={handleLogin}/>:''}
    {user=='admin'? <AdminDashboard data={loggedInUserData}/> :(user=='employee'?<EmployeeDashboard data={loggedInUserData}/>:null)}
     {/* <EmployeeDashboard/> */}
     {/* <AdminDashboard/> */}
    </>
  )
}

export default App